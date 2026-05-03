'use client';

import { motion } from 'framer-motion';

interface Props {
  count: number;
  currentIndex: number;
  isPaused: boolean;
  duration?: number;
}

export default function StoryProgressBar({ count, currentIndex, isPaused, duration = 5000 }: Props) {
  return (
    <div className="flex gap-1 w-full px-2 pt-4 pb-2 z-50">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="h-[3px] flex-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
          {index === currentIndex && (
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: duration / 1000,
                ease: 'linear',
              }}
              style={{
                animationPlayState: isPaused ? 'paused' : 'running',
              }}
              className={`h-full bg-white origin-left ${isPaused ? '[animation-play-state:paused]' : ''}`}
            />
          )}
          {index < currentIndex && <div className="h-full w-full bg-white" />}
        </div>
      ))}
    </div>
  );
}
