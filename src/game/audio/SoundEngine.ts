import type { ChickenType, MaterialType } from '../types';

class SoundEngineClass {
  private ctx: AudioContext | null = null;
  private musicEnabled = true;
  private sfxEnabled = true;
  private musicTimer: number | null = null;
  private musicStep = 0;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicEnabled ? 0.16 : 0;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxEnabled ? 0.55 : 0;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public setSettings(music: boolean, sfx: boolean) {
    this.musicEnabled = music;
    this.sfxEnabled = sfx;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(music ? 0.16 : 0, this.ctx.currentTime, 0.05);
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(sfx ? 0.55 : 0, this.ctx.currentTime, 0.05);
    }
    if (music && !this.musicTimer) {
      this.startMusic();
    } else if (!music && this.musicTimer) {
      this.stopMusic();
    }
  }

  public startMusic() {
    if (!this.musicEnabled || this.musicTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Cheerful acoustic bouncy farm melody (C major pentatonic + playful bass)
    const melody = [
      523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33,
      523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0,
      587.33, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25,
      587.33, 659.25, 523.25, 440.0, 392.0, 440.0, 523.25, 0,
    ];
    const bass = [
      130.81, 0, 196.0, 0, 146.83, 0, 196.0, 0,
      130.81, 0, 196.0, 0, 164.81, 0, 130.81, 0,
      146.83, 0, 220.0, 0, 174.61, 0, 220.0, 0,
      196.0, 0, 146.83, 0, 130.81, 0, 196.0, 0,
    ];

    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled || !this.ctx || !this.musicGain) return;
      if (this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const idx = this.musicStep % melody.length;
      const note = melody[idx];
      const bassNote = bass[idx];

      if (note > 0) {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note, now);
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(0.35, now + 0.02);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(env);
        env.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + 0.24);
      }

      if (bassNote > 0) {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(bassNote, now);
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(0.42, now + 0.02);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.connect(env);
        env.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + 0.3);
      }

      this.musicStep++;
    }, 260);
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playStretch() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(210, now + 0.09);
    env.gain.setValueAtTime(0.18, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  public playLaunch(chicken: ChickenType) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    // Elastic snap + whoosh
    const snap = ctx.createOscillator();
    const snapEnv = ctx.createGain();
    snap.type = 'sine';
    snap.frequency.setValueAtTime(220, now);
    snap.frequency.exponentialRampToValueAtTime(75, now + 0.18);
    snapEnv.gain.setValueAtTime(0.45, now);
    snapEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    snap.connect(snapEnv);
    snapEnv.connect(this.sfxGain);
    snap.start(now);
    snap.stop(now + 0.21);

    // Distinct chicken voice chirp
    const voice = ctx.createOscillator();
    const voiceEnv = ctx.createGain();
    const basePitch: Record<ChickenType, number> = {
      rocky: 520,
      speedy: 780,
      bomber: 340,
      heavy: 210,
      splitter: 880,
      quake: 420,
      king_rocky: 260,
      thunder: 720,
      phoenix: 620,
    };
    const pitch = basePitch[chicken];
    voice.type = chicken === 'heavy' ? 'sawtooth' : 'square';
    voice.frequency.setValueAtTime(pitch, now + 0.03);
    voice.frequency.exponentialRampToValueAtTime(pitch * 1.45, now + 0.14);
    voice.frequency.exponentialRampToValueAtTime(pitch * 0.9, now + 0.25);
    voiceEnv.gain.setValueAtTime(0.001, now + 0.02);
    voiceEnv.gain.exponentialRampToValueAtTime(0.24, now + 0.06);
    voiceEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    voice.connect(voiceEnv);
    voiceEnv.connect(this.sfxGain);
    voice.start(now + 0.02);
    voice.stop(now + 0.27);
  }

  public playAbility(chicken: ChickenType) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    if (chicken === 'bomber') {
      this.playExplosion();
      return;
    }

    if (chicken === 'speedy') {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(1400, now + 0.18);
      env.gain.setValueAtTime(0.35, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (chicken === 'splitter') {
      [0, 0.05, 0.1].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(640 + idx * 180, now + offset);
        osc.frequency.exponentialRampToValueAtTime(1100 + idx * 150, now + offset + 0.08);
        env.gain.setValueAtTime(0.28, now + offset);
        env.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);
        osc.connect(env);
        env.connect(this.sfxGain!);
        osc.start(now + offset);
        osc.stop(now + offset + 0.11);
      });
    } else if (chicken === 'quake') {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.28);
      env.gain.setValueAtTime(0.45, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.31);
    } else if (chicken === 'king_rocky') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.035);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.5, now + idx * 0.035 + 0.24);
        env.gain.setValueAtTime(0.24, now + idx * 0.035);
        env.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.26);
        osc.connect(env);
        env.connect(this.sfxGain!);
        osc.start(now + idx * 0.035);
        osc.stop(now + idx * 0.035 + 0.27);
      });
    } else if (chicken === 'thunder') {
      [1480, 980, 1760, 620].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.45, now + idx * 0.04 + 0.14);
        env.gain.setValueAtTime(0.28, now + idx * 0.04);
        env.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.15);
        osc.connect(env);
        env.connect(this.sfxGain!);
        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.16);
      });
    } else if (chicken === 'phoenix') {
      [440, 587.33, 880, 1174.66].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.03);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + idx * 0.03 + 0.18);
        env.gain.setValueAtTime(0.24, now + idx * 0.03);
        env.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.03 + 0.22);
        osc.connect(env);
        env.connect(this.sfxGain!);
        osc.start(now + idx * 0.03);
        osc.stop(now + idx * 0.03 + 0.23);
      });
    }
  }

  public playExplosion() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    // Noise burst + sub drop
    const bufferSize = ctx.sampleRate * 0.45;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.12));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);
    filter.frequency.exponentialRampToValueAtTime(110, now + 0.42);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.85, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.44);

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    noise.start(now);

    const sub = ctx.createOscillator();
    const subEnv = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(140, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + 0.38);
    subEnv.gain.setValueAtTime(0.75, now);
    subEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    sub.connect(subEnv);
    subEnv.connect(this.sfxGain);
    sub.start(now);
    sub.stop(now + 0.41);
  }

  public playMaterialImpact(material: MaterialType, intensity: number) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const vol = Math.min(0.6, Math.max(0.08, intensity * 0.06));

    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    if (material === 'glass') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1950 + Math.random() * 600, now);
      osc.frequency.exponentialRampToValueAtTime(1100, now + 0.09);
      env.gain.setValueAtTime(vol * 0.7, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    } else if (material === 'metal') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(620 + Math.random() * 140, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.22);
      env.gain.setValueAtTime(vol * 0.8, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    } else if (material === 'stone') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115 + Math.random() * 35, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
      env.gain.setValueAtTime(vol * 0.9, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    } else if (material === 'energy') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(980 + Math.random() * 220, now);
      osc.frequency.exponentialRampToValueAtTime(1650, now + 0.14);
      env.gain.setValueAtTime(vol * 0.7, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    } else if (material === 'tnt') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210 + Math.random() * 60, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.1);
      env.gain.setValueAtTime(vol * 0.75, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    } else {
      // wood
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260 + Math.random() * 80, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.1);
      env.gain.setValueAtTime(vol * 0.8, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    }

    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playDestroy(material: MaterialType) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    if (material === 'tnt') {
      this.playExplosion();
      return;
    }

    if (material === 'glass' || material === 'energy') {
      [0, 0.03, 0.06].forEach((t, i) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = material === 'energy' ? 'square' : 'sine';
        osc.frequency.setValueAtTime((material === 'energy' ? 1800 : 2400) - i * 350, now + t);
        env.gain.setValueAtTime(0.22, now + t);
        env.gain.exponentialRampToValueAtTime(0.001, now + t + 0.1);
        osc.connect(env);
        env.connect(this.sfxGain!);
        osc.start(now + t);
        osc.stop(now + t + 0.11);
      });
      return;
    }

    const bufferSize = ctx.sampleRate * 0.18;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.05));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = material === 'metal' ? 1200 : material === 'stone' ? 280 : 520;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.45, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    noise.start(now);
  }

  public playEnemyDefeat(isBoar: boolean, isBoss = false) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = isBoar ? 'sawtooth' : 'square';
    const startFreq = isBoss ? 180 : isBoar ? 240 : 440;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 1.4, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 0.45, now + (isBoss ? 0.45 : 0.22));
    env.gain.setValueAtTime(0.35, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + (isBoss ? 0.48 : 0.24));
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + (isBoss ? 0.5 : 0.25));
  }

  public playVictory() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.1);
      env.gain.setValueAtTime(0.001, now + i * 0.1);
      env.gain.exponentialRampToValueAtTime(0.42, now + i * 0.1 + 0.03);
      env.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.35);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.38);
    });
  }

  public playDefeat() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const notes = [392.0, 369.99, 349.23, 293.66];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + i * 0.16);
      env.gain.setValueAtTime(0.24, now + i * 0.16);
      env.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.28);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(now + i * 0.16);
      osc.stop(now + i * 0.16 + 0.3);
    });
  }

  public playClick() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.05);
    env.gain.setValueAtTime(0.22, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }
}

export const soundEngine = new SoundEngineClass();
