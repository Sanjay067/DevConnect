"use client";

import React from "react";
import Link from "next/link";

export default function AuthRequiredCard({
  icon = "fa-solid fa-user-lock",
  title = "Sign in to continue",
  description = "Create an account or sign in to access this feature.",
  nextPath = "",
}) {
  const nextQuery = nextPath ? `&next=${encodeURIComponent(nextPath)}` : "";

  return (
    <div
      className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12"
      style={{ background: "var(--bg)" }}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-zinc-800 p-8 text-center shadow-2xl"
        style={{ background: "var(--surface)" }}
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5">
          <i className={`${icon} text-xl`} aria-hidden="true" />
        </div>

        <span className="inline-block px-2.5 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-3">
          Guest Mode • Read-Only
        </span>

        <h1 className="text-xl font-extrabold text-zinc-100 tracking-tight">
          {title}
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
          {description}
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <Link
            href={`/auth?mode=login${nextQuery}`}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold border border-emerald-400/30 transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-arrow-right-to-bracket text-xs" />
            <span>Sign In</span>
          </Link>
          <Link
            href="/auth?mode=signup"
            className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold border border-zinc-700 transition-all flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-user-plus text-xs" />
            <span>Create Account</span>
          </Link>
        </div>

        <div className="mt-5 pt-4 border-t border-zinc-800/80">
          <Link
            href="/feed"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition-colors"
          >
            <i className="fa-solid fa-arrow-left text-[10px]" />
            <span>Back to Project Feed</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
