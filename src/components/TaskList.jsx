import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, toggleComplete, deleteTask }) {
  const formatTime = (ts) => new Date(ts).toLocaleString();

  if (tasks.length === 0) {
    return (
      <div className="p-6 text-center text-slate-500">
        No tasks yet — add your first task.
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
          formatTime={formatTime}
        />
      ))}
    </ul>
  );
}
