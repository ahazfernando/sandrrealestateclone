"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

type AuthFieldProps = {
  id: string;
  label: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder: string;
  autoComplete?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  showPasswordToggle?: boolean;
};

export function AuthField({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  value,
  onChange,
  error,
  disabled,
  required,
  showPasswordToggle = false,
}: AuthFieldProps) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password" || showPasswordToggle;
  const inputType = isPassword && showPasswordToggle ? (visible ? "text" : "password") : type;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-[#000000]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={inputType}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={cn(
            "flex h-11 w-full rounded-lg border border-[#E0E0E0] bg-white px-3.5 text-sm text-[#000000] placeholder:text-[#999999] outline-none transition-colors",
            "focus-visible:border-[#000000]/30 focus-visible:ring-2 focus-visible:ring-[#000000]/10",
            "disabled:cursor-not-allowed disabled:opacity-50",
            showPasswordToggle && "pr-11",
            error && "border-red-500 focus-visible:ring-red-500/20",
          )}
        />
        {showPasswordToggle ? (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            disabled={disabled}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#666666] transition-colors hover:bg-[#f5f5f5] hover:text-[#000000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000000]/20 disabled:opacity-50"
            aria-label={visible ? "Hide password" : "Show password"}
          >
            {visible ? (
              <EyeOff className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            ) : (
              <Eye className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            )}
          </button>
        ) : null}
      </div>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
