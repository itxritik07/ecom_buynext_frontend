import { useState, useId } from "react";
import { inputClass } from "./Styles.jsx";

const Dropdown = ({
    options,
    value,
    onChange,
    placeholder = "Select an option",
    disabled = false,
    ariaLabel = "Select an option"
}) => {

    const [open, setOpen] = useState(false);
    const id = useId();

    return (
        <div
            className={`relative w-full min-w-0 flex-1
            ${open && !disabled ? "z-40" : "z-0"}`}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    setOpen(false);
                }
            }}
            onKeyDown={(e) => {
                if (e.key === "Escape") {
                    setOpen(false);
                }
            }}
        >

            {/* Selected Option */}
            <button
                className={`${inputClass} flex items-center justify-between gap-3 cursor-pointer text-left transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50`}
                type="button"
                disabled={disabled}
                aria-label={ariaLabel}
                aria-expanded={open && !disabled}
                aria-controls={id}
                onClick={() => setOpen(!open)}
            >
                <span className="truncate">
                    {options.find(
                        (option) => option.value === value
                    )?.label || placeholder}
                </span>

                {/* Dropdown Arrow */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    aria-hidden="true"
                    className={`h-3 w-3 shrink-0 fill-current transition-transform duration-300
                        ${open && !disabled ? "rotate-0" : "-rotate-90"}`}
                >
                    <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" />
                </svg>
            </button>

            {/* Dropdown Options */}
            <div
                id={id}
                className={`absolute left-0 right-0 top-full z-50 mt-2 max-h-60 overflow-y-auto rounded-xl border border-white/10 bg-slate-900 p-1.5 shadow-xl shadow-black/30 transition-all duration-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                    ${open && !disabled
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-3 opacity-0 pointer-events-none"}`}
            >
                {options.map((option) => (
                    <button
                        type="button"
                        key={option.value}
                        disabled={disabled}
                        aria-pressed={value === option.value}
                        onClick={() => {
                            onChange(option.value);
                            setOpen(false);
                        }}
                        className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm cursor-pointer transition-all duration-200
                            ${value === option.value
                                ? "bg-blue-500/15 text-sky-400"
                                : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
                    >
                        {option.label}
                    </button>
                ))}
            </div>

        </div>
    );
};

export default Dropdown;
