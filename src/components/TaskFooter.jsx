import React from "react";

export default function TaskFooter({ clearAll }) {
  return (
    <footer className="mt-6 text-sm text-slate-500 flex items-center justify-between">
      <div>Local persistence: automatic (localStorage)</div>
      <button
        onClick={clearAll}
        className="text-xs px-2 py-1 rounded hover:bg-slate-50"
      >
        Clear all
      </button>
    </footer>
  );
}
