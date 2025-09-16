import React from "react";

export default function TaskItem({ task, toggleComplete, deleteTask, formatTime }) {
  return (
    <li
      className={`flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 ${
        task.completed ? "opacity-60" : ""
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task.id)}
        className="w-5 h-5"
      />
      <div className="flex-1 min-w-0">
        <div className={`truncate ${task.completed ? "line-through" : ""}`}>
          {task.text}
        </div>
        <div className="text-xs text-slate-400">{formatTime(task.createdAt)}</div>
      </div>
      <button
        onClick={() => deleteTask(task.id)}
        className="text-sm px-2 py-1 rounded-md hover:bg-red-50 text-red-600 border border-red-100"
      >
        Delete
      </button>
    </li>
  );
}
