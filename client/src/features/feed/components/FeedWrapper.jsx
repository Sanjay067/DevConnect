'use client'
import { useState } from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import PostCard from './PostCard';
import CreatePostCard from './CreatePostCard';

function FeedWrapper({ posts = [], isFetchingNextPage }) {
    const { user, isCheckingAuth } = useSelector((state) => state.auth);
    const [bannerDismissed, setBannerDismissed] = useState(false);
    const isGuest = !isCheckingAuth && !user?._id;

    return (
        <div className="max-w-7xl mx-auto flex gap-8 px-2 sm:px-4 justify-center">
            <div className='flex-1 min-w-0 transition-all duration-300'>
                {isGuest && !bannerDismissed && (
                    <div className="w-full max-w-2xl mx-auto mt-3 mb-2 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 text-xs text-zinc-200 min-w-0">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                            <span>
                                <strong className="text-emerald-400">Guest Mode</strong> — Read-only preview. Sign in to rate projects, comment, or create your portfolio.
                            </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 ml-auto">
                            <Link
                                href="/auth?mode=login&next=%2Ffeed"
                                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-semibold transition-colors"
                            >
                                Sign In
                            </Link>
                            <button
                                type="button"
                                onClick={() => setBannerDismissed(true)}
                                aria-label="Dismiss guest notice"
                                className="w-7 h-7 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 flex items-center justify-center cursor-pointer transition-colors"
                            >
                                <i className="fa-solid fa-xmark text-xs" />
                            </button>
                        </div>
                    </div>
                )}
                <CreatePostCard />
                {posts.map((post) => (
                    <PostCard
                        key={post._id}
                        post={post}
                    />
                ))}
                {isFetchingNextPage && (
                    <div className="text-center py-4 text-zinc-550 text-xs font-semibold">
                        <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
                        Loading more posts...
                    </div>
                )}
            </div>
        </div>
    )
}

export default FeedWrapper;