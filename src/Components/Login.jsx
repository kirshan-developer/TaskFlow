import React, { useState } from 'react';

const DEMO_ACCOUNTS = [
  { label: 'Admin', email: 'admin@gmail.com', password: '123456' },
  { label: 'Ramesh', email: 'employee1@gmail.com', password: '123456' },
  { label: 'Kishan', email: 'employee2@gmail.com', password: '123456' },
  { label: 'Dilip', email: 'employee3@gmail.com', password: '123456' },
  { label: 'Mahesh', email: 'employee4@gmail.com', password: '123456' },
  { label: 'Arjun', email: 'employee5@gmail.com', password: '123456' },
];

const YOUTUBE_VIDEO_ID = 'fzayFqz2u3I';

function Login({ HandlLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const FormLogin = (e) => {
    e.preventDefault();
    HandlLogin(email, password);
    setPassword('');
    setEmail('');
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-zinc-950 px-4 py-8 text-zinc-100">
      {/* Subtle Cyber Grid & Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, #10b98122 1px, transparent 1px), linear-gradient(to bottom, #10b98122 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />

      {/* Main Login Card */}
      <form
        onSubmit={FormLogin}
        className="relative z-10 w-full max-w-md rounded-2xl border border-emerald-500/30 bg-zinc-900/85 p-7 shadow-[0_0_50px_-12px_rgba(16,185,129,0.35)] backdrop-blur-xl"
      >
        <div className="mb-6 flex items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              LocalStorage Auth
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">
              Welcome Back
            </h1>
            <p className="mt-1 text-xs text-zinc-400">
              Sign in with Admin or Employee credentials
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowVideoModal(true)}
            className="shrink-0 cursor-pointer rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-300 shadow-sm transition hover:bg-emerald-500/25 active:scale-95"
          >
            ▶ Watch Demo
          </button>
        </div>

        {/* Email Field */}
        <div className="mb-4">
          <label className="mb-1.5 block text-xs font-semibold tracking-wide text-zinc-300 uppercase">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Exp email@gmail.com"
            className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950/80 px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/25"
          />
        </div>

        {/* Password Field */}
        <div className="mb-6">
          <label className="mb-1.5 block text-xs font-semibold tracking-wide text-zinc-300 uppercase">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950/80 px-4 py-3.5 pr-16 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/25"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/10"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full cursor-pointer rounded-xl bg-emerald-500 py-3.5 text-sm font-bold tracking-wide text-zinc-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 active:scale-95"
        >
          Login
        </button>

        {/* One-Click Demo Fill */}
        <div className="mt-6 border-t border-zinc-800 pt-4">
          <p className="mb-2.5 text-[11px] font-medium text-zinc-400">
            Quick Demo Fill:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => {
                  setEmail(acc.email);
                  setPassword(acc.password);
                }}
                className="cursor-pointer rounded-lg border border-zinc-800 bg-zinc-950/90 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-emerald-500/50 hover:text-emerald-300"
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>
      </form>

      {/* Pre-Login YouTube Demo Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl rounded-2xl border border-emerald-500/35 bg-zinc-900 p-5 text-zinc-100 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
                <span className="text-xs font-bold tracking-wider text-emerald-400 uppercase">
                  App Walkthrough Demo (Urdu)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="cursor-pointer rounded-lg bg-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-300 hover:bg-zinc-700"
              >
                Close ✕
              </button>
            </div>

            {/* Responsive 16:9 YouTube Player */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-zinc-800 bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                title="Employee Task Management System Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Bottom Actions */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-zinc-400 underline hover:text-emerald-300"
              >
                Open on YouTube ↗
              </a>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEmail('admin@gmail.com');
                    setPassword('123456');
                    setShowVideoModal(false);
                  }}
                  className="cursor-pointer rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
                >
                  Fill Admin & Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('employee1@gmail.com');
                    setPassword('123456');
                    setShowVideoModal(false);
                  }}
                  className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-bold text-zinc-200 hover:bg-zinc-700"
                >
                  Fill Employee & Login
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;