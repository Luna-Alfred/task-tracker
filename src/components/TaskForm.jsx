import React from "react";

export default function TaskForm({ text, setText, addTask, inputRef }) {
  return (
    <form onSubmit={addTask} className="flex gap-3 mb-4">
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task and press Enter"
        className="flex-1 border border-slate-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-lg bg-slate-900 text-white hover:opacity-90 disabled:opacity-60"
        disabled={!text.trim()}
      >
        Add
      </button>
    </form>
  );
}
