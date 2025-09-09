export interface Story {
  id: string;
  imageData: string; // base64 encoded image
  createdAt: number; // timestamp
  expiresAt: number; // timestamp when story should be deleted
}

export interface StoryViewerState {
  currentStoryIndex: number;
  isPlaying: boolean;
  progress: number; // 0-100
}
