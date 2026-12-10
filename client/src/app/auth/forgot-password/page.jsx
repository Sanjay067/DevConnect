"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useForgotPassword } from "@/features/auth/hooks/useForgotPassword";

function InputField({ icon, type = "text", name, placeholder, value, onChange, required, disabled }) {
  return (
    <div
      className="flex items-center gap-3 rounded-xl border border-zinc-800 px-4 py-3 transition-all duration-200 focus-within:border-emerald-500/60 focus-within:ring-1 focus-within:ring-emerald-500/20"
      style={{ background: "#0c0c0e" }}
    >
      <i className={`${icon} w-4 shrink-0 text-center text-xs text-zinc-500`}></i>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none disabled:opacity-50"
      />
    </div>
  );
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [clientError, setClientError] = useState("");

  const forgotPasswordMutation = useForgotPassword();

  // Cooldown countdown
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setClientError("Please enter your email address");
      return;
    }
    setClientError("");

    forgotPasswordMutation.mutate(
      { email: email.trim().toLowerCase() },
      {
        onSuccess: () => {
          setIsSubmitted(true);
          setCooldown(60); // 60s cooldown for resend
        },
      }
    );
  };

  const errorMessage = clientError || forgotPasswordMutation.error?.response?.data?.message;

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

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-100 font-mono">
              <span className="text-[#00ff66]">&gt;</span> Reset password
            </h1>
            <p className="mt-1.5 text-sm text-zinc-400">
              Enter the email address associated with your account and we’ll send you a recovery link.
            </p>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-400">
              <i className="fa-solid fa-circle-exclamation shrink-0"></i>
              {errorMessage}
            </div>
          )}

          {/* Success State */}
          {isSubmitted ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-sm">
                <div className="flex items-start gap-3">
                  <i className="fa-solid fa-envelope-circle-check mt-0.5 text-base text-emerald-400"></i>
                  <div>
                    <h3 className="font-semibold text-emerald-300">Check your inbox</h3>
                    <p className="mt-1 text-xs text-zinc-300 leading-relaxed">
                      If an account exists for <span className="font-mono text-emerald-400">{email}</span>, you will receive a password reset link shortly.
                    </p>
                    <p className="mt-2 text-[11px] text-zinc-400">
                      Link expires in <span className="text-zinc-200 font-medium">15 minutes</span>. In local development, check your server console log.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  disabled={cooldown > 0 || forgotPasswordMutation.isPending}
                  onClick={handleSubmit}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/80 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {cooldown > 0 ? (
                    <>
                      <i className="fa-regular fa-clock text-xs"></i>
                      Resend link in {cooldown}s
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-rotate-right text-xs"></i>
                      Resend reset link
                    </>
                  )}
                </button>

                <Link
                  href="/auth"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 py-3 text-xs font-semibold text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
                >
                  <i className="fa-solid fa-arrow-left text-xs"></i>
                  Back to sign in
                </Link>
              </div>
            </div>
          ) : (
            /* Request Form */
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <InputField
                icon="fa-solid fa-envelope"
                type="email"
                name="email"
                placeholder="developer@example.com"
                value={email}
                onChange={(e) => {
                  if (clientError) setClientError("");
                  setEmail(e.target.value);
                }}
                required
              />

              <button
                type="submit"
                disabled={forgotPasswordMutation.isPending}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {forgotPasswordMutation.isPending ? (
                  <>
                    <i className="fa-solid fa-circle-notch fa-spin text-xs"></i>
                    Sending reset link...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-paper-plane text-xs"></i>
                    Send reset link
                  </>
                )}
              </button>

              <div className="mt-4 text-center">
                <Link
                  href="/auth"
                  className="inline-flex items-center gap-2 text-xs text-zinc-400 transition-colors hover:text-emerald-400"
                >
                  <i className="fa-solid fa-arrow-left text-[10px]"></i>
                  Back to sign in
                </Link>
              </div>
            </form>
          )}
        </div>

        {/* Right Info Panel */}
        <div
          className="hidden md:flex md:w-[45%] flex-col items-center justify-center border-l border-zinc-800 px-12 py-14 text-center"
          style={{
            background: "radial-gradient(ellipse at 50% 40%, rgba(16,185,129,0.13) 0%, #0c0c0f 65%)",
          }}
        >
          {/* Glowing Shield Icon */}
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_24px_rgba(16,185,129,0.2)]">
            <i className="fa-solid fa-shield-halved text-2xl text-emerald-400"></i>
          </div>

          <h2 className="mb-2 text-xl font-bold tracking-tight text-zinc-50">Account Security</h2>
          <p className="mb-8 text-xs text-zinc-400 leading-relaxed max-w-[240px]">
            Enterprise-grade token protection designed for developers.
          </p>

          <div className="flex flex-col gap-3.5 text-left w-full max-w-[240px]">
            {[
              { icon: "fa-solid fa-key", text: "256-bit cryptographic token" },
              { icon: "fa-solid fa-hourglass-half", text: "15-minute strict time window" },
              { icon: "fa-solid fa-arrow-rotate-left", text: "Revokes compromised sessions" },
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
