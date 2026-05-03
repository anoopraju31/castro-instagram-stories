'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/hook/redux';

import { setGroups } from '@/lib/store/features/story/storySlice';
import storiesData from '@/lib/data/stories.json';
import type { StoryGroup } from '@/types';
import StoryList from '@/components/Story/StoryList';
import StoryViewer from '@/components/Story/StoryViewer';

export default function Home() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Simulate API fetch
    dispatch(setGroups(storiesData as StoryGroup[]));
  }, [dispatch]);

  return (
    <main className="min-h-screen bg-gray-50 flex justify-center w-full">
      {/* Mobile constraint container for desktop viewing */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative overflow-hidden">
        <header className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <h1 className="text-xl font-bold font-serif italic tracking-tighter">InstaStories</h1>
        </header>
        
        <StoryList />
        
        <div className="p-4 flex flex-col gap-4">
          <div className="h-64 bg-gray-100 rounded-xl animate-pulse"></div>
          <div className="h-64 bg-gray-100 rounded-xl animate-pulse"></div>
          <div className="h-64 bg-gray-100 rounded-xl animate-pulse"></div>
        </div>

        <StoryViewer />
      </div>
    </main>
  );
}
