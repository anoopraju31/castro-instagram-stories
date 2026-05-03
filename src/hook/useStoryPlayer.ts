'use client'

import { useAppDispatch, useAppSelector } from '@/hook/redux';

import { useAutoAdvance } from './useAutoAdvance';
import { closeViewer, nextStory, prevStory, setPaused } from '@/lib/store/features/story/storySlice';

export function useStoryPlayer() {
  const dispatch = useAppDispatch();
  const { 
    groups, 
    activeGroupId, 
    activeStoryIndex, 
    isPaused, 
    isOpen 
  } = useAppSelector((state) => state.stories);

  // Auto advance handles the 5s timer
  useAutoAdvance(5000);

  const handleNext = () => dispatch(nextStory());
  const handlePrev = () => dispatch(prevStory());
  const handleClose = () => dispatch(closeViewer());
  
  const pause = () => dispatch(setPaused(true));
  const resume = () => dispatch(setPaused(false));

  const activeGroup = groups.find(g => g.id === activeGroupId);
  const activeStory = activeGroup?.stories[activeStoryIndex];

  return {
    isOpen,
    activeGroup,
    activeStory,
    activeStoryIndex,
    isPaused,
    handleNext,
    handlePrev,
    handleClose,
    pause,
    resume
  };
}
