# Frame-by-frame QA of a rendered vertical short (every frame at 30 fps): specs, loudness, per-frame luma / saturation /
# motion, black-white-frozen-pop detection (ignoring planned flashes and crossfades), per-shot colour stats and 2 s
# contact sheets (60 frames each, frame numbers burned in for the reviewer only).
# Usage: python scripts/short_qa.py <video.mp4> <outdir> [shots.json]
#   shots.json: [{"id":1,"a":0,"b":130}, ...] plus optional {"flash":[130,134], "xfade":[[1131,1137], ...]}
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw

vid, out = sys.argv[1], sys.argv[2]
meta = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else {}
shots = meta.get("shots", [])
planned = set()
for a, b in meta.get("xfade", []) + meta.get("planned", []) + ([meta["flash"]] if "flash" in meta else []):
    planned.update(range(a - 1, b + 1))
for s in shots:
    planned.update((s["a"] - 1, s["a"]))
os.makedirs(out, exist_ok=True)
run = lambda *a: subprocess.run(a, capture_output=True, text=True)
R = []

pr = json.loads(run("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,sample_rate,channels:format=duration", "-of", "json", vid).stdout)
v = next(s for s in pr["streams"] if s["codec_type"] == "video")
au = [s for s in pr["streams"] if s["codec_type"] == "audio"]
R.append(f"SPECS {v['width']}x{v['height']} {v['r_frame_rate']} fps, {v.get('nb_frames')} frames, {float(pr['format']['duration']):.3f} s; audio: "
         + ", ".join(f"{s['codec_name']} {s['sample_rate']} Hz {s['channels']}ch" for s in au) if au else "NONE")
if au:
    e = run("ffmpeg", "-i", vid, "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-").stderr
    tail = e[e.rfind("Summary:"):]
    I = [l.strip() for l in tail.splitlines() if l.strip().startswith(("I:", "LRA:", "Peak:"))]
    R.append("LOUDNESS " + " | ".join(I))
    e = run("ffmpeg", "-i", vid, "-map", "0:a:0", "-af", "silencedetect=n=-45dB:d=0.3", "-f", "null", "-").stderr
    R.append("SILENCES " + ("; ".join(l.split("] ")[-1] for l in e.splitlines() if "silence_" in l) or "none"))

W, H = 180, 320
cw, ch = 108, 192
stats = {name: [] for name in ("mean", "std", "p2", "p98", "sat")}
diff, previous, n = [], None, 0
weights = np.array([0.2126, 0.7152, 0.0722], np.float32)
decode = ["ffmpeg", "-v", "error", "-threads", "1", "-filter_threads", "1", "-i", vid,
          "-vf", f"scale={W}:{H}:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-threads", "1", "-"]
with subprocess.Popen(decode, stdout=subprocess.PIPE) as frames:
    while raw := frames.stdout.read(W * H * 3):
        frame = np.frombuffer(raw, np.uint8).reshape(H, W, 3)
        pixels = frame.astype(np.float32) / 255
        luma = pixels @ weights
        high, low = pixels.max(-1), pixels.min(-1)
        p2, p98 = np.percentile(luma, (2, 98))
        for name, value in zip(stats, (luma.mean(), luma.std(), p2, p98,
                                       np.where(high > .06, (high - low) / np.maximum(high, 1e-6), 0).mean())):
            stats[name].append(value)
        current = frame.astype(np.int16)
        if previous is not None:
            diff.append(np.abs(current - previous).mean())
        previous = current

        # Keep only one 2 s contact sheet in memory.
        index = n % 60
        if index == 0:
            sheet = Image.new('RGB', (cw * 10, ch * 6), 'black')
            draw = ImageDraw.Draw(sheet)
        x, y = (index % 10) * cw, (index // 10) * ch
        sheet.paste(Image.fromarray(frame).resize((cw, ch)), (x, y))
        draw.rectangle([x, y, x + 34, y + 12], fill='black')
        draw.text((x + 2, y + 1), str(n), fill='yellow')
        n += 1
        if index == 59:
            sheet.save(os.path.join(out, f'sheet_{n - 60:04d}.jpg'), quality=85)
    if frames.wait() or n == 0:
        raise RuntimeError('Não foi possível analisar os quadros do vídeo.')
if n % 60:
    sheet.save(os.path.join(out, f'sheet_{n - n % 60:04d}.jpg'), quality=85)
stats = {name: np.array(values) for name, values in stats.items()}
diff = np.array(diff)
med = np.array([np.median(diff[max(0, i - 8):i + 9]) for i in range(len(diff))])
pops = [i + 1 for i in range(len(diff)) if diff[i] > 3 * med[i] + 1.0 and (i + 1) not in planned]
black = [i for i in range(n) if stats["mean"][i] < 0.04]
white = [i for i in range(n) if stats["mean"][i] > 0.93 and i not in planned]
frozen, run_start = [], None
for i in range(len(diff)):
    if diff[i] < 0.02:
        run_start = i if run_start is None else run_start
    else:
        if run_start is not None and i - run_start >= 12: frozen.append((run_start, i))
        run_start = None
R.append(f"FRAMES {n}; black {black[:20]}; unplanned white {white[:20]}; frozen spans >=12f {frozen[:20]}")
R.append(f"POPS (unplanned frame-diff spikes > 3x local median): {pops[:40]}")
R.append(f"MOTION mean diff {diff.mean():.2f}; frames with diff<0.3 (held): {int((diff < 0.3).sum())} ({(diff < 0.3).mean() * 100:.0f}%)")

R.append("\nPER SHOT  (luma mean / std / p2 / p98 / saturation mean, medians over the shot)")
for s in shots or [{"id": 0, "a": 0, "b": n}]:
    a, b = s["a"], min(s["b"], n)
    if a >= b: continue
    R.append(f"  shot {s['id']:>2} f{a}-{b - 1}: " + " / ".join(f"{np.median(stats[k][a:b]):.3f}" for k in ("mean", "std", "p2", "p98", "sat")))
np.savez(os.path.join(out, "perframe.npz"), diff=diff, **stats)

open(os.path.join(out, "report.md"), "w", encoding="utf-8").write("\n".join(R) + "\n")
print("\n".join(R))
