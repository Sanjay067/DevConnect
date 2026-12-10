"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";

const AuthPromptContext = createContext(null);

export function AuthPromptProvider({ children }) {
  const pathname = usePathname();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [promptAction, setPromptAction] = useState(null);

  const isLoggedIn = Boolean(isAuthenticated && user?._id);

  const requireAuth = useCallback(
    (actionLabel = "continue") => {
      if (isLoggedIn) return true;
      setPromptAction(actionLabel);
      return false;
    },
    [isLoggedIn]
  );

  const closePrompt = useCallback(() => setPromptAction(null), []);

  const nextQuery = pathname && pathname !== "/" ? `&next=${encodeURIComponent(pathname)}` : "";

  return (
    <AuthPromptContext.Provider value={{ isLoggedIn, requireAuth, closePrompt }}>
      {children}

      {promptAction && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div
            className="fixed inset-0"
            onClick={closePrompt}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-md rounded-2xl border border-zinc-800 p-6 shadow-2xl"
            style={{ background: "var(--surface)" }}
          >
            <button
              type="button"
              onClick={closePrompt}
              aria-label="Close"
              className="absolute right-4 top-4 w-8 h-8 rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-sm" />
            </button>

            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
              <i className="fa-solid fa-lock text-base" />
            </div>

            <h3 className="text-lg font-extrabold text-zinc-100 tracking-tight">
              Sign in required
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
              You&apos;re currently browsing in <span className="text-emerald-400 font-semibold">Guest Mode</span>. Sign in or create an account to {promptAction}.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
              <Link
                href={`/auth?mode=login${nextQuery}`}
                onClick={closePrompt}
                className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold border border-emerald-400/30 text-center transition-all shadow-sm"
              >
                Sign In
              </Link>
              <Link
                href="/auth?mode=signup"
                onClick={closePrompt}
                className="flex-1 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold border border-zinc-700 text-center transition-all"
              >
                Create Account
              </Link>
            </div>

            <button
              type="button"
              onClick={closePrompt}
              className="mt-3 w-full py-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
            >
              Continue browsing as Guest
            </button>
          </div>
        </div>
      )}
    </AuthPromptContext.Provider>
  );
}

export function useAuthPrompt() {
  const ctx = useContext(AuthPromptContext);
  if (!ctx) {
    return {
      isLoggedIn: false,
      requireAuth: () => false,
      closePrompt: () => {},
    };
  }
  return ctx;
}
