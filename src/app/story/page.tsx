"use client";

import React, { useState, useEffect } from "react";
import { StoryViewer } from "@/components/StoryViewer";
import { useRouter, useSearchParams } from "next/navigation";

export default function StoryPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const storyId = searchParams.get('id') || 'arcadescript-demo';

  const [storyJson, setStoryJson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadStory = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/stories/${storyId}.json`);

        if (!response.ok) {
          throw new Error(`Failed to load story: ${response.statusText}`);
        }

        const data = await response.json();
        setStoryJson(data);
        setError(null);
      } catch (err) {
        console.error('Error loading story:', err);
        setError(err instanceof Error ? err.message : 'Failed to load story');
      } finally {
        setLoading(false);
      }
    };

    loadStory();
  }, [storyId]);

  const handleClose = () => {
    router.push('/dashboard');
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-brand-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-blue mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading story...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-brand-dark flex items-center justify-center">
        <div className="text-center p-8 bg-red-500/10 border border-red-500/30 rounded-xl max-w-md">
          <h2 className="text-2xl font-bold text-red-400 mb-4">Error Loading Story</h2>
          <p className="text-white/80 mb-6">{error}</p>
          <button
            onClick={handleClose}
            className="px-6 py-3 bg-brand-blue hover:bg-brand-blue/80 rounded-lg text-white transition-all"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!storyJson) {
    return null;
  }

  return <StoryViewer storyJson={storyJson} onClose={handleClose} />;
}
