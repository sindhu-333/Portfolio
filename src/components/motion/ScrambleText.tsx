import { useEffect, useRef, useState } from 'react';

const GLYPHS = '01_/#$%*+-<>ABCDEF';

interface ScrambleTextProps {
  text: string;
  className?: string;
  still?: boolean;
  trigger?: boolean;
}

export function ScrambleText({ text, className = '', still = false, trigger = false }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const runScramble = () => {
    if (still) {
      setDisplay(text);
      return;
    }
    if (timerRef.current) window.clearInterval(timerRef.current);
    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      iteration += 0.45;
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < iteration) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setDisplay(next);
      if (iteration >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplay(text);
      }
    }, 28);
  };

  useEffect(() => {
    if (trigger) runScramble();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, text]);

  return (
    <span onMouseEnter={runScramble} className={className}>
      {display}
    </span>
  );
}
