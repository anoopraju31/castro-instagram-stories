export interface BaseStory {
  id: string;
  type: 'image' | 'video';
  duration?: number; // Optional custom duration, default will be 5s
}

export interface ImageStory extends BaseStory {
  type: 'image';
  url: string;
}

export interface VideoStory extends BaseStory {
  type: 'video';
  url: string;
}

export type StoryItem = ImageStory | VideoStory;

export interface StoryGroup {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  stories: StoryItem[];
}
