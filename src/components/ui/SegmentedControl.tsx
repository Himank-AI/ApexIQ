"use client";

export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-sm border border-apex-border">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase transition-colors ${
              active ? "bg-white/10 text-apex-text" : "text-apex-muted hover:text-apex-text"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
