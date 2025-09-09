import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Story } from '../../models/story.model';
import { StoryStorageService } from '../../services/story-storage.service';
import { StoryViewerComponent } from '../story-viewer/story-viewer.component';

@Component({
  selector: 'app-story-list',
  standalone: true,
  imports: [CommonModule, StoryViewerComponent],
  templateUrl: './story-list.component.html',
  styleUrls: ['./story-list.component.scss']
})
export class StoryListComponent implements OnInit, OnDestroy {
  stories: Story[] = [];
  showViewer = false;
  selectedStoryIndex = 0;
  private subscription: Subscription = new Subscription();

  constructor(private storyStorageService: StoryStorageService) {}

  ngOnInit(): void {
    this.subscription.add(
      this.storyStorageService.getStoriesObservable().subscribe(stories => {
        this.stories = stories;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  /**
   * Handle file input change for image upload
   */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    
    if (file) {
      this.uploadImage(file);
    }
    
    // Reset input value to allow selecting the same file again
    input.value = '';
  }

  /**
   * Upload and process the selected image
   */
  private async uploadImage(file: File): Promise<void> {
    try {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('Image size must be less than 10MB.');
        return;
      }

      // Validate image dimensions
      const isValidDimensions = await this.storyStorageService.validateImageDimensions(file);
      if (!isValidDimensions) {
        alert('Image dimensions must be within 1080px x 1920px.');
        return;
      }

      // Convert to base64 and save
      const base64Data = await this.storyStorageService.convertToBase64(file);
      this.storyStorageService.addStory(base64Data);
      
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image. Please try again.');
    }
  }

  /**
   * Open story viewer
   */
  openStoryViewer(index: number): void {
    this.selectedStoryIndex = index;
    this.showViewer = true;
  }

  /**
   * Close story viewer
   */
  closeStoryViewer(): void {
    this.showViewer = false;
  }

  /**
   * Trigger file input click
   */
  triggerFileInput(): void {
    const fileInput = document.getElementById('story-image-input') as HTMLInputElement;
    fileInput?.click();
  }

  /**
   * Get time remaining for a story
   */
  getTimeRemaining(story: Story): string {
    const now = Date.now();
    const remaining = story.expiresAt - now;
    
    if (remaining <= 0) {
      return 'Expired';
    }
    
    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  }
}
