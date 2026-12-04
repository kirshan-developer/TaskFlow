import React, { useState } from 'react';

function FailedTask(props) {
  const [deleted, setDeleted] = useState(false);

  const handleDeleteTask = () => {
    const targetTask = props?.Tasks;
    if (!targetTask) return;

    let currentEmployees = [];
    try {
      const rawData = localStorage.getItem('Employee');
      const parsed = rawData ? JSON.parse(rawData) : [];
      currentEmployees = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.warn('Invalid Employee data in localStorage:', error);
      return;
    }

    let isTaskRemoved = false;

    const updatedEmployees = currentEmployees.map((emp) => {
      if (isTaskRemoved || !Array.isArray(emp?.tasks)) return emp;

      const taskIndex = emp.tasks.findIndex(
        (t) =>
          t.taskTitle === targetTask.taskTitle &&
          t.taskDate === targetTask.taskDate &&
          t.taskDescription === targetTask.taskDescription
      );

      if (taskIndex === -1) return emp;

      isTaskRemoved = true;
      const filteredTasks = emp.tasks.filter((_, idx) => idx !== taskIndex);
      const currentFailed = Number(emp.taskNumbers?.failed) || 0;

      return {
        ...emp,
        tasks: filteredTasks,
        taskNumbers: {
          ...emp.taskNumbers,
          failed: Math.max(0, currentFailed - 1),
        },
      };
    });

    if (!isTaskRemoved) return;

    localStorage.setItem('Employee', JSON.stringify(updatedEmployees));
    setDeleted(true);
  };

  if (deleted) return null;

  return (
    <div className="group relative flex h-72 w-[300px] flex-shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-red-500/30 bg-zinc-900/95 p-5 text-zinc-100 shadow-[0_12px_30px_-12px_rgba(239,68,68,0.35)] transition duration-200 hover:-translate-y-1 hover:border-red-400/60">
      {/* Top Red Accent Strip */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-rose-500 to-red-600" />

      <div>
        {/* Category Pill + Date */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="rounded-lg border border-red-500/30 bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-300">
            {props.Tasks.taskCategory}
          </span>
          <span className="rounded-md bg-zinc-800/90 px-2.5 py-1 text-xs font-medium text-zinc-300">
            {props.Tasks.taskDate}
          </span>
        </div>

        {/* Title & Description */}
        <div className="mt-4">
          <h2 className="line-clamp-1 text-lg font-bold tracking-tight text-white">
            {props.Tasks.taskTitle}
          </h2>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">
            {props.Tasks.taskDescription}
          </p>
        </div>
      </div>

      {/* Footer Status & Delete Action */}
      <div className="flex items-center justify-between border-t border-zinc-800 pt-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          Failed
        </span>

        <button
          type="button"
          onClick={handleDeleteTask}
          className="cursor-pointer rounded-xl bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm shadow-red-600/30 transition hover:bg-red-500 active:scale-95"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default FailedTask;