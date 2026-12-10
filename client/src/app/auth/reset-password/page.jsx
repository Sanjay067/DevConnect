"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useResetPassword } from "@/features/auth/hooks/useResetPassword";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [clientError, setClientError] = useState("");

  const resetPasswordMutation = useResetPassword();

  // Password requirements calculation
  const hasMinLength = password.length >= 12;
  const hasMixedChars = /[0-9!@#$%^&*(),.?":{}|<>]/.test(password);
  const passwordsMatch = password && confirmPassword && password === confirmPassword;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!token) {
      setClientError("Reset token is missing. Please request a new reset link.");
      return;
    }

    if (password.length < 12) {
      setClientError("Password must be at least 12 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setClientError("Passwords do not match.");
      return;
    }

    setClientError("");

    resetPasswordMutation.mutate(
      { token, password },
      {
        onSuccess: () => {
          router.push("/auth?reset=success");
        },
      }
    );
  };

  const errorMessage = clientError || resetPasswordMutation.error?.response?.data?.message;

  if (!token) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-5 text-sm">
          <div className="flex items-start gap-3">
            <i className="fa-solid fa-triangle-exclamation mt-0.5 text-base text-amber-400"></i>
            <div>
              <h3 className="font-semibold text-amber-300">Invalid Reset Link</h3>
              <p className="mt-1 text-xs text-zinc-300 leading-relaxed">
                This link does not contain a valid security token. Please request a new password recovery link.
              </p>
            </div>
          </div>
        </div>

        <Link
          href="/auth/forgot-password"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
        >
          <i className="fa-solid fa-arrow-left text-xs"></i>
          Request new reset link
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100 font-mono">
          <span className="text-[#00ff66]">&gt;</span> Set new password
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          Create a strong password (minimum 12 characters) for your dev.connect account.
        </p>
      </div>

      {/* Error Banner */}
      {errorMessage && (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-400">
          <i className="fa-solid fa-circle-exclamation shrink-0"></i>
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* New Password */}
        <div
          className="flex items-center gap-3 rounded-xl border border-zinc-800 px-4 py-3 transition-all duration-200 focus-within:border-emerald-500/60 focus-within:ring-1 focus-within:ring-emerald-500/20"
          style={{ background: "#0c0c0e" }}
        >
          <i className="fa-solid fa-lock w-4 shrink-0 text-center text-xs text-zinc-500"></i>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="New password (min 12 chars)"
            value={password}
            onChange={(e) => {
              if (clientError) setClientError("");
              setPassword(e.target.value);
            }}
            required
            className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </button>
        </div>

        {/* Confirm Password */}
        <div
          className="flex items-center gap-3 rounded-xl border border-zinc-800 px-4 py-3 transition-all duration-200 focus-within:border-emerald-500/60 focus-within:ring-1 focus-within:ring-emerald-500/20"
          style={{ background: "#0c0c0e" }}
        >
          <i className="fa-solid fa-shield-halved w-4 shrink-0 text-center text-xs text-zinc-500"></i>
          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => {
              if (clientError) setClientError("");
              setConfirmPassword(e.target.value);
            }}
            required
            className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
          />
        </div>

        {/* Password Strength Checklist */}
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3 space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <i
              className={`text-[10px] ${
                hasMinLength ? "fa-solid fa-check text-emerald-400" : "fa-solid fa-circle text-zinc-600"
              }`}
            ></i>
            <span className={hasMinLength ? "text-zinc-200 font-medium" : "text-zinc-500"}>
              At least 12 characters long
            </span>
          </div>
          <div className="flex items-center gap-2">
            <i
              className={`text-[10px] ${
                hasMixedChars ? "fa-solid fa-check text-emerald-400" : "fa-solid fa-circle text-zinc-600"
              }`}
            ></i>
            <span className={hasMixedChars ? "text-zinc-200 font-medium" : "text-zinc-500"}>
              Contains numbers or symbols
            </span>
          </div>
          {confirmPassword && (
            <div className="flex items-center gap-2">
              <i
                className={`text-[10px] ${
                  passwordsMatch ? "fa-solid fa-check text-emerald-400" : "fa-solid fa-xmark text-red-400"
                }`}
              ></i>
              <span className={passwordsMatch ? "text-zinc-200 font-medium" : "text-red-400"}>
                {passwordsMatch ? "Passwords match" : "Passwords do not match"}
              </span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={resetPasswordMutation.isPending || !hasMinLength}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {resetPasswordMutation.isPending ? (
            <>
              <i className="fa-solid fa-circle-notch fa-spin text-xs"></i>
              Updating password...
            </>
          ) : (
            <>
              <i className="fa-solid fa-key text-xs"></i>
              Update password
            </>
          )}
        </button>

        <div className="mt-2 text-center">
          <Link
            href="/auth"
            className="inline-flex items-center gap-2 text-xs text-zinc-400 transition-colors hover:text-emerald-400"
          >
            <i className="fa-solid fa-arrow-left text-[10px]"></i>
            Back to sign in
          </Link>
        </div>
      </form>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div
      className="flex min-h-screen w-full items-center justify-center px-4 py-8"
      style={{ background: "var(--bg)" }}
    >
      {/* Outer Card */}
      <div
        className="flex w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-800"
        style={{
          background: "var(--surface)",
          boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 32px 64px -12px rgba(0,0,0,0.7)",
        }}
      >
        {/* Left Form Panel */}
        <div className="flex w-full flex-col justify-center px-10 py-12 md:w-[55%] md:px-14">
          {/* Logo */}
          <div className="mb-10 flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <i className="fa-regular fa-compass text-xl text-emerald-500"></i>
              <span className="text-base font-bold tracking-tight text-zinc-100">dev.connect</span>
            </Link>
          </div>

          <Suspense fallback={<div className="text-zinc-500 text-sm">Loading security token...</div>}>
            <ResetPasswordForm />
          </Suspense>
        </div>

        {/* Right Info Panel */}
        <div
          className="hidden md:flex md:w-[45%] flex-col items-center justify-center border-l border-zinc-800 px-12 py-14 text-center"
          style={{
            background: "radial-gradient(ellipse at 50% 40%, rgba(16,185,129,0.13) 0%, #0c0c0f 65%)",
          }}
        >
          {/* Glowing Lock Icon */}
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_24px_rgba(16,185,129,0.2)]">
            <i className="fa-solid fa-lock text-2xl text-emerald-400"></i>
          </div>

          <h2 className="mb-2 text-xl font-bold tracking-tight text-zinc-50">Choose a Strong Key</h2>
          <p className="mb-8 text-xs text-zinc-400 leading-relaxed max-w-[240px]">
            Once updated, all previous login sessions will be invalidated for your safety.
          </p>

          <div className="flex flex-col gap-3.5 text-left w-full max-w-[240px]">
            {[
              { icon: "fa-solid fa-lock", text: "Encrypted with bcrypt (10 rounds)" },
              { icon: "fa-solid fa-ban", text: "Revokes old refresh sessions" },
              { icon: "fa-solid fa-bolt", text: "Instant login availability" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10">
                  <i className={`${item.icon} text-[11px] text-emerald-400`}></i>
                </div>
                <span className="text-xs font-medium text-zinc-300">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
