import React, { useState, useEffect, useRef } from "react";

export default function TaskTracker() {
  // Save tasks in localStorage
  const STORAGE_KEY = "task-tracker-v1";
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [text, setText] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Generate unique ID
  const makeId = () =>
    `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  // Add new task
  const addTask = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newTask = {
      id: makeId(),
      text: text.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => {
      const pending = prev.filter((t) => !t.completed);
      const completed = prev.filter((t) => t.completed);
      return [...pending, newTask, ...completed];
    });

    setText("");
    inputRef.current?.focus();
  };

  // Toggle complete/incomplete
  const toggleComplete = (id) => {
    setTasks((prev) => {
      const updated = prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      const pending = updated.filter((t) => !t.completed);
      const completed = updated.filter((t) => t.completed);
      return [...pending, ...completed];
    });
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const counts = {
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  const formatTime = (ts) => new Date(ts).toLocaleString();

  return (
    <div className="min-h-screen flex items-start justify-center p-6 bg-gradient-to-b from-white to-slate-50">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold">Task Tracker</h1>
            <p className="text-sm text-slate-500">
              Add tasks, complete them, or delete. Completed tasks move to the
              end.
            </p>
          </div>
          <div className="text-sm text-slate-600 text-right">
            <div>{counts.pending} pending</div>
            <div className="text-slate-400">{counts.completed} completed</div>
          </div>
        </header>

        {/* Add Task Form */}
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

        {/* Task List */}
        {tasks.length === 0 ? (
          <div className="p-6 text-center text-slate-500">
            No tasks yet — add your first task.
          </div>
        ) : (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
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
                  <div
                    className={`truncate ${
                      task.completed ? "line-through" : ""
                    }`}
                  >
                    {task.text}
                  </div>
                  <div className="text-xs text-slate-400">
                    {formatTime(task.createdAt)}
                  </div>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-sm px-2 py-1 rounded-md hover:bg-red-50 text-red-600 border border-red-100"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Footer */}
        <footer className="mt-6 text-sm text-slate-500 flex items-center justify-between">
          <div>Local persistence: automatic (localStorage)</div>
          <button
            onClick={() => setTasks([])}
            className="text-xs px-2 py-1 rounded hover:bg-slate-50"
          >
            Clear all
          </button>
        </footer>
      </div>
    </div>
  );
}
