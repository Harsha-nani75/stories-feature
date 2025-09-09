import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Story } from '../../models/story.model';

@Component({
  selector: 'app-story-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './story-viewer.component.html',
  styleUrls: ['./story-viewer.component.scss']
})
export class StoryViewerComponent implements OnInit, OnDestroy {
  @Input() stories: Story[] = [];
  @Input() initialIndex: number = 0;
  @Output() close = new EventEmitter<void>();

  currentIndex = 0;
  progress = 0;
  isPlaying = true;
  private progressInterval: any;
  private readonly STORY_DURATION = 3000; // 3 seconds per story
  private startTime = 0;
  private touchStartX = 0;
  private touchStartY = 0;

  ngOnInit(): void {
    this.currentIndex = this.initialIndex;
    this.startProgress();
  }

  ngOnDestroy(): void {
    this.stopProgress();
  }

  /**
   * Start the progress animation
   */
  private startProgress(): void {
    if (this.stories.length === 0) return;
    
    this.startTime = Date.now();
    this.progress = 0;
    
    this.progressInterval = setInterval(() => {
      const elapsed = Date.now() - this.startTime;
      this.progress = Math.min((elapsed / this.STORY_DURATION) * 100, 100);
      
      if (this.progress >= 100) {
        this.nextStory();
      }
    }, 50); // Update every 50ms for smooth animation
  }

  /**
   * Stop the progress animation
   */
  private stopProgress(): void {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
  }

  /**
   * Move to next story
   */
  nextStory(): void {
    if (this.currentIndex < this.stories.length - 1) {
      this.currentIndex++;
      this.startProgress();
    } else {
      this.closeViewer();
    }
  }

  /**
   * Move to previous story
   */
  previousStory(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.startProgress();
    } else {
      this.closeViewer();
    }
  }

  /**
   * Go to specific story
   */
  goToStory(index: number): void {
    if (index >= 0 && index < this.stories.length) {
      this.currentIndex = index;
      this.startProgress();
    }
  }

  /**
   * Close the viewer
   */
  closeViewer(): void {
    this.stopProgress();
    this.close.emit();
  }

  /**
   * Toggle play/pause
   */
  togglePlayPause(): void {
    this.isPlaying = !this.isPlaying;
    
    if (this.isPlaying) {
      this.startProgress();
    } else {
      this.stopProgress();
    }
  }

  /**
   * Handle click on story area
   */
  onStoryClick(event: MouseEvent): void {
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const centerX = rect.width / 2;
    
    if (clickX < centerX) {
      this.previousStory();
    } else {
      this.nextStory();
    }
  }

  /**
   * Handle touch start for swipe gestures
   */
  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
    this.stopProgress();
  }

  /**
   * Handle touch end for swipe gestures
   */
  @HostListener('touchend', ['$event'])
  onTouchEnd(event: TouchEvent): void {
    if (!this.touchStartX || !this.touchStartY) return;
    
    const touchEndX = event.changedTouches[0].clientX;
    const touchEndY = event.changedTouches[0].clientY;
    
    const deltaX = touchEndX - this.touchStartX;
    const deltaY = touchEndY - this.touchStartY;
    
    // Check if it's a horizontal swipe (not vertical scroll)
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        // Swipe right - previous story
        this.previousStory();
      } else {
        // Swipe left - next story
        this.nextStory();
      }
    } else {
      // Resume progress if no swipe
      this.startProgress();
    }
    
    this.touchStartX = 0;
    this.touchStartY = 0;
  }

  /**
   * Handle keyboard navigation
   */
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Escape':
        this.closeViewer();
        break;
      case 'ArrowLeft':
        this.previousStory();
        break;
      case 'ArrowRight':
        this.nextStory();
        break;
      case ' ':
        event.preventDefault();
        this.togglePlayPause();
        break;
    }
  }

  /**
   * Get current story
   */
  get currentStory(): Story | null {
    return this.stories[this.currentIndex] || null;
  }

  /**
   * Get progress for each story
   */
  getStoryProgress(index: number): number {
    if (index < this.currentIndex) {
      return 100; // Completed stories
    } else if (index === this.currentIndex) {
      return this.progress; // Current story progress
    } else {
      return 0; // Future stories
    }
  }
}
