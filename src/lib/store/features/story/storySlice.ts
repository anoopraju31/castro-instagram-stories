import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { StoryGroup } from '@/types';

interface StoryState {
  groups: StoryGroup[];
  activeGroupId: string | null;
  activeStoryIndex: number;
  isPaused: boolean;
  isOpen: boolean;
}

const initialState: StoryState = {
  groups: [],
  activeGroupId: null,
  activeStoryIndex: 0,
  isPaused: false,
  isOpen: false,
};

export const storySlice = createSlice({
  name: 'stories',
  initialState,
  reducers: {
    setGroups: (state, action: PayloadAction<StoryGroup[]>) => {
      state.groups = action.payload;
    },
    openViewer: (state, action: PayloadAction<{ groupId: string; startIndex?: number }>) => {
      state.activeGroupId = action.payload.groupId;
      state.activeStoryIndex = action.payload.startIndex ?? 0;
      state.isOpen = true;
      state.isPaused = false;
    },
    closeViewer: (state) => {
      state.isOpen = false;
      state.activeGroupId = null;
      state.activeStoryIndex = 0;
      state.isPaused = false;
    },
    nextStory: (state) => {
      if (!state.activeGroupId) return;
      
      const groupIndex = state.groups.findIndex((g) => g.id === state.activeGroupId);
      if (groupIndex === -1) return;

      const group = state.groups[groupIndex];
      
      // If there's another story in the current group
      if (state.activeStoryIndex < group.stories.length - 1) {
        state.activeStoryIndex += 1;
      } 
      // Else go to next group
      else if (groupIndex < state.groups.length - 1) {
        state.activeGroupId = state.groups[groupIndex + 1].id;
        state.activeStoryIndex = 0;
      } 
      // Else close viewer (end of all stories)
      else {
        state.isOpen = false;
      }
    },
    prevStory: (state) => {
      if (!state.activeGroupId) return;

      const groupIndex = state.groups.findIndex((g) => g.id === state.activeGroupId);
      if (groupIndex === -1) return;

      // If there's a previous story in current group
      if (state.activeStoryIndex > 0) {
        state.activeStoryIndex -= 1;
      }
      // Else go to previous group
      else if (groupIndex > 0) {
        state.activeGroupId = state.groups[groupIndex - 1].id;
        state.activeStoryIndex = state.groups[groupIndex - 1].stories.length - 1;
      }
      // Else do nothing (at the very beginning)
    },
    setPaused: (state, action: PayloadAction<boolean>) => {
      state.isPaused = action.payload;
    },
    goToStoryIndex: (state, action: PayloadAction<number>) => {
      state.activeStoryIndex = action.payload;
    }
  },
});

export const { 
  setGroups, 
  openViewer, 
  closeViewer, 
  nextStory, 
  prevStory, 
  setPaused,
  goToStoryIndex
} = storySlice.actions;

export default storySlice.reducer;
