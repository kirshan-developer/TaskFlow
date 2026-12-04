import React from 'react';

function Task(tasks) {
  const task = tasks?.Data?.taskNumbers;

  const stats = [
    {
      label: 'New Task',
      value: task?.newTask ?? 0,
      accent: 'text-sky-400',
      badge: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
      glow: 'hover:border-sky-400/60 shadow-[0_12px_30px_-14px_rgba(14,165,233,0.35)]',
      bar: 'from-sky-400 to-blue-500',
    },
    {
      label: 'Failed',
      value: task?.failed ?? 0,
      accent: 'text-red-400',
      badge: 'border-red-500/30 bg-red-500/10 text-red-300',
      glow: 'hover:border-red-400/60 shadow-[0_12px_30px_-14px_rgba(239,68,68,0.35)]',
      bar: 'from-red-500 to-rose-600',
    },
    {
      label: 'Accepted',
      value: task?.active ?? 0,
      accent: 'text-amber-400',
      badge: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
      glow: 'hover:border-amber-300/60 shadow-[0_12px_30px_-14px_rgba(245,158,11,0.35)]',
      bar: 'from-amber-400 to-yellow-500',
    },
    {
      label: 'Completed',
      value: task?.completed ?? 0,
      accent: 'text-emerald-400',
      badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
      glow: 'hover:border-emerald-400/60 shadow-[0_12px_30px_-14px_rgba(16,185,129,0.35)]',
      bar: 'from-emerald-400 to-teal-500',
    },
  ];

  return (
    <div className="mt-6 w-full">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className={`group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/95 p-5 text-zinc-100 transition duration-200 hover:-translate-y-1 ${item.glow}`}
          >
            {/* Top Accent Line */}
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.bar}`}
            />

            <div className="flex items-center justify-between pt-1">
              <span
                className={`rounded-lg border px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase ${item.badge}`}
              >
                {item.label}
              </span>
              <span className="h-2 w-2 rounded-full bg-current opacity-70" />
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <h2 className={`text-4xl font-extrabold tracking-tight ${item.accent}`}>
                {item.value}
              </h2>
              <span className="text-xs font-medium text-zinc-400">
                Tasks
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Task;