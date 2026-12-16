"""Prepara narração (ElevenLabs / Edge TTS / tomada externa), SFX procedurais,
cama musical tensa/dinâmica, masterização em -14 LUFS e timing.json para o Como Faz Isso Studio.

Uso:
  .venv/bin/python .agents/skills/como-faz-isso-shorts/scripts/prepare_voice.py \
      <narration.json> <profile.json|take.mp3> [--scenes scenes.json] --timing <timing.json> --mix <mix.mp3>
"""
from __future__ import annotations

import argparse
import asyncio
import base64
from difflib import SequenceMatcher
import hashlib
import json
import math
import os
from pathlib import Path
import re
import subprocess
import tempfile
import unicodedata
import urllib.error
import urllib.request

import edge_tts
import numpy as np
from scipy import signal

ROOT = Path(__file__).resolve().parents[4]
FPS = 30
SR = 48_000


def ffmpeg(*args, **kwargs):
    return subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', *map(str, args)], check=True, **kwargs)


def write_wav(path: Path, x: np.ndarray):
    x = np.asarray(x, np.float32)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    tmp = path.with_suffix('.f32')
    x.tofile(tmp)
    ffmpeg('-f', 'f32le', '-ar', SR, '-ac', 2, '-i', tmp, '-c:a', 'pcm_s24le', path)
    tmp.unlink()


def loudnorm(source: Path, target: Path, integrated: float = -14.0, peak: float = -1.2):
    first = subprocess.run(
        ['ffmpeg', '-hide_banner', '-nostdin', '-i', str(source), '-af',
         f'loudnorm=I={integrated}:TP={peak}:LRA=7:print_format=json', '-f', 'null', '-'],
        capture_output=True, text=True, check=True,
    )
    measured = json.JSONDecoder().raw_decode(first.stderr[first.stderr.rfind('{'):])[0]
    filt = (
        f'loudnorm=I={integrated}:TP={peak}:LRA=7:measured_I={measured["input_i"]}:'
        f'measured_TP={measured["input_tp"]}:measured_LRA={measured["input_lra"]}:'
        f'measured_thresh={measured["input_thresh"]}:offset={measured["target_offset"]}:linear=true:print_format=json'
    )
    second = subprocess.run(
        ['ffmpeg', '-hide_banner', '-nostdin', '-y', '-i', str(source), '-af', filt,
         '-ar', str(SR), '-c:a', 'pcm_s24le', str(target)],
        capture_output=True, text=True, check=True,
    )
    result = json.JSONDecoder().raw_decode(second.stderr[second.stderr.rfind('{'):])[0]
    return {'first_pass': measured, 'second_pass': result}


def normalize(word: str) -> str:
    ascii_word = unicodedata.normalize('NFKD', word).encode('ascii', 'ignore').decode().casefold()
    return re.sub(r'[^a-z0-9]', '', ascii_word)


def map_tokens_to_words(expected_text: str, heard: list[dict], duration: float) -> list[dict]:
    expected = expected_text.split()
    source = [normalize(w) for w in expected]
    recognized = [normalize(w['w']) for w in heard]
    if len(expected) == len(heard) and all(a == b for a, b in zip(source, recognized)):
        return [{'w': l, 's': float(r['s']), 'e': float(r['e'])} for l, r in zip(expected, heard)]

    matcher = SequenceMatcher(None, source, recognized, autojunk=False)
    aligned = []
    for action, i, j, k, l in matcher.get_opcodes():
        if action == 'equal':
            for left, right in zip(expected[i:j], heard[k:l]):
                aligned.append({'w': left, 's': float(right['s']), 'e': float(right['e'])})
            continue
        if i == j:
            continue
        if k < l:
            start, end = float(heard[k]['s']), float(heard[l - 1]['e'])
        else:
            start = float(heard[k - 1]['e']) if k else max(0.0, float(heard[0]['s']) - 0.1)
            end = float(heard[k]['s']) if k < len(heard) else min(duration, start + 0.1)
        weights = [max(1, len(tok)) for tok in source[i:j]]
        span = max(end - start, 0.04) / sum(weights)
        for tok, weight in zip(expected[i:j], weights):
            w_end = start + weight * span
            aligned.append({'w': tok, 's': start, 'e': w_end})
            start = w_end

    for idx, word in enumerate(aligned):
        word['s'] = float(np.clip(word['s'], 0.0, duration))
        nxt = aligned[idx + 1]['s'] if idx + 1 < len(aligned) else duration
        word['e'] = float(min(max(word['e'], word['s'] + 0.02), max(nxt, word['s'] + 0.02), duration))
    return aligned


def make_captions(words: list[dict], duration: float) -> list[dict]:
    """Legendas virais curtas (máx 26 caracteres ou 4 palavras) para leitura instantânea."""
    groups, current = [], []
    for word in words:
        proposed = ' '.join(w['w'] for w in current + [word])
        if current and (word['scene'] != current[-1]['scene'] or len(proposed) > 26 or len(current) >= 4):
            groups.append(current)
            current = []
        current.append(word)
        if re.search(r'[.!?;:]$', word['w']) and len(current) >= 2:
            groups.append(current)
            current = []
    if current:
        groups.append(current)

    captions = []
    for i, group in enumerate(groups):
        end = min(duration, max(group[-1]['e'] + 0.07, group[0]['s'] + 0.48))
        if i + 1 < len(groups):
            end = min(end, groups[i + 1][0]['s'] - 0.015)
        captions.append({
            'text': ' '.join(w['w'] for w in group),
            'start': round(group[0]['s'], 4),
            'end': round(end, 4),
            'words': [{k: w[k] for k in ('w', 's', 'e')} for w in group],
        })
    return captions


def decode_mono(path: Path, tempo: float = 1.0) -> np.ndarray:
    args = ['-i', path, '-vn']
    if abs(tempo - 1.0) > 1e-4:
        args += ['-af', f'atempo={tempo:.6f}']
    args += ['-f', 'f32le', '-ar', SR, '-ac', 1, '-']
    result = ffmpeg(*args, capture_output=True)
    samples = np.frombuffer(result.stdout, '<f4').copy()
    if len(samples) < SR // 10 or not np.isfinite(samples).all():
        raise ValueError(f'Faixa inválida: {path}')
    return samples


def trim_silence(samples: np.ndarray, words: list[dict], pad_start: float = 0.03, pad_end: float = 0.05):
    duration = len(samples) / SR
    if not words:
        return samples, words
    a = max(0.0, words[0]['s'] - pad_start)
    b = min(duration, words[-1]['e'] + pad_end)
    start_idx = int(round(a * SR))
    end_idx = min(len(samples), int(round(b * SR)))
    clipped = samples[start_idx:end_idx].copy()
    fade = min(int(round(0.01 * SR)), len(clipped) // 2)
    if fade > 0:
        ramp = np.sin(np.linspace(0, np.pi / 2, fade, dtype=np.float32)) ** 2
        clipped[:fade] *= ramp
        clipped[-fade:] *= ramp[::-1]
    shift = start_idx / SR
    shifted = [{'w': w['w'], 's': max(0.0, w['s'] - shift), 'e': max(0.02, w['e'] - shift)} for w in words]
    return clipped, shifted


def assemble_clips(clips, lead: float, gap: float, tail: float):
    cursor = lead
    timing_scenes, timing_words, placed = [], [], []
    for idx, (seg, samples, words) in enumerate(clips):
        seg_gap = float(seg.get('gap_after', gap)) if idx < len(clips) - 1 else 0.0
        seg_dur = len(samples) / SR
        scene_start = 0.0 if idx == 0 else cursor - (float(clips[idx - 1][0].get('gap_after', gap)) / 2)
        scene_end = cursor + seg_dur + (seg_gap / 2 if idx < len(clips) - 1 else tail)
        for w in words:
            timing_words.append({'w': w['w'], 's': round(cursor + w['s'], 4), 'e': round(cursor + w['e'], 4), 'scene': seg['id']})
        timing_scenes.append({'id': seg['id'], 'start': round(scene_start, 4), 'end': round(scene_end, 4), 'text': seg['text']})
        placed.append((cursor, samples))
        cursor += seg_dur + seg_gap

    total_frames = math.ceil((cursor + tail) * FPS)
    duration = total_frames / FPS
    timing_scenes[-1]['end'] = duration

    n = int(round(duration * SR))
    voice_track = np.zeros(n, dtype=np.float32)
    for start_sec, samples in placed:
        a = int(round(start_sec * SR))
        b = min(n, a + len(samples))
        if b > a:
            voice_track[a:b] += samples[: b - a]
    return duration, timing_scenes, timing_words, voice_track


def elevenlabs_request(endpoint: str, api_key: str, payload: dict | None = None) -> dict:
    url = f'https://api.elevenlabs.io{endpoint}'
    data = json.dumps(payload).encode('utf-8') if payload is not None else None
    headers = {'xi-api-key': api_key, 'Accept': 'application/json'}
    if data is not None:
        headers['Content-Type'] = 'application/json'
    req = urllib.request.Request(url, data=data, headers=headers, method='POST' if data is not None else 'GET')
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.loads(resp.read().decode('utf-8'))
    except urllib.error.HTTPError as err:
        detail = err.read().decode('utf-8', errors='replace')[:400]
        raise RuntimeError(f'Erro ElevenLabs HTTP {err.code} em {endpoint}: {detail}') from err


def chars_to_words(alignment: dict) -> list[dict]:
    chars = alignment.get('characters', [])
    starts = alignment.get('character_start_times_seconds', [])
    ends = alignment.get('character_end_times_seconds', [])
    words, cur, cs, ce = [], [], None, None
    for ch, s, e in zip(chars, starts, ends):
        if ch.isspace():
            if cur:
                words.append({'w': ''.join(cur), 's': float(cs), 'e': float(ce)})
                cur, cs, ce = [], None, None
        else:
            if cs is None:
                cs = s
            ce = e
            cur.append(ch)
    if cur:
        words.append({'w': ''.join(cur), 's': float(cs), 'e': float(ce)})
    return words


def synthesize_elevenlabs(segments: list[dict], profile: dict, slug: str):
    api_key = (os.environ.get('ELEVENLABS_RAW_KEY') or os.environ.get('ELEVENLABS_API_KEY') or '').strip()
    if not api_key:
        raise RuntimeError('ELEVENLABS_RAW_KEY / ELEVENLABS_API_KEY não configurada.')

    voice_id = profile.get('voice_id') or 'TX3LPaxmHKxFdv7VOQHJ'
    voice_label = profile.get('voice_name', voice_id)
    model_id = profile.get('model_id', 'eleven_multilingual_v2')
    output_format = profile.get('output_format', 'mp3_44100_128')
    voice_settings = profile.get('voice_settings', {'stability': 0.42, 'similarity_boost': 0.78})
    tempo = float(profile.get('tempo', 1.14))
    lead = float(profile.get('lead', 0.08))
    gap = float(profile.get('gap', 0.14))
    tail = float(profile.get('tail', 0.4))

    archive_dir = ROOT / 'voice' / 'elevenlabs' / slug
    archive_dir.mkdir(parents=True, exist_ok=True)
    print(f'ElevenLabs · voz "{voice_label}" ({voice_id}) · arquivo em {archive_dir.relative_to(ROOT)}', flush=True)

    clips = []
    for idx, seg in enumerate(segments):
        sig = hashlib.sha256(json.dumps({
            'text': seg['text'], 'voice_id': voice_id, 'model_id': model_id,
            'output_format': output_format, 'voice_settings': voice_settings,
        }, sort_keys=True, ensure_ascii=False).encode()).hexdigest()

        mp3_path = archive_dir / f"{idx + 1:02d}-{seg['id']}.mp3"
        meta_path = archive_dir / f"{idx + 1:02d}-{seg['id']}.json"
        heard = None
        if mp3_path.exists() and meta_path.exists():
            saved = json.loads(meta_path.read_text(encoding='utf-8'))
            if saved.get('signature') == sig and saved.get('words') and mp3_path.stat().st_size > 1000:
                heard = saved['words']
                print(f'  Reaproveitando tomada arquivada: {mp3_path.name}', flush=True)

        if heard is None:
            print(f'  Gerando cena na ElevenLabs: {seg["id"]}…', flush=True)
            payload = {'text': seg['text'], 'model_id': model_id, 'voice_settings': voice_settings}
            if idx > 0:
                payload['previous_text'] = segments[idx - 1]['text']
            if idx + 1 < len(segments):
                payload['next_text'] = segments[idx + 1]['text']
            resp = elevenlabs_request(f'/v1/text-to-speech/{voice_id}/with-timestamps?output_format={output_format}', api_key, payload)
            mp3_path.write_bytes(base64.b64decode(resp['audio_base64']))
            heard = chars_to_words(resp.get('normalized_alignment') or resp.get('alignment') or {})
            meta_path.write_text(json.dumps({'signature': sig, 'voice_id': voice_id, 'voice_name': voice_label, 'words': heard}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

        scaled_heard = [{'w': w['w'], 's': w['s'] / tempo, 'e': w['e'] / tempo} for w in heard]
        samples = decode_mono(mp3_path, tempo=tempo)
        aligned = map_tokens_to_words(seg['text'], scaled_heard, len(samples) / SR)
        trimmed, shifted = trim_silence(samples, aligned)
        clips.append((seg, trimmed, shifted))

    return assemble_clips(clips, lead, gap, tail)


async def synthesize_edge(segments: list[dict], profile: dict, work: Path):
    voice = profile.get('voice', 'pt-BR-AntonioNeural')
    rate = profile.get('rate', '+28%')
    pitch = profile.get('pitch', '+0Hz')
    lead = float(profile.get('lead', 0.08))
    gap = float(profile.get('gap', 0.14))
    tail = float(profile.get('tail', 0.4))

    clips = []
    for seg in segments:
        mp3 = work / f"{seg['id']}.mp3"
        heard = []
        tts = edge_tts.Communicate(seg['text'], voice, rate=rate, pitch=pitch, boundary='WordBoundary', receive_timeout=45)
        with mp3.open('wb') as f:
            async for item in tts.stream():
                if item['type'] == 'audio':
                    f.write(item['data'])
                elif item['type'] == 'WordBoundary':
                    heard.append({'w': item['text'], 's': item['offset'] / 10_000_000, 'e': (item['offset'] + item['duration']) / 10_000_000})
        samples = decode_mono(mp3)
        aligned = map_tokens_to_words(seg['text'], heard, len(samples) / SR)
        trimmed, shifted = trim_silence(samples, aligned)
        clips.append((seg, trimmed, shifted))
    return assemble_clips(clips, lead, gap, tail)


def synthesize_kokoro(segments: list[dict], profile: dict, slug: str):
    """Sintetiza narração local gratuita e ilimitada via Kokoro-82M (ONNX) com blend de vozes
    e alinhamento palavra por palavra via faster-whisper."""
    from faster_whisper import WhisperModel
    from kokoro_onnx import Kokoro
    import soundfile as sf

    model_path = Path(profile.get('model_path', ROOT / '.cache/kokoro/kokoro-v1.0.onnx'))
    voices_path = Path(profile.get('voices_path', ROOT / '.cache/kokoro/voices-v1.0.bin'))
    if not model_path.is_absolute():
        model_path = ROOT / model_path
    if not voices_path.is_absolute():
        voices_path = ROOT / voices_path
    if not model_path.exists() or not voices_path.exists():
        raise FileNotFoundError(
            f'Arquivos do Kokoro-82M não encontrados em {model_path} / {voices_path}. '
            'Baixe kokoro-v1.0.onnx e voices-v1.0.bin em .cache/kokoro/.'
        )

    lang = profile.get('lang', 'pt-br')
    speed = float(profile.get('speed', 1.30))
    tempo = float(profile.get('tempo', 1.0))
    lead = float(profile.get('lead', 0.08))
    gap = float(profile.get('gap', 0.12))
    tail = float(profile.get('tail', 0.35))
    voice_spec = profile.get('voice', 'pm_alex')
    blend_spec = profile.get('blend')
    whisper_size = profile.get('whisper_model', 'base')

    kokoro = Kokoro(str(model_path), str(voices_path))
    if isinstance(blend_spec, dict) and blend_spec:
        style = None
        for v_name, weight in blend_spec.items():
            part = kokoro.get_voice_style(v_name) * float(weight)
            style = part if style is None else (style + part)
        voice_input = style
        voice_label = '+'.join(f'{k}:{v}' for k, v in blend_spec.items())
    else:
        voice_input = voice_spec
        voice_label = str(voice_spec)

    archive_dir = ROOT / 'voice' / 'kokoro' / slug
    archive_dir.mkdir(parents=True, exist_ok=True)
    print(f'Kokoro-82M · voz "{voice_label}" (speed={speed}) · arquivo em {archive_dir.relative_to(ROOT)}', flush=True)

    whisper = None
    clips = []
    for idx, seg in enumerate(segments):
        sig = hashlib.sha256(json.dumps({
            'text': seg['text'], 'voice': voice_label, 'lang': lang, 'speed': speed, 'whisper': whisper_size,
        }, sort_keys=True, ensure_ascii=False).encode()).hexdigest()

        wav_path = archive_dir / f"{idx + 1:02d}-{seg['id']}.wav"
        meta_path = archive_dir / f"{idx + 1:02d}-{seg['id']}.json"
        heard = None
        if wav_path.exists() and meta_path.exists():
            saved = json.loads(meta_path.read_text(encoding='utf-8'))
            if saved.get('signature') == sig and saved.get('words') and wav_path.stat().st_size > 1000:
                heard = saved['words']
                print(f'  Reaproveitando tomada Kokoro arquivada: {wav_path.name}', flush=True)

        if heard is None:
            print(f'  Gerando cena no Kokoro-82M: {seg["id"]}…', flush=True)
            audio24, sr_k = kokoro.create(seg['text'], voice=voice_input, speed=speed, lang=lang)
            audio24 = np.asarray(audio24, dtype=np.float32)
            sf.write(wav_path, audio24, sr_k)
            if whisper is None:
                whisper = WhisperModel(whisper_size, device='cpu', compute_type='int8')
            audio16 = signal.resample_poly(audio24, 16000, sr_k).astype(np.float32)
            w_segs, _ = whisper.transcribe(audio16, language='pt', word_timestamps=True, vad_filter=False)
            heard = [
                {'w': w.word.strip(), 's': float(w.start), 'e': float(w.end)}
                for s in w_segs
                for w in (s.words or [])
                if w.word.strip()
            ]
            meta_path.write_text(
                json.dumps({'signature': sig, 'voice': voice_label, 'words': heard}, ensure_ascii=False, indent=2) + '\n',
                encoding='utf-8',
            )

        scaled_heard = [{'w': w['w'], 's': w['s'] / tempo, 'e': w['e'] / tempo} for w in heard]
        samples = decode_mono(wav_path, tempo=tempo)
        aligned = map_tokens_to_words(seg['text'], scaled_heard, len(samples) / SR)
        trimmed, shifted = trim_silence(samples, aligned)
        clips.append((seg, trimmed, shifted))

    return assemble_clips(clips, lead, gap, tail)


def place_stereo(buf: np.ndarray, mono: np.ndarray, at_sec: float, gain: float = 1.0, pan: float = 0.0):
    a = int(round(at_sec * SR))
    if a < 0 or a >= len(buf):
        return
    end = min(len(buf), a + len(mono))
    chunk = (mono[: end - a] * gain).astype(np.float32)
    buf[a:end, 0] += chunk * math.sqrt((1.0 - pan) / 2.0)
    buf[a:end, 1] += chunk * math.sqrt((1.0 + pan) / 2.0)


def synth_sfx(kind: str, rng: np.random.Generator) -> np.ndarray:
    if kind == 'thunder':
        u = np.arange(int(1.6 * SR)) / SR
        rumble = signal.sosfilt(signal.butter(2, [35, 220], 'bandpass', fs=SR, output='sos'), rng.standard_normal(len(u)))
        crack = signal.sosfilt(signal.butter(2, [900, 4200], 'bandpass', fs=SR, output='sos'), rng.standard_normal(len(u))) * np.exp(-u * 14)
        env = (1 - np.exp(-u * 40)) * np.exp(-u * 1.9)
        return (rumble * 0.8 + crack * 0.35) * env * 0.28
    if kind == 'radio':
        u = np.arange(int(0.28 * SR)) / SR
        beep = np.sin(2 * np.pi * 1480 * u) * (u < 0.09)
        static = signal.sosfilt(signal.butter(2, [1200, 3800], 'bandpass', fs=SR, output='sos'), rng.standard_normal(len(u))) * 0.35
        return (beep * 0.35 + static) * np.exp(-u * 6) * 0.14
    if kind == 'click':
        u = np.arange(int(0.08 * SR)) / SR
        return np.sin(2 * np.pi * 1800 * u) * np.exp(-u * 65) * 0.16
    if kind == 'check':
        u = np.arange(int(0.32 * SR)) / SR
        return (np.sin(2 * np.pi * 880 * u) + 0.5 * np.sin(2 * np.pi * 1318.5 * u)) * np.exp(-u * 11) * (1 - np.exp(-u * 250)) * 0.12
    if kind == 'alarm':
        u = np.arange(int(0.45 * SR)) / SR
        pulse = ((u * 8).astype(int) % 2 == 0).astype(float)
        return np.sin(2 * np.pi * 920 * u) * pulse * np.exp(-u * 3) * 0.09
    if kind == 'touchdown':
        u = np.arange(int(0.6 * SR)) / SR
        thud = np.sin(2 * np.pi * (85 * np.exp(-u * 6)) * u) * np.exp(-u * 7)
        screech = signal.sosfilt(signal.butter(2, [1800, 3400], 'bandpass', fs=SR, output='sos'), rng.standard_normal(len(u))) * np.exp(-u * 10) * 0.25
        return (thud * 0.7 + screech) * 0.22
    if kind == 'roar':
        u = np.arange(int(0.95 * SR)) / SR
        growl = np.sin(2 * np.pi * (95 - 32 * u) * u) + 0.55 * np.sin(2 * np.pi * (190 - 60 * u) * u)
        rasp = signal.sosfilt(signal.butter(2, [180, 950], 'bandpass', fs=SR, output='sos'), rng.standard_normal(len(u)))
        env = (1 - np.exp(-u * 18)) * np.exp(-u * 2.4)
        return (growl * 0.45 + rasp * 0.85) * env * 0.24
    if kind == 'pow':
        u = np.arange(int(0.26 * SR)) / SR
        punch = np.sin(2 * np.pi * (160 * np.exp(-u * 14)) * u) * np.exp(-u * 12)
        snap = signal.sosfilt(signal.butter(2, [1100, 4800], 'bandpass', fs=SR, output='sos'), rng.standard_normal(len(u))) * np.exp(-u * 24)
        return (punch * 0.85 + snap * 0.5) * 0.26
    # whoosh default
    u = np.arange(int(0.35 * SR)) / SR
    noise = signal.sosfilt(signal.butter(2, [600, 4600], 'bandpass', fs=SR, output='sos'), rng.standard_normal(len(u)))
    return noise * (np.sin(np.pi * np.clip(u / 0.35, 0, 1)) ** 2) * 0.11


def build_soundscape(duration: float, timing_scenes: list[dict], timing_words: list[dict], scene_specs: list[dict]) -> np.ndarray:
    n = int(round(duration * SR))
    t = np.arange(n, dtype=np.float64) / SR
    rng = np.random.default_rng(2026)
    bed = np.zeros((n, 2), dtype=np.float32)

    # Subtle cinematic suspense pulse + atmospheric rain bed on storm scenes
    for j, f in enumerate([73.416, 110.0, 146.832, 220.0]):
        env = 0.65 + 0.35 * np.sin(2 * np.pi * (0.05 + j * 0.01) * t + j) ** 2
        for ch in range(2):
            bed[:, ch] += (np.sin(2 * np.pi * f * (1 + (-1 if ch == 0 else 1) * 0.0008) * t) * env * 0.0024).astype(np.float32)

    # Atmospheric beds: rain (storm-cockpit/sky-runway), shaft rumble (elevator-shaft), water (sinking-car), wind (sky-freefall)
    rain_raw = signal.sosfilt(signal.butter(2, [500, 3800], 'bandpass', fs=SR, output='sos'), rng.standard_normal(n)).astype(np.float32)
    shaft_raw = signal.sosfilt(signal.butter(2, [65, 420], 'bandpass', fs=SR, output='sos'), rng.standard_normal(n)).astype(np.float32)
    water_raw = signal.sosfilt(signal.butter(2, [120, 680], 'bandpass', fs=SR, output='sos'), rng.standard_normal(n)).astype(np.float32)
    wind_raw = signal.sosfilt(signal.butter(2, [240, 1900], 'bandpass', fs=SR, output='sos'), rng.standard_normal(n)).astype(np.float32)
    rain_mask = np.zeros(n, dtype=np.float32)
    shaft_mask = np.zeros(n, dtype=np.float32)
    water_mask = np.zeros(n, dtype=np.float32)
    wind_mask = np.zeros(n, dtype=np.float32)
    spec_by_id = {s['id']: s for s in scene_specs}
    for ts in timing_scenes:
        spec = spec_by_id.get(ts['id'], {})
        env_name = spec.get('environment')
        a, b = int(round(ts['start'] * SR)), min(n, int(round(ts['end'] * SR)))
        level = float(spec.get('envOptions', {}).get('stormIntensity', 0.85))
        if env_name in ('storm-cockpit', 'sky-runway'):
            rain_mask[a:b] = level * 0.012
        elif env_name == 'elevator-shaft':
            shaft_mask[a:b] = level * 0.022
        elif env_name == 'sinking-car':
            water_mask[a:b] = level * 0.020
        elif env_name in ('sky-freefall', 'frozen-lake'):
            wind_mask[a:b] = level * 0.014
    bed[:, 0] += rain_raw * rain_mask + shaft_raw * shaft_mask + water_raw * water_mask + wind_raw * wind_mask
    bed[:, 1] += (
        np.roll(rain_raw, 420) * rain_mask
        + np.roll(shaft_raw, 280) * shaft_mask
        + np.roll(water_raw, 360) * water_mask
        + np.roll(wind_raw, 510) * wind_mask
    )

    # Duck bed during speech
    control = np.zeros(n, dtype=np.float32)
    for w in timing_words:
        a = max(0, int(round((w['s'] - 0.05) * SR)))
        b = min(n, int(round((w['e'] + 0.12) * SR)))
        control[a:b] = 1.0
    control = signal.sosfilt(signal.butter(1, 5, fs=SR, output='sos'), control)
    duck = 1.0 - 0.55 * np.clip(control, 0.0, 1.0)
    fade = np.minimum(t / 0.25, 1.0) * np.minimum((duration - t) / 0.5, 1.0)
    bed *= (duck * fade)[:, None].astype(np.float32)

    # Synchronized scene transition whooshes & explicit SFX cues
    sfx = np.zeros_like(bed)
    for idx, ts in enumerate(timing_scenes):
        if idx > 0:
            place_stereo(sfx, synth_sfx('whoosh', rng), max(0.0, ts['start'] - 0.12), gain=0.85, pan=-0.2 if idx % 2 else 0.2)
        spec = spec_by_id.get(ts['id'], {})
        # Auto thunder on lightning flashes
        for lf in spec.get('envOptions', {}).get('lightningFrames', [])[:2]:
            place_stereo(sfx, synth_sfx('thunder', rng), ts['start'] + float(lf), gain=0.75)
        for cue in spec.get('sfx', []):
            at_sec = ts['start'] + float(cue.get('fallback', 0.2)) * max(0.1, ts['end'] - ts['start'])
            if cue.get('atWord'):
                hit = next((w for w in timing_words if w['scene'] == ts['id'] and normalize(w['w']) == normalize(cue['atWord'])), None)
                if hit:
                    at_sec = hit['s']
            place_stereo(sfx, synth_sfx(cue['kind'], rng), at_sec, gain=0.9)

    return bed + sfx


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('script', type=Path)
    parser.add_argument('take', type=Path)
    parser.add_argument('--scenes', type=Path, default=None)
    parser.add_argument('--timing', type=Path, required=True)
    parser.add_argument('--mix', type=Path, required=True)
    args = parser.parse_args()

    segments = json.loads(args.script.read_text(encoding='utf-8'))
    scene_specs = json.loads(args.scenes.read_text(encoding='utf-8')) if args.scenes and args.scenes.exists() else []
    slug = args.script.resolve().parent.name

    with tempfile.TemporaryDirectory(prefix='cfi-audio-') as folder:
        work = Path(folder)
        profile = json.loads(args.take.read_text(encoding='utf-8'))
        target_lufs = float(profile.get('target_lufs', -14.0))
        if profile.get('provider') == 'elevenlabs':
            duration, timing_scenes, timing_words, voice_mono = synthesize_elevenlabs(segments, profile, slug)
        elif profile.get('provider') == 'kokoro':
            duration, timing_scenes, timing_words, voice_mono = synthesize_kokoro(segments, profile, slug)
        else:
            duration, timing_scenes, timing_words, voice_mono = asyncio.run(synthesize_edge(segments, profile, work))

        captions = make_captions(timing_words, duration)
        timing = {'duration': duration, 'fps': FPS, 'scenes': timing_scenes, 'words': timing_words, 'captions': captions}

        raw_v = work / 'voice_raw.wav'
        norm_v = work / 'voice_norm.wav'
        write_wav(raw_v, voice_mono)
        loudnorm(raw_v, norm_v, integrated=target_lufs - 1.0, peak=-1.8)

        v_bytes = ffmpeg('-i', norm_v, '-f', 'f32le', '-ac', 2, '-ar', SR, '-', capture_output=True).stdout
        voice_stereo = np.frombuffer(v_bytes, dtype=np.float32).reshape(-1, 2)
        soundscape = build_soundscape(duration, timing_scenes, timing_words, scene_specs)

        mixed = soundscape.copy()
        length = min(len(mixed), len(voice_stereo))
        mixed[:length] += voice_stereo[:length]

        premaster = work / 'premaster.wav'
        master = work / 'master.wav'
        write_wav(premaster, mixed)
        stats = loudnorm(premaster, master, integrated=target_lufs, peak=-1.2)

        args.mix.parent.mkdir(parents=True, exist_ok=True)
        args.timing.parent.mkdir(parents=True, exist_ok=True)
        ffmpeg('-i', master, '-codec:a', 'libmp3lame', '-b:a', '256k', args.mix)
        args.timing.write_text(json.dumps(timing, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'Áudio masterizado: {duration:.2f}s · {len(timing_words)} palavras · {len(captions)} legendas · LUFS {stats["second_pass"]["output_i"]}')


if __name__ == '__main__':
    main()
