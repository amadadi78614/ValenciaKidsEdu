type MediaType = 'audio' | 'video';

interface MediaState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  src: string | null;
  type: MediaType | null;
}

class MediaService {
  private audioElement: HTMLAudioElement;
  private videoElement: HTMLVideoElement;
  private state: MediaState = {
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    src: null,
    type: null
  };

  constructor() {
    // Create hidden audio and video elements for playback
    this.audioElement = document.createElement('audio');
    this.videoElement = document.createElement('video');
    
    // Set up event listeners
    [this.audioElement, this.videoElement].forEach(element => {
      element.addEventListener('play', () => this.updateState({ isPlaying: true }));
      element.addEventListener('pause', () => this.updateState({ isPlaying: false }));
      element.addEventListener('ended', () => this.updateState({ isPlaying: false }));
      element.addEventListener('timeupdate', () => {
        this.updateState({
          currentTime: element.currentTime,
          duration: element.duration || 0
        });
      });
    });

    // Add elements to DOM for testing accessibility but keep them hidden
    this.audioElement.setAttribute('data-testid', 'hidden-audio-player');
    this.videoElement.setAttribute('data-testid', 'hidden-video-player');
    this.audioElement.style.display = 'none';
    this.videoElement.style.display = 'none';
    this.audioElement.preload = 'none';
    this.videoElement.preload = 'none';
    document.body.appendChild(this.audioElement);
    document.body.appendChild(this.videoElement);

    // Expose for testing
    if (import.meta.env.VITE_TEST_MODE) {
      (window as any).__PLAYER__ = this;
    }
  }

  private updateState(newState: Partial<MediaState>) {
    this.state = { ...this.state, ...newState };
    
    // Emit custom events for testing
    window.dispatchEvent(new CustomEvent('media:statechange', {
      detail: this.state
    }));
  }

  private getCurrentElement(): HTMLMediaElement {
    return this.state.type === 'video' ? this.videoElement : this.audioElement;
  }

  async playAudio(src: string, title?: string): Promise<void> {
    try {
      this.stop(); // Stop any current playback
      this.audioElement.src = src;
      this.updateState({ src, type: 'audio' });
      
      await this.audioElement.play();
      
      // Emit play event for testing
      window.dispatchEvent(new CustomEvent('media:start', {
        detail: { type: 'audio', src, title }
      }));
      
      // Store last event for testing
      if (import.meta.env.VITE_TEST_MODE) {
        (window as any).__LAST_MEDIA_EVENT__ = { type: 'audio', src, title, action: 'play' };
      }
    } catch (error) {
      console.error('Audio playback failed:', error);
      throw error;
    }
  }

  async playVideo(src: string, title?: string): Promise<void> {
    try {
      this.stop(); // Stop any current playback
      this.videoElement.src = src;
      this.updateState({ src, type: 'video' });
      
      await this.videoElement.play();
      
      // Emit play event for testing
      window.dispatchEvent(new CustomEvent('media:start', {
        detail: { type: 'video', src, title }
      }));
      
      // Store last event for testing
      if (import.meta.env.VITE_TEST_MODE) {
        (window as any).__LAST_MEDIA_EVENT__ = { type: 'video', src, title, action: 'play' };
      }
    } catch (error) {
      console.error('Video playback failed:', error);
      throw error;
    }
  }

  pause(): void {
    const element = this.getCurrentElement();
    if (element && !element.paused) {
      element.pause();
      
      window.dispatchEvent(new CustomEvent('media:pause', {
        detail: this.state
      }));
    }
  }

  stop(): void {
    [this.audioElement, this.videoElement].forEach(element => {
      if (!element.paused) {
        element.pause();
      }
      element.currentTime = 0;
    });
    
    this.updateState({
      isPlaying: false,
      currentTime: 0,
      src: null,
      type: null
    });

    window.dispatchEvent(new CustomEvent('media:stop', {
      detail: this.state
    }));
  }

  setVolume(volume: number): void {
    const clampedVolume = Math.max(0, Math.min(1, volume));
    this.audioElement.volume = clampedVolume;
    this.videoElement.volume = clampedVolume;
    this.updateState({ volume: clampedVolume });
  }

  getState(): MediaState {
    return { ...this.state };
  }
}

// Create singleton instance
export const mediaService = new MediaService();

// Demo/mock audio sources for educational content
export const EDUCATIONAL_AUDIO = {
  alphabetSong: '/demo-audio/alphabet-song.mp3',
  phonicsAudio: '/demo-audio/phonics-collection.mp3',
  countingSongs: '/demo-audio/counting-songs.mp3',
  socialStories: '/demo-audio/social-stories.mp3'
};

// Demo/mock video sources
export const EDUCATIONAL_VIDEOS = {
  alphabetVideo: '/demo-video/alphabet-song.mp4',
  socialVideos: '/demo-video/social-stories.mp4',
  mathVideos: '/demo-video/math-basics.mp4'
};