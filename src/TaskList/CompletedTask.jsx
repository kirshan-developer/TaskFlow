import React, { useState } from 'react';

function CompletedTask(props) {
  const initialFailed = Boolean(props?.Tasks?.failed);
  const [status, setStatus] = useState(initialFailed ? 'failed' : 'completed');

  const updateTaskStatus = (nextStatus) => {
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

    let isUpdated = false;

    const updatedEmployees = currentEmployees.map((emp) => {
      if (isUpdated || !Array.isArray(emp?.tasks)) return emp;

      const taskIndex = emp.tasks.findIndex(
        (t) =>
          t.taskTitle === targetTask.taskTitle &&
          t.taskDate === targetTask.taskDate &&
          t.taskDescription === targetTask.taskDescription
      );

      if (taskIndex === -1) return emp;

      isUpdated = true;
      const existingTask = emp.tasks[taskIndex];
      const wasCompleted = Boolean(existingTask.completed) && status !== 'failed';
      const wasFailed = Boolean(existingTask.failed) || status === 'failed';

      const updatedTasks = emp.tasks.map((t, idx) => {
        if (idx !== taskIndex) return t;
        return {
          ...t,
          active: false,
          newTask: false,
          completed: nextStatus === 'completed',
          failed: nextStatus === 'failed',
        };
      });

      let completedCount = Number(emp.taskNumbers?.completed) || 0;
      let failedCount = Number(emp.taskNumbers?.failed) || 0;

      if (nextStatus === 'failed') {
        failedCount += 1;
        if (wasCompleted) {
          completedCount = Math.max(0, completedCount - 1);
        }
      } else if (nextStatus === 'completed') {
        completedCount += 1;
        if (wasFailed) {
          failedCount = Math.max(0, failedCount - 1);
        }
      }

      return {
        ...emp,
        tasks: updatedTasks,
        taskNumbers: {
          ...emp.taskNumbers,
          completed: completedCount,
          failed: failedCount,
        },
      };
    });

    if (!isUpdated) return;

    localStorage.setItem('Employee', JSON.stringify(updatedEmployees));
    setStatus(nextStatus);
  };

  const handleMarkAsFailed = () => updateTaskStatus('failed');
  const handleMarkAsCompleted = () => updateTaskStatus('completed');

  const isFailed = status === 'failed';

  return (
    <div
      className={`group relative flex h-72 w-[310px] flex-shrink-0 flex-col justify-between overflow-hidden rounded-2xl border bg-zinc-900/95 p-5 text-zinc-100 transition duration-200 hover:-translate-y-1 ${
        isFailed
          ? 'border-red-500/35 shadow-[0_12px_30px_-12px_rgba(239,68,68,0.35)] hover:border-red-400/60'
          : 'border-emerald-500/30 shadow-[0_12px_30px_-12px_rgba(16,185,129,0.3)] hover:border-emerald-400/60'
      }`}
    >
      {/* Top Status Accent Bar */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 ${
          isFailed
            ? 'bg-gradient-to-r from-red-500 via-rose-500 to-red-600'
            : 'bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500'
        }`}
      />

      <div>
        {/* Category + Date */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="rounded-lg border border-sky-500/30 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
            {props?.Tasks?.taskCategory}
          </span>
          <span className="rounded-md bg-zinc-800/90 px-2.5 py-1 text-xs font-medium text-zinc-300">
            {props?.Tasks?.taskDate}
          </span>
        </div>

        {/* Title + Description */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <h2 className="line-clamp-1 text-lg font-bold tracking-tight text-white">
              {props?.Tasks?.taskTitle}
            </h2>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                isFailed
                  ? 'bg-red-500/20 text-red-300'
                  : 'bg-emerald-500/20 text-emerald-300'
              }`}
            >
              {isFailed ? 'Failed' : 'Completed'}
            </span>
          </div>
          <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-zinc-400">
            {props?.Tasks?.taskDescription}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between gap-2 border-t border-zinc-800 pt-3.5">
        <button
          type="button"
          onClick={handleMarkAsFailed}
          className={`flex-1 cursor-pointer rounded-xl px-3 py-2 text-xs font-bold transition active:scale-95 ${
            isFailed
              ? 'bg-red-600 text-white shadow-sm shadow-red-600/30 hover:bg-red-500'
              : 'border border-red-500/35 bg-red-500/15 text-red-300 hover:bg-red-500/25'
          }`}
        >
          Mark as Failed
        </button>

        <button
          type="button"
          onClick={handleMarkAsCompleted}
          className={`flex-1 cursor-pointer rounded-xl px-3 py-2 text-xs font-bold transition active:scale-95 ${
            !isFailed
              ? 'bg-emerald-500 text-zinc-950 shadow-sm shadow-emerald-500/30 hover:bg-emerald-400'
              : 'border border-emerald-500/35 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
          }`}
        >
          Mark as Completed
        </button>
      </div>
    </div>
  );
}

export default CompletedTask;