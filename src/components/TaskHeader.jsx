import React from "react";

export default function TaskHeader({ counts }) {
  return (
    <header className="flex items-center justify-between mb-4">
      <div>
        <h1 className="text-2xl font-semibold">Task Tracker</h1>
        <p className="text-sm text-slate-500">
          Add tasks, complete them, or delete. Completed tasks move to the end.
        </p>
      </div>
      <div className="text-sm text-slate-600 text-right">
        <div>{counts.pending} pending</div>
        <div className="text-slate-400">{counts.completed} completed</div>
      </div>
    </header>
  );
}
