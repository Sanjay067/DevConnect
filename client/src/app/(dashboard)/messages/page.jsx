"use client";

import { Suspense } from "react";
import { useSelector } from "react-redux";
import MessagesLayout from "@/features/messages/components/MessagesLayout";
import AuthRequiredCard from "@/shared/components/AuthRequiredCard";
import Loader from "@/shared/components/Loader";

export default function MessagesPage() {
  const { user, isCheckingAuth } = useSelector((state) => state.auth);

  if (isCheckingAuth) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!user?._id) {
    return (
      <AuthRequiredCard
        icon="fa-regular fa-comment-dots"
        title="Direct Messaging"
        description="Sign in to start 1-on-1 conversations with developers and collaborate on projects."
        nextPath="/messages"
      />
    );
  }

  return (
    <Suspense fallback={null}>
      <MessagesLayout />
    </Suspense>
  );
}
