"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface SelectOption { value: string; label: string }

export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = "Select option",
  className = "",
  disabled = false,
  compact = false,
  triggerClassName = "",
  dropdownClassName = "",
  openUp = false,
}: { id?: string; value?: string; onChange?: (event: { target: { value: string } }) => void; options?: SelectOption[]; placeholder?: string; className?: string; disabled?: boolean; compact?: boolean; triggerClassName?: string; dropdownClassName?: string; openUp?: boolean }) {
  const generatedId = useId();
  const selectId = id || generatedId;

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClick = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleSelect = (option: SelectOption) => {
    onChange?.({ target: { value: option.value } });
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={wrapperRef}
      className={`relative min-w-0 ${open ? "z-50" : ""} ${className}`}
    >
      {/* Select Trigger */}
      <button
        ref={triggerRef}
        id={selectId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${selectId}-options`}
        onClick={() => setOpen((previous) => !previous)}
        className={`flex w-full items-center justify-between border text-left font-sans font-semibold text-primary transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 ${compact ? "gap-1 rounded-full bg-accent-light px-3 py-1.5 text-[11px]" : "h-11 gap-2 rounded-xl bg-white px-3 text-sm sm:px-4"} ${open ? "border-primary bg-accent-light" : "border-border hover:border-primary/40 hover:bg-accent-light"} ${triggerClassName}`}
      >
        <span className="truncate">{selected?.label || placeholder}</span>

        <ChevronDown
          size={compact ? 12 : 16}
          strokeWidth={1.7}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          id={`${selectId}-options`}
          role="listbox"
          aria-label={placeholder}
          className={`absolute right-0 z-50 max-h-56 overflow-y-auto overscroll-contain rounded-2xl border border-primary/15 bg-white p-1.5 shadow-[0_12px_35px_rgba(100,82,161,0.12)] ${openUp ? "bottom-full mb-2" : "top-full mt-2"} ${compact ? "w-44" : "left-0"} ${dropdownClassName}`}
        >
          {options.map((option) => {
            const active = option.value === value;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(option)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left font-sans text-[13px] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:outline-none focus-visible:ring-inset ${active ? "bg-accent font-semibold text-primary-dark" : "text-secondary hover:bg-accent-light hover:text-primary"}`}
              >
                <span>{option.label}</span>

                {active && (
                  <Check
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="shrink-0 text-primary"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
