"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { checkAuth } from "@/store/authSlice";
import { useLogin } from "@/features/auth/hooks/useLogin";
import { useRegister } from "@/features/auth/hooks/useRegister";

function TypingHeader({ text }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    setDisplayText("");
    let currentText = "";
    let index = 0;
    const interval = setInterval(() => {
      currentText += text.charAt(index);
      setDisplayText(currentText);
      index++;
      if (index >= text.length) {
        clearInterval(interval);
      }
    }, 70); // 70ms natural speed

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="font-mono text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
      {displayText}
      <span className="animate-pulse font-bold ml-0.5">_</span>
    </span>
  );
}

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const loginMutation = useLogin();
  const registerMutation = useRegister();

  const mode = searchParams.get("mode");
  const rawNext = searchParams.get("next") || "";
  const safeNext = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "";
  const [isLogin, setIsLogin] = useState(mode !== "signup" && mode !== "register");

  useEffect(() => {
    if (mode === "signup" || mode === "register") {
      setIsLogin(false);
    } else if (mode === "login") {
      setIsLogin(true);
    }
  }, [mode]);
  const [clientError, setClientError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
    username: "",
    name: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (clientError) setClientError("");
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      loginMutation.mutate(
        { email: form.email, password: form.password },
        {
          onSuccess: () => {
            document.cookie = "is_authenticated=true; path=/; max-age=3600; SameSite=Lax";
            window.location.href = safeNext || "/feed";
          }
        }
      );
    } else {
      if (form.password !== form.confirmPassword) {
        setClientError("Passwords do not match");
        return;
      }
      setClientError("");
      const { confirmPassword, ...signupPayload } = form;
      registerMutation.mutate(signupPayload, {
        onSuccess: () => {
          document.cookie = "is_authenticated=true; path=/; max-age=3600; SameSite=Lax";
          window.location.href = "/onboarding";
        },
      });
    }
  };

  const switchMode = () => {
    setIsLogin((prev) => !prev);
    setClientError("");
    loginMutation.reset();
    registerMutation.reset();
    setForm({ email: "", password: "", username: "", name: "", confirmPassword: "" });
  };

  const isLoading = loginMutation.isPending || registerMutation.isPending;
  const error = loginMutation.error || registerMutation.error;
  const errorMessage = clientError || error?.response?.data?.message || error?.message;

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center px-4 py-8"
      style={{ background: "var(--bg)" }}
    >
      {/* Outer card — lifts off the page */}
      <div
        className="flex w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-800"
        style={{
          background: "var(--surface)",
          boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 32px 64px -12px rgba(0,0,0,0.7)",
        }}
      >
        {/* ── LEFT: Form Panel ──────────────────────────────── */}
        <div className="flex w-full flex-col justify-center px-10 py-12 md:w-[55%] md:px-14">

          {/* Logo */}
          <div className="mb-10 flex items-center gap-2">
            <i className="fa-regular fa-compass text-xl text-emerald-500"></i>
            <span className="text-base font-bold tracking-tight text-zinc-100">dev.connect</span>
          </div>

          {/* Title block */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight min-h-[32px]">
              <TypingHeader text={isLogin ? "Welcome back" : "Create your account"} />
            </h1>
            <p className="mt-1.5 text-sm text-zinc-500">
              {isLogin
                ? "Sign in to continue to dev.connect"
                : "Join thousands of developers building together"}
            </p>
          </div>

          {/* Success Banner */}
          {searchParams.get("reset") === "success" && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-400">
              <i className="fa-solid fa-circle-check shrink-0"></i>
              Password updated successfully! You can now sign in with your new password.
            </div>
          )}

          {/* Error */}
          {errorMessage && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-400">
              <i className="fa-solid fa-circle-exclamation shrink-0"></i>
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Signup-only row */}
            {!isLogin && (
              <div className="flex flex-col gap-4 sm:flex-row">
                <InputField
                  icon="fa-solid fa-at"
                  name="username"
                  placeholder="Username"
                  value={form.username}
                  onChange={handleChange}
                  required
                />
                <InputField
                  icon="fa-solid fa-user"
                  name="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <InputField
              icon="fa-solid fa-envelope"
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <InputField
              icon="fa-solid fa-lock"
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            {isLogin && (
              <div className="flex justify-end -mt-2">
                <Link
                  href="/auth/forgot-password"
                  className="text-xs text-zinc-400 hover:text-emerald-400 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
            )}

            {!isLogin && (
              <InputField
                icon="fa-solid fa-lock"
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-white border border-emerald-400/30 transition-all hover:bg-emerald-600 shadow-sm hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]"
            >
              {isLoading ? (
                <>
                  <i className="fa-solid fa-circle-notch fa-spin text-xs"></i>
                  {isLogin ? "Signing in..." : "Creating account..."}
                </>
              ) : (
                <>
                  <i className={`text-xs ${isLogin ? "fa-solid fa-arrow-right-to-bracket" : "fa-solid fa-user-plus"}`}></i>
                  {isLogin ? "Sign in" : "Create account"}
                </>
              )}
            </button>
          </form>

          {/* Toggle */}
          <p className="mt-6 text-center text-xs text-zinc-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={switchMode}
              className="font-semibold text-emerald-400 transition-colors hover:text-emerald-300 cursor-pointer"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>

          {/* Skip login / Guest access */}
          <div className="mt-5 pt-5 border-t border-zinc-800/80 text-center">
            <Link
              href="/feed"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 hover:border-zinc-700 text-xs font-semibold text-zinc-300 hover:text-white transition-all"
            >
              <i className="fa-regular fa-eye text-emerald-400 text-xs"></i>
              <span>Skip for now — Explore as Guest</span>
            </Link>
          </div>
        </div>


        <div
          className="hidden md:flex md:w-[45%] flex-col items-center justify-center border-l border-zinc-800 px-12 py-14 text-center"
          style={{
            background: "radial-gradient(ellipse at 50% 40%, rgba(16,185,129,0.13) 0%, #0c0c0f 65%)",
          }}
        >
          {/* Glowing icon */}
          <div className="relative mb-8 flex items-center justify-center">
            <div
              className="absolute h-24 w-24 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(16,185,129,0.25) 0%, transparent 70%)",
                filter: "blur(12px)",
              }}
            />
            <i className="fa-regular fa-compass relative text-5xl text-emerald-400"></i>
          </div>

          {/* Brand name */}
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-zinc-50">dev.connect</h2>
          <p className="mb-10 text-sm text-zinc-400 leading-relaxed">
            Where developers build<br />together
          </p>

          {/* Feature list */}
          <div className="flex flex-col gap-4 text-left w-full max-w-[220px]">
            {[
              { icon: "fa-solid fa-users", text: "Connect with developers" },
              { icon: "fa-solid fa-code-branch", text: "Share projects & get feedback" },
              { icon: "fa-solid fa-rocket", text: "Find collaborators fast" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10">
                  <i className={`${item.icon} text-xs text-emerald-400`}></i>
                </div>
                <span className="text-xs font-medium text-zinc-400">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Reusable Input Component ─────────────────────────────── */
function InputField({ icon, type = "text", name, placeholder, value, onChange, required }) {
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
        className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
      />
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-screen w-full items-center justify-center"
          style={{ background: "var(--bg)" }}
        >
          <i className="fa-solid fa-circle-notch fa-spin text-2xl text-emerald-500"></i>
        </div>
      }
    >
      <AuthForm />
    </Suspense>
  );
}
