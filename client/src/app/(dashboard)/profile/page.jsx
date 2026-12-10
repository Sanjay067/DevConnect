"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import AuthRequiredCard from "@/shared/components/AuthRequiredCard";

export default function MyProfilePage() {
    const currentUser = useSelector((state) => state.auth.user);
    const isCheckingAuth = useSelector((state) => state.auth.isCheckingAuth);
    const router = useRouter();

    useEffect(() => {
        if (isCheckingAuth) return;
        if (currentUser?._id) {
            router.replace(`/profile/${currentUser._id}`);
        }
    }, [currentUser, isCheckingAuth, router]);

    if (!isCheckingAuth && !currentUser?._id) {
        return (
            <AuthRequiredCard
                icon="fa-solid fa-id-card"
                title="Create your developer profile"
                description="Sign in or create an account to set up your living engineering portfolio, showcase pinned projects, and link your tech stack."
                nextPath="/profile"
            />
        );
    }

    // Show a full-screen loading state while auth resolves or redirects
    return (
        <div
            className="flex min-h-screen items-center justify-center"
            style={{ background: "var(--bg)" }}
        >
            <div className="flex flex-col items-center gap-4">
                <i className="fa-solid fa-circle-notch fa-spin text-3xl text-emerald-500" />
                <p className="text-sm text-zinc-500">Loading profile…</p>
            </div>
        </div>
    );
}
