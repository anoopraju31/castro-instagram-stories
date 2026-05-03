'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import type { ImageStory } from '@/types';
import { useAppDispatch } from '@/hook/redux';
import { useStoryPlayer } from '@/hook/useStoryPlayer';
import { setPaused } from '@/lib/store/features/story/storySlice';
import StoryProgressBar from '@/components/Story/StoryProgressBar';

export default function StoryViewer() {
  const dispatch = useAppDispatch();
  const { 
    isOpen, 
    activeGroup, 
    activeStory, 
    activeStoryIndex, 
    isPaused,
    handleNext,
    handlePrev,
    handleClose,
  } = useStoryPlayer();

  const pressTimer = useRef<NodeJS.Timeout | null>(null);

  // Prefetch next image
  useEffect(() => {
    if (activeGroup && activeStoryIndex < activeGroup.stories.length - 1) {
      const nextStory = activeGroup.stories[activeStoryIndex + 1] as ImageStory;
      if (nextStory.type === 'image') {
        const img = new Image();
        img.src = nextStory.url;
      }
    }
  }, [activeGroup, activeStoryIndex]);

  // Keyboard accessibility
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
          handleNext();
          break;
        case 'ArrowLeft':
          handlePrev();
          break;
        case 'Escape':
          handleClose();
          break;
        case ' ':
          // Prevent default scrolling behavior for spacebar
          e.preventDefault();
          dispatch(setPaused(!isPaused));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isPaused, handleNext, handlePrev, handleClose, dispatch]);

  if (!isOpen || !activeGroup || !activeStory) return null;

  const handlePointerDown = () => {
    pressTimer.current = setTimeout(() => {
      dispatch(setPaused(true));
    }, 200); // Wait 200ms before considering it a long press
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
    }
    
    // If it was paused (long press), just unpause and don't navigate
    if (isPaused) {
      dispatch(setPaused(false));
      return;
    }

    // Handle Tap Navigation
    const screenWidth = window.innerWidth;
    const tapX = e.clientX;

    if (tapX < screenWidth * 0.3) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 bg-black touch-none overflow-hidden"
      >
        <div 
          className="absolute inset-0 select-none"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <img
            key={activeStory.id}
            src={(activeStory as ImageStory).url}
            alt="Story"
            className="w-full h-full object-cover"
            draggable={false}
          />
          
          {/* Top Gradient Overlay for readability */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />
          
          {/* Header UI */}
          <div className="absolute top-0 w-full pt-safe pointer-events-none">
            <StoryProgressBar 
              count={activeGroup.stories.length} 
              currentIndex={activeStoryIndex}
              isPaused={isPaused}
            />
            
            <div className="flex items-center justify-between px-4 py-2">
              <div className="flex items-center gap-2">
                <img 
                  src={activeGroup.author.avatar} 
                  alt={activeGroup.author.name}
                  className="w-8 h-8 rounded-full border border-white/50"
                />
                <span className="text-white font-medium text-sm drop-shadow-md">
                  {activeGroup.author.name}
                </span>
                <span className="text-white/70 text-sm ml-1">2h</span>
              </div>
              
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleClose();
                }}
                className="p-2 -mr-2 pointer-events-auto"
              >
                <X className="w-6 h-6 text-white drop-shadow-md" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
