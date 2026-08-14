import React from "react";
import { Inbox } from "lucide-react";

export const Table = ({ headers, children, emptyMessage = "No data found", loading = false }) => {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-slate-50/80 border-b border-slate-200">
            {headers.map((h, i) => (
              <th
                key={i}
                className={`px-4 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider ${h.className || ''}`}
              >
                {h.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-700">
          {loading ? (
            <tr>
              <td colSpan={headers.length} className="py-12 text-center text-slate-400">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                  <span>Loading data...</span>
                </div>
              </td>
            </tr>
          ) : React.Children.count(children) === 0 ? (
            <tr>
              <td colSpan={headers.length} className="py-12 text-center text-slate-400">
                <div className="flex flex-col items-center gap-2">
                  <Inbox className="w-8 h-8 text-slate-300 stroke-1" />
                  <p className="text-sm font-medium text-slate-500">{emptyMessage}</p>
                </div>
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  );
};
