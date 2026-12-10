"use client";

import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { useCreatePost } from "@/features/feed/hooks/useFeed";
import PostEditor from "@/features/feed/components/PostEditor";
import AuthRequiredCard from "@/shared/components/AuthRequiredCard";
import Loader from "@/shared/components/Loader";

function CreatePostPage() {
  const router = useRouter();
  const { user, isCheckingAuth } = useSelector((state) => state.auth);
  const { mutate: createPostMutation, isPending } = useCreatePost();

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg)" }}>
        <Loader />
      </div>
    );
  }

  if (!user?._id) {
    return (
      <AuthRequiredCard
        icon="fa-solid fa-code"
        title="Publish a Project Showcase"
        description="Sign in or create an account to document your architecture in Markdown, tag your tech stack, and gather peer ratings."
        nextPath="/posts/create"
      />
    );
  }

  return (
    <PostEditor
      mode="create"
      isPending={isPending}
      onSubmit={(formData, callbacks) => {
        createPostMutation(formData, {
          onSuccess: () => router.push("/feed"),
          ...callbacks,
        });
      }}
    />
  );
}

export default CreatePostPage;
