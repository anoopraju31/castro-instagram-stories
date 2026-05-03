'use client';

import { useAppDispatch, useAppSelector } from '@/hook/redux';

import StoryThumbnail from '@/components/Story/StoryThumbnail';
import { openViewer } from '@/lib/store/features/story/storySlice';

export default function StoryList() {
  const groups = useAppSelector((state) => state.stories.groups);
  const dispatch = useAppDispatch();

  if (!groups || groups.length === 0) return null;

  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 py-3 hide-scrollbar">
        {groups.map((group) => (
          <StoryThumbnail 
            key={group.id} 
            group={group} 
            onClick={() => dispatch(openViewer({ groupId: group.id }))} 
          />
        ))}
      </div>
    </div>
  );
}
