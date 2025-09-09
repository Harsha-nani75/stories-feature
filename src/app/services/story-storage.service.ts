import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Story } from '../models/story.model';

@Injectable({
  providedIn: 'root'
})
export class StoryStorageService {
  private readonly STORAGE_KEY = 'stories_feature_data';
  private storiesSubject = new BehaviorSubject<Story[]>([]);
  public stories$ = this.storiesSubject.asObservable();

  constructor() {
    this.loadStories();
    this.startCleanupTimer();
  }

  /**
   * Load stories from localStorage and filter out expired ones
   */
  private loadStories(): void {
    try {
      const storedData = localStorage.getItem(this.STORAGE_KEY);
      if (storedData) {
        const stories: Story[] = JSON.parse(storedData);
        const validStories = stories.filter(story => story.expiresAt > Date.now());
        this.storiesSubject.next(validStories);
        this.saveStoriesToStorage(validStories);
      }
    } catch (error) {
      console.error('Error loading stories from localStorage:', error);
      this.storiesSubject.next([]);
    }
  }

  /**
   * Save stories to localStorage
   */
  private saveStoriesToStorage(stories: Story[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(stories));
    } catch (error) {
      console.error('Error saving stories to localStorage:', error);
    }
  }

  /**
   * Add a new story
   */
  addStory(imageData: string): void {
    const now = Date.now();
    const newStory: Story = {
      id: this.generateId(),
      imageData,
      createdAt: now,
      expiresAt: now + (24 * 60 * 60 * 1000) // 24 hours from now
    };

    const currentStories = this.storiesSubject.value;
    const updatedStories = [...currentStories, newStory];
    this.storiesSubject.next(updatedStories);
    this.saveStoriesToStorage(updatedStories);
  }

  /**
   * Delete a story by ID
   */
  deleteStory(storyId: string): void {
    const currentStories = this.storiesSubject.value;
    const updatedStories = currentStories.filter(story => story.id !== storyId);
    this.storiesSubject.next(updatedStories);
    this.saveStoriesToStorage(updatedStories);
  }

  /**
   * Get all stories
   */
  getStories(): Story[] {
    return this.storiesSubject.value;
  }

  /**
   * Get stories as Observable
   */
  getStoriesObservable(): Observable<Story[]> {
    return this.stories$;
  }

  /**
   * Clear all stories
   */
  clearAllStories(): void {
    this.storiesSubject.next([]);
    localStorage.removeItem(this.STORAGE_KEY);
  }

  /**
   * Check if image dimensions are within limits (max 1080px x 1920px)
   */
  validateImageDimensions(file: File): Promise<boolean> {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      
      img.onload = () => {
        URL.revokeObjectURL(url);
        const isValid = img.width <= 1080 && img.height <= 1920;
        resolve(isValid);
      };
      
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(false);
      };
      
      img.src = url;
    });
  }

  /**
   * Convert image file to base64
   */
  convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result);
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to convert image to base64'));
      };
      
      reader.readAsDataURL(file);
    });
  }

  /**
   * Start a timer to periodically clean up expired stories
   */
  private startCleanupTimer(): void {
    // Check for expired stories every minute
    setInterval(() => {
      const currentStories = this.storiesSubject.value;
      const validStories = currentStories.filter(story => story.expiresAt > Date.now());
      
      if (validStories.length !== currentStories.length) {
        this.storiesSubject.next(validStories);
        this.saveStoriesToStorage(validStories);
      }
    }, 60000); // Check every minute
  }

  /**
   * Generate a unique ID for stories
   */
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
