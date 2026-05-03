'use client';

import type { StoryGroup } from '@/types';

interface Props {
  group: StoryGroup;
  onClick: () => void;
  hasUnseen?: boolean; // We could use this to add the colorful ring
}

export default function StoryThumbnail({ group, onClick, hasUnseen = true }: Props) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center gap-1 shrink-0 snap-start outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1"
    >
      <div 
        className={`rounded-full p-[2px] transition-transform active:scale-95 ${
          hasUnseen ? 'bg-gradient-to-tr from-yellow-400 to-fuchsia-600' : 'bg-gray-300'
        }`}
      >
        <div className="bg-white rounded-full p-[2px]">
          <img 
            src={group.author.avatar} 
            alt={group.author.name}
            className="w-16 h-16 rounded-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
      <span className="text-xs text-gray-800 font-medium truncate w-16 text-center">
        {group.author.name}
      </span>
    </button>
  );
}
