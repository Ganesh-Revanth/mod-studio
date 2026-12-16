import React, { useLayoutEffect, useRef, useState } from 'react';

export interface SegOption<T extends string> {
  value: T;
  label: React.ReactNode;
}

interface SegProps<T extends string> {
  options: SegOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  style?: React.CSSProperties;
}

/** Segmented control with a glass thumb that slides (and overshoots) between options. */
export function Seg<T extends string>({ options, value, onChange, label, style }: SegProps<T>) {
  const ref = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current?.querySelector('button.on') as HTMLElement | null;
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [value, options.length]);

  return (
    <div className="seg" role="group" aria-label={label} style={style} ref={ref}>
      {thumb && (
        <span
          className="seg-thumb"
          aria-hidden="true"
          style={{ ['--x' as string]: `${thumb.x}px`, ['--w' as string]: `${thumb.w}px` }}
        />
      )}
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className={o.value === value ? 'on' : ''}
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
