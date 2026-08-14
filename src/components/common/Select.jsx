import React from "react";

export const Select = ({
  label,
  name,
  value,
  onChange,
  options = [],
  error,
  required = false,
  disabled = false,
  className = ""
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-slate-700 tracking-wide">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`w-full text-sm rounded-xl border bg-white px-3 py-2 text-slate-800 transition-all outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 ${
          error ? "border-rose-400" : "border-slate-300"
        } disabled:bg-slate-50 disabled:text-slate-400`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-rose-500 mt-0.5">{error}</p>}
    </div>
  );
};
