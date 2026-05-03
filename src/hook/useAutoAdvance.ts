'use client'

import { useEffect, useRef } from 'react';

import { useAppDispatch, useAppSelector } from '@/hook/redux';
import { nextStory } from '@/lib/store/features/story/storySlice';

export function useAutoAdvance(duration: number = 5000) {
  const dispatch = useAppDispatch();
  const { isPaused, activeStoryIndex, activeGroupId } = useAppSelector((state) => state.stories);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Clear existing timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (!isPaused && activeGroupId) {
      timerRef.current = setTimeout(() => {
        dispatch(nextStory());
      }, duration);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isPaused, activeStoryIndex, activeGroupId, duration, dispatch]);

  return null;
}
