import React from "react";

export const Card = ({ children, className = "", hover = false }) => {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 ${
        hover ? "hover:shadow-md hover:border-slate-300 transition-all duration-200" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = "" }) => (
  <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-5 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = "" }) => (
  <h3 className="text-lg font-bold text-slate-900 tracking-tight">{children}</h3>
);

export const CardDescription = ({ children, className = "" }) => (
  <p className="text-xs text-slate-500 mt-0.5">{children}</p>
);
