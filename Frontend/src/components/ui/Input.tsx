import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface InputProps {
  label: string;
  name: string;
  type?: React.HTMLInputTypeAttribute;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  hint?: string;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
}

export default function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  hint,
  autoComplete,
  placeholder,
  required,
}: InputProps) {
  const [reveal, setReveal] = useState(false);
  const isPassword = type === "password";
  const actualType = isPassword && reveal ? "text" : type;
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium text-stone-700">
        {label}
        {required && <span aria-hidden="true" className="ml-0.5 text-red-700">*</span>}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={actualType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={
            [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") ||
            undefined
          }
          className={`w-full rounded-xl border bg-white px-4 py-3 pr-4 text-base text-stone-900 shadow-sm transition duration-200 placeholder:text-stone-500 focus:outline-none focus:ring-2 ${
            isPassword ? "pr-12" : ""
          } ${
            error
              ? "border-red-600 focus:ring-red-200"
              : "border-stone-300 focus:border-yellow-900 focus:ring-yellow-900/20"
          }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            aria-label={reveal ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex items-center px-4 text-stone-500 transition-colors hover:text-stone-800"
          >
            {reveal ? (
              <EyeOff size={20} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Eye size={20} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {hint && !error && (
        <p id={hintId} className="text-xs text-stone-600">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
