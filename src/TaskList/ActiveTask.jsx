import React, { useState } from 'react';

function ActiveTask(item) {
  const user = item?.Tasks;
  const [status, setStatus] = useState(
    user?.completed ? 'completed' : user?.failed ? 'failed' : 'active'
  );

  const updateTaskStatus = (nextStatus) => {
    if (!user) return;

    const targetDate = user.taskDate ?? user.taskData;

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
          t.taskTitle === user.taskTitle &&
          (t.taskDate ?? t.taskData) === targetDate &&
          t.taskDescription === user.taskDescription
      );

      if (taskIndex === -1) return emp;

      isUpdated = true;
      const existingTask = emp.tasks[taskIndex];
      const wasActive = Boolean(existingTask.active) || status === 'active';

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

      const activeCount = Math.max(
        0,
        (Number(emp.taskNumbers?.active) || 0) - (wasActive ? 1 : 0)
      );
      const completedCount =
        (Number(emp.taskNumbers?.completed) || 0) +
        (nextStatus === 'completed' ? 1 : 0);
      const failedCount =
        (Number(emp.taskNumbers?.failed) || 0) +
        (nextStatus === 'failed' ? 1 : 0);

      return {
        ...emp,
        tasks: updatedTasks,
        taskNumbers: {
          ...emp.taskNumbers,
          active: activeCount,
          completed: completedCount,
          failed: failedCount,
        },
      };
    });

    if (!isUpdated) return;

    localStorage.setItem('Employee', JSON.stringify(updatedEmployees));
    setStatus(nextStatus);
  };

  const handleMarkAsCompleted = () => updateTaskStatus('completed');
  const handleMarkAsFailed = () => updateTaskStatus('failed');

  const displayDate = user?.taskDate ?? user?.taskData;
  const isCompleted = status === 'completed';
  const isFailed = status === 'failed';

  return (
    <div
      className={`group relative flex h-72 w-[310px] flex-shrink-0 flex-col justify-between overflow-hidden rounded-2xl border bg-zinc-900/95 p-5 text-zinc-100 transition duration-200 hover:-translate-y-1 ${
        isCompleted
          ? 'border-emerald-500/35 shadow-[0_12px_30px_-12px_rgba(16,185,129,0.3)] hover:border-emerald-400/60'
          : isFailed
          ? 'border-red-500/35 shadow-[0_12px_30px_-12px_rgba(239,68,68,0.35)] hover:border-red-400/60'
          : 'border-amber-400/35 shadow-[0_12px_30px_-12px_rgba(245,158,11,0.3)] hover:border-amber-300/60'
      }`}
    >
      {/* Top Status Accent Strip */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 ${
          isCompleted
            ? 'bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500'
            : isFailed
            ? 'bg-gradient-to-r from-red-500 via-rose-500 to-red-600'
            : 'bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500'
        }`}
      />

      <div>
        {/* Category + Date */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="rounded-lg border border-amber-400/30 bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300">
            {user?.taskCategory}
          </span>
          <span className="rounded-md bg-zinc-800/90 px-2.5 py-1 text-xs font-medium text-zinc-300">
            {displayDate}
          </span>
        </div>

        {/* Title + Status Pill + Description */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <h2 className="line-clamp-1 text-lg font-bold tracking-tight text-white">
              {user?.taskTitle}
            </h2>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : isFailed
                  ? 'bg-red-500/20 text-red-300'
                  : 'bg-amber-400/20 text-amber-300'
              }`}
            >
              {isCompleted ? 'Completed' : isFailed ? 'Failed' : 'Active'}
            </span>
          </div>
          <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-zinc-400">
            {user?.taskDescription}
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
            isCompleted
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

export default ActiveTask;