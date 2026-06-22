"use client";

import { useId } from "react";

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Zoek tools, tags, beschrijvingen…",
  autoFocus = false,
}: SearchBarProps) {
  const id = useId();
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        Zoek
      </label>
      <span
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </span>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--card)] pl-10 pr-3.5 py-2.5 text-sm placeholder:text-muted focus:outline-none focus:border-[color-mix(in_oklab,var(--accent)_60%,var(--border))] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
      />
    </div>
  );
}
