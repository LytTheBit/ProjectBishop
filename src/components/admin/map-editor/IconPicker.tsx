"use client";

import { MAP_ICONS } from "@/lib/maps/icons";

interface Props {
  value?: string;
  onChange: (id: string | undefined) => void;
  /** Label of the "no choice" button, e.g. "Come il tag". */
  resetLabel: string;
}

/** Grid of the available icons; the chosen one is highlighted. */
export default function IconPicker({ value, onChange, resetLabel }: Props) {
  return (
    <div className="icon-picker">
      <div className="icon-grid" role="listbox" aria-label="Icona">
        {MAP_ICONS.map((icon) => (
          <button
            key={icon.id}
            type="button"
            role="option"
            aria-selected={value === icon.id}
            title={icon.label}
            className="icon-cell"
            onClick={() => onChange(icon.id)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon.svg }} />
          </button>
        ))}
      </div>
      <button type="button" className="link-button" onClick={() => onChange(undefined)} disabled={!value}>
        {resetLabel}
      </button>
    </div>
  );
}
