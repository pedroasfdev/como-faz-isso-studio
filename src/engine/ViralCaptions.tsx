import React from 'react';

export function ViralCaptions({
  words,
  spokenIndex,
  accentColor,
}: {
  words: {w: string; s: number; e: number}[];
  spokenIndex: number;
  accentColor: string;
}) {
  return (
    <div className="cfi-captions">
      <div className="cfi-caption-pill" style={{borderBottomColor: accentColor}}>
        {words.map((word, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && ' '}
            <span
              className={idx === spokenIndex ? 'cfi-word-active' : undefined}
              style={{color: idx === spokenIndex ? accentColor : '#ffffff'}}
            >
              {word.w}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
