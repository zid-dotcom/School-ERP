import React from "react";

export const Input = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  icon: Icon,
  required = false,
  disabled = false,
  className = "",
  rows
}) => {
  const isTextArea = type === "textarea";

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-slate-700 tracking-wide">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 text-slate-400 pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}
        {isTextArea ? (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows || 3}
            disabled={disabled}
            required={required}
            className={`w-full text-sm rounded-xl border bg-white px-3 py-2 text-slate-800 transition-all outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 ${
              error ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20" : "border-slate-300"
            } disabled:bg-slate-50 disabled:text-slate-400`}
          />
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            className={`w-full text-sm rounded-xl border bg-white py-2 text-slate-800 transition-all outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 ${
              Icon ? "pl-9 pr-3" : "px-3"
            } ${error ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20" : "border-slate-300"} disabled:bg-slate-50 disabled:text-slate-400`}
          />
        )}
      </div>
      {error && <p className="text-xs text-rose-500 mt-0.5">{error}</p>}
    </div>
  );
};
