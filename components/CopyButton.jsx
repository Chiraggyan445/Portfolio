'use client';
import { useRef, useState } from 'react';

export default function CopyButton({ value, children }) {
  const [label, setLabel] = useState(null);
  const timer = useRef();

  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setLabel('Copied ✓'); }
    catch { setLabel(value); }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLabel(null), 1800);
  };

  return (
    <button type="button" className={label ? 'ok' : undefined} onClick={copy}>
      {label ?? children}
    </button>
  );
}
