class AudioManager {
  private static instance: AudioManager;
  private audio: HTMLAudioElement | null = null;
  private isMuted: boolean = false;
  private targetVolume: number = 0.55;
  private fadeInterval: number | null = null;
  private listeners: Set<(isMuted: boolean, isPlaying: boolean) => void> = new Set();

  private constructor() {
    if (typeof window !== 'undefined') {
      this.audio = new Audio('/audio/soundtrack.mp3');
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = 0;
    }
  }

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  public subscribe(callback: (isMuted: boolean, isPlaying: boolean) => void) {
    this.listeners.add(callback);
    callback(this.isMuted, this.isPlaying());
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notify() {
    this.listeners.forEach(cb => cb(this.isMuted, this.isPlaying()));
  }

  public isPlaying(): boolean {
    return !!this.audio && !this.audio.paused;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public start() {
    if (!this.audio) return;
    
    // Play with gentle fade-in
    this.audio.play().then(() => {
      this.fadeIn(1800);
      this.notify();
    }).catch(err => {
      console.warn('Audio playback waiting for gesture:', err);
    });
  }

  public toggleMute(): boolean {
    if (!this.audio) return false;
    
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.fadeOut(400, () => {
        if (this.audio) this.audio.muted = true;
      });
    } else {
      this.audio.muted = false;
      this.fadeIn(600);
    }
    this.notify();
    return this.isMuted;
  }

  public setMuted(muted: boolean) {
    if (this.isMuted === muted) return;
    this.toggleMute();
  }

  private fadeIn(durationMs: number = 1500) {
    if (!this.audio) return;
    if (this.fadeInterval) clearInterval(this.fadeInterval);
    
    const steps = 30;
    const stepTime = durationMs / steps;
    const volIncrement = this.targetVolume / steps;
    this.audio.volume = 0;
    this.audio.muted = false;

    let currentStep = 0;
    this.fadeInterval = window.setInterval(() => {
      if (!this.audio) return;
      currentStep++;
      this.audio.volume = Math.min(this.targetVolume, currentStep * volIncrement);
      if (currentStep >= steps) {
        if (this.fadeInterval) clearInterval(this.fadeInterval);
        this.fadeInterval = null;
      }
    }, stepTime);
  }

  private fadeOut(durationMs: number = 500, onComplete?: () => void) {
    if (!this.audio) return;
    if (this.fadeInterval) clearInterval(this.fadeInterval);

    const steps = 20;
    const stepTime = durationMs / steps;
    const startVol = this.audio.volume;
    const volDecrement = startVol / steps;

    let currentStep = 0;
    this.fadeInterval = window.setInterval(() => {
      if (!this.audio) return;
      currentStep++;
      this.audio.volume = Math.max(0, startVol - currentStep * volDecrement);
      if (currentStep >= steps) {
        if (this.fadeInterval) clearInterval(this.fadeInterval);
        this.fadeInterval = null;
        if (onComplete) onComplete();
      }
    }, stepTime);
  }

  public restart() {
    if (!this.audio) return;
    this.audio.currentTime = 0;
    if (this.audio.paused) {
      this.start();
    }
  }
}

export const audioManager = AudioManager.getInstance();
