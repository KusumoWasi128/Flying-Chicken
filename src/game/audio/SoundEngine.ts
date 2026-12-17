import type { ChickenType, MaterialType, MusicTheme } from '../types';

class SoundEngineClass {
  private ctx: AudioContext | null = null;
  private musicEnabled = true;
  private sfxEnabled = true;
  private musicTimer: number | null = null;
  private musicStep = 0;
  private currentTheme: MusicTheme = 'classic';
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx && this.ctx.state === 'closed') {
      this.ctx = null;
      this.masterGain = null;
      this.musicGain = null;
      this.sfxGain = null;
    }
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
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
      } catch {
        this.ctx = null;
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx.state === 'closed' ? null : this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public setSettings(music: boolean, sfx: boolean) {
    this.musicEnabled = music;
    this.sfxEnabled = sfx;
    if (this.ctx && this.ctx.state !== 'closed') {
      if (this.musicGain) {
        this.musicGain.gain.setTargetAtTime(music ? 0.16 : 0, this.ctx.currentTime, 0.05);
      }
      if (this.sfxGain) {
        this.sfxGain.gain.setTargetAtTime(sfx ? 0.55 : 0, this.ctx.currentTime, 0.05);
      }
    }
    if (music && !this.musicTimer) {
      this.startMusic();
    } else if (!music && this.musicTimer) {
      this.stopMusic();
    }
  }

  public setMusicTheme(theme: MusicTheme) {
    if (this.currentTheme === theme && this.musicTimer !== null) return;
    this.currentTheme = theme;
    this.musicStep = 0;
    if (this.musicEnabled) {
      this.stopMusic();
      this.startMusic();
    }
  }

  public startMusic() {
    if (!this.musicEnabled || this.musicTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const themeConfigs: Record<
      MusicTheme,
      {
        stepMs: number;
        leadType: OscillatorType;
        bassType: OscillatorType;
        leadDur: number;
        bassDur: number;
        melody: number[];
        bass: number[];
        hihat?: boolean;
      }
    > = {
      classic: {
        stepMs: 255,
        leadType: 'triangle',
        bassType: 'sine',
        leadDur: 0.22,
        bassDur: 0.28,
        melody: [
          523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33,
          523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0,
          587.33, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25,
          587.33, 659.25, 523.25, 440.0, 392.0, 440.0, 523.25, 0,
        ],
        bass: [
          130.81, 0, 196.0, 0, 146.83, 0, 196.0, 0,
          130.81, 0, 196.0, 0, 164.81, 0, 130.81, 0,
          146.83, 0, 220.0, 0, 174.61, 0, 220.0, 0,
          196.0, 0, 146.83, 0, 130.81, 0, 196.0, 0,
        ],
      },
      tense: {
        stepMs: 195,
        leadType: 'sawtooth',
        bassType: 'triangle',
        leadDur: 0.16,
        bassDur: 0.2,
        // D harmonic minor tense ostinato
        melody: [
          293.66, 0, 349.23, 440.0, 466.16, 440.0, 349.23, 277.18,
          293.66, 349.23, 440.0, 554.37, 587.33, 554.37, 466.16, 440.0,
          349.23, 0, 440.0, 466.16, 587.33, 466.16, 440.0, 349.23,
          277.18, 293.66, 349.23, 277.18, 293.66, 0, 220.0, 0,
        ],
        bass: [
          73.42, 73.42, 0, 110.0, 73.42, 73.42, 0, 103.83,
          73.42, 73.42, 0, 110.0, 87.31, 0, 82.41, 0,
          73.42, 73.42, 0, 110.0, 73.42, 73.42, 0, 116.54,
          69.3, 0, 73.42, 0, 55.0, 0, 73.42, 0,
        ],
      },
      cyber: {
        stepMs: 165,
        leadType: 'square',
        bassType: 'sawtooth',
        leadDur: 0.14,
        bassDur: 0.16,
        hihat: true,
        // A minor neon synthwave arpeggio
        melody: [
          440.0, 523.25, 659.25, 880.0, 659.25, 523.25, 440.0, 659.25,
          392.0, 493.88, 587.33, 783.99, 587.33, 493.88, 392.0, 587.33,
          349.23, 440.0, 523.25, 698.46, 523.25, 440.0, 349.23, 523.25,
          329.63, 415.3, 493.88, 659.25, 783.99, 659.25, 493.88, 415.3,
        ],
        bass: [
          110.0, 110.0, 220.0, 110.0, 110.0, 110.0, 220.0, 110.0,
          98.0, 98.0, 196.0, 98.0, 98.0, 98.0, 196.0, 98.0,
          87.31, 87.31, 174.61, 87.31, 87.31, 87.31, 174.61, 87.31,
          82.41, 82.41, 164.81, 82.41, 98.0, 98.0, 123.47, 82.41,
        ],
      },
      cosmic: {
        stepMs: 290,
        leadType: 'sine',
        bassType: 'triangle',
        leadDur: 0.42,
        bassDur: 0.52,
        // Epic E minor space pad & sweeping stellar chimes
        melody: [
          659.25, 783.99, 987.77, 1318.5, 1174.66, 987.77, 783.99, 0,
          587.33, 739.99, 880.0, 1174.66, 987.77, 880.0, 739.99, 0,
          523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 0,
          493.88, 659.25, 739.99, 987.77, 1318.5, 0, 987.77, 0,
        ],
        bass: [
          82.41, 0, 164.81, 0, 82.41, 0, 123.47, 0,
          73.42, 0, 146.83, 0, 73.42, 0, 110.0, 0,
          65.41, 0, 130.81, 0, 65.41, 0, 98.0, 0,
          61.74, 0, 123.47, 0, 82.41, 0, 164.81, 0,
        ],
      },
      abyssal: {
        stepMs: 270,
        leadType: 'sine',
        bassType: 'sine',
        leadDur: 0.36,
        bassDur: 0.48,
        // Underwater / crystalline Dorian chime arpeggio
        melody: [
          587.33, 698.46, 880.0, 1046.5, 880.0, 698.46, 659.25, 0,
          523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 0,
          440.0, 587.33, 698.46, 880.0, 1046.5, 880.0, 698.46, 0,
          493.88, 587.33, 698.46, 880.0, 659.25, 0, 587.33, 0,
        ],
        bass: [
          110.0, 0, 164.81, 0, 110.0, 0, 146.83, 0,
          98.0, 0, 146.83, 0, 98.0, 0, 130.81, 0,
          87.31, 0, 130.81, 0, 87.31, 0, 110.0, 0,
          98.0, 0, 146.83, 0, 110.0, 0, 82.41, 0,
        ],
      },
      volcanic: {
        stepMs: 175,
        leadType: 'sawtooth',
        bassType: 'square',
        leadDur: 0.14,
        bassDur: 0.18,
        hihat: true,
        // Driving volcanic foundry percussion ostinato
        melody: [
          220.0, 0, 261.63, 293.66, 329.63, 293.66, 261.63, 207.65,
          220.0, 261.63, 329.63, 440.0, 392.0, 329.63, 293.66, 0,
          246.94, 0, 293.66, 329.63, 392.0, 329.63, 293.66, 246.94,
          207.65, 220.0, 261.63, 207.65, 220.0, 0, 164.81, 0,
        ],
        bass: [
          82.41, 82.41, 0, 110.0, 82.41, 82.41, 0, 98.0,
          82.41, 82.41, 0, 123.47, 110.0, 0, 98.0, 0,
          73.42, 73.42, 0, 110.0, 73.42, 73.42, 0, 98.0,
          65.41, 0, 73.42, 0, 55.0, 0, 82.41, 0,
        ],
      },
    };

    const cfg = themeConfigs[this.currentTheme];

    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled || !this.ctx || !this.musicGain) return;
      if (this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const idx = this.musicStep % cfg.melody.length;
      const note = cfg.melody[idx];
      const bassNote = cfg.bass[idx];

      if (note > 0) {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = cfg.leadType;
        osc.frequency.setValueAtTime(note, now);
        const peak = this.currentTheme === 'cyber' || this.currentTheme === 'tense' ? 0.2 : 0.34;
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(peak, now + 0.02);
        env.gain.exponentialRampToValueAtTime(0.001, now + cfg.leadDur);

        if (this.currentTheme === 'cyber' || this.currentTheme === 'tense') {
          const filter = this.ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(this.currentTheme === 'cyber' ? 1900 : 1450, now);
          osc.connect(filter);
          filter.connect(env);
        } else {
          osc.connect(env);
        }
        env.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + cfg.leadDur + 0.03);
      }

      if (bassNote > 0) {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = cfg.bassType;
        osc.frequency.setValueAtTime(bassNote, now);
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(0.38, now + 0.025);
        env.gain.exponentialRampToValueAtTime(0.001, now + cfg.bassDur);
        osc.connect(env);
        env.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + cfg.bassDur + 0.03);
      }

      if (cfg.hihat && idx % 2 === 1) {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(6400, now);
        env.gain.setValueAtTime(0.04, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.connect(env);
        env.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + 0.045);
      }

      this.musicStep++;
    }, cfg.stepMs);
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

  private scheduleChickenSyllable(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    type: OscillatorType,
    freqStart: number,
    freqMid: number,
    freqEnd: number,
    peakGain: number,
    filterFreq?: number
  ) {
    if (!this.sfxGain) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, startTime);
    osc.frequency.exponentialRampToValueAtTime(freqMid, startTime + duration * 0.42);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, startTime + duration);

    env.gain.setValueAtTime(0.001, startTime);
    env.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.022);
    env.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    if (filterFreq) {
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(filterFreq, startTime);
      filt.Q.value = 1.6;
      osc.connect(filt);
      filt.connect(env);
    } else {
      osc.connect(env);
    }
    env.connect(this.sfxGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playLaunch(chicken: ChickenType) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    // Elastic slingshot snap + whoosh
    const snap = ctx.createOscillator();
    const snapEnv = ctx.createGain();
    snap.type = 'sine';
    snap.frequency.setValueAtTime(220, now);
    snap.frequency.exponentialRampToValueAtTime(75, now + 0.16);
    snapEnv.gain.setValueAtTime(0.42, now);
    snapEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    snap.connect(snapEnv);
    snapEnv.connect(this.sfxGain);
    snap.start(now);
    snap.stop(now + 0.19);

    // 9 completely unique chicken voices tailored per character (zero duplicates)
    if (chicken === 'rocky') {
      // Classic rooster crow ("Ku-ku-ru-yuuk!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.09, 'sawtooth', 480, 620, 520, 0.28, 1250);
      this.scheduleChickenSyllable(ctx, now + 0.12, 0.09, 'sawtooth', 540, 740, 610, 0.3, 1400);
      this.scheduleChickenSyllable(ctx, now + 0.22, 0.2, 'sawtooth', 620, 880, 540, 0.32, 1350);
    } else if (chicken === 'speedy') {
      // Rapid hyper-fast high chirp + Doppler whistle ("Cip-cip-ciiiip!")
      this.scheduleChickenSyllable(ctx, now + 0.01, 0.06, 'triangle', 960, 1260, 1020, 0.32);
      this.scheduleChickenSyllable(ctx, now + 0.08, 0.06, 'triangle', 1080, 1420, 1140, 0.32);
      this.scheduleChickenSyllable(ctx, now + 0.15, 0.19, 'sine', 920, 1780, 1340, 0.34);
    } else if (chicken === 'bomber') {
      // Grumbly baritone hen cluck + sizzle ("Buk-buk-bwaaak!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.1, 'square', 270, 340, 210, 0.26, 780);
      this.scheduleChickenSyllable(ctx, now + 0.13, 0.17, 'sawtooth', 240, 390, 175, 0.34, 680);
      const fuse = ctx.createOscillator();
      const fuseEnv = ctx.createGain();
      fuse.type = 'triangle';
      fuse.frequency.setValueAtTime(1900, now + 0.15);
      fuse.frequency.linearRampToValueAtTime(2600, now + 0.34);
      fuseEnv.gain.setValueAtTime(0.08, now + 0.15);
      fuseEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      fuse.connect(fuseEnv);
      fuseEnv.connect(this.sfxGain);
      fuse.start(now + 0.15);
      fuse.stop(now + 0.36);
    } else if (chicken === 'heavy') {
      // Giant deep booming rooster squawk ("BWAAAK!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.32, 'sawtooth', 142, 195, 102, 0.44, 480);
      this.scheduleChickenSyllable(ctx, now + 0.03, 0.31, 'triangle', 147, 202, 106, 0.36, 520);
    } else if (chicken === 'splitter') {
      // Trio of cheerful baby-chick chirps ("Cip! Cip! Cip!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.08, 'triangle', 890, 1210, 960, 0.28);
      this.scheduleChickenSyllable(ctx, now + 0.075, 0.08, 'triangle', 1090, 1460, 1180, 0.28);
      this.scheduleChickenSyllable(ctx, now + 0.13, 0.1, 'triangle', 1290, 1680, 1340, 0.3);
    } else if (chicken === 'quake') {
      // Deep resonant meteor screech-cluck ("KROAAAK!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.11, 'sawtooth', 460, 360, 290, 0.32, 920);
      this.scheduleChickenSyllable(ctx, now + 0.13, 0.24, 'sawtooth', 390, 240, 130, 0.38, 650);
    } else if (chicken === 'king_rocky') {
      // Royal heroic fanfare rooster crow with harmonic fifth ("KU-KU-RU-YUUUK AGUNG!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.09, 'sawtooth', 392, 523.25, 440, 0.28, 1200);
      this.scheduleChickenSyllable(ctx, now + 0.12, 0.1, 'sawtooth', 440, 587.33, 523.25, 0.3, 1350);
      this.scheduleChickenSyllable(ctx, now + 0.23, 0.28, 'sawtooth', 523.25, 783.99, 659.25, 0.36, 1500);
      this.scheduleChickenSyllable(ctx, now + 0.23, 0.28, 'triangle', 783.99, 1174.66, 987.77, 0.24);
    } else if (chicken === 'thunder') {
      // Electric crackling chicken squawk ("KRAKK-ZAP-POK!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.16, 'square', 640, 1080, 420, 0.28, 1800);
      this.scheduleChickenSyllable(ctx, now + 0.14, 0.08, 'square', 1320, 1660, 880, 0.24);
      this.scheduleChickenSyllable(ctx, now + 0.22, 0.12, 'sawtooth', 760, 1180, 520, 0.26, 1600);
    } else if (chicken === 'phoenix') {
      // Soaring mythic solar phoenix cry ("KIIAAAK!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.34, 'sawtooth', 587.33, 1174.66, 880, 0.3, 1950);
      this.scheduleChickenSyllable(ctx, now + 0.04, 0.32, 'sine', 880, 1760, 1318.5, 0.26);
    } else if (chicken === 'aqua') {
      // Bubbly underwater rooster trill ("Blub-kok-koook!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.08, 'sine', 420, 760, 520, 0.32);
      this.scheduleChickenSyllable(ctx, now + 0.11, 0.08, 'sine', 540, 960, 640, 0.32);
      this.scheduleChickenSyllable(ctx, now + 0.2, 0.18, 'triangle', 620, 1120, 480, 0.3);
    } else if (chicken === 'frost') {
      // Crystalline icy owl-chicken chime ("Kriiing-kok!")
      this.scheduleChickenSyllable(ctx, now + 0.02, 0.11, 'sine', 1180, 1560, 1320, 0.26);
      this.scheduleChickenSyllable(ctx, now + 0.12, 0.22, 'triangle', 987.77, 1760, 1480, 0.28, 2200);
    }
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
    } else if (chicken === 'aqua') {
      // High-pressure hydro jet whoosh
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(1240, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.28);
      env.gain.setValueAtTime(0.42, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.31);
    } else if (chicken === 'frost') {
      // Crystalline freeze chime
      [1567.98, 1975.53, 2349.32, 2793.83].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.85, now + idx * 0.04 + 0.22);
        env.gain.setValueAtTime(0.25, now + idx * 0.04);
        env.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.24);
        osc.connect(env);
        env.connect(this.sfxGain!);
        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.25);
      });
    }
  }

  public playLavaSizzle() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.22);
    env.gain.setValueAtTime(0.32, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.25);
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
    } else if (material === 'ice') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1600 + Math.random() * 450, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.1);
      env.gain.setValueAtTime(vol * 0.65, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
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

    if (material === 'glass' || material === 'energy' || material === 'ice') {
      [0, 0.03, 0.06].forEach((t, i) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = material === 'energy' ? 'square' : 'sine';
        const baseFreq = material === 'energy' ? 1800 : material === 'ice' ? 2100 : 2400;
        osc.frequency.setValueAtTime(baseFreq - i * 320, now + t);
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

  public playBounce() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.24);
    env.gain.setValueAtTime(0.4, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.27);
  }

  public playWarp() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    [420, 740, 1120].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + i * 0.03);
      osc.frequency.exponentialRampToValueAtTime(f * 1.6, now + i * 0.03 + 0.15);
      env.gain.setValueAtTime(0.24, now + i * 0.03);
      env.gain.exponentialRampToValueAtTime(0.001, now + i * 0.03 + 0.16);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(now + i * 0.03);
      osc.stop(now + i * 0.03 + 0.17);
    });
  }

  public playShield(activated: boolean) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(activated ? 280 : 740, now);
    osc.frequency.exponentialRampToValueAtTime(activated ? 660 : 180, now + 0.22);
    env.gain.setValueAtTime(0.32, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playCriticalHit() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    [880, 1318.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + i * 0.04);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + i * 0.04 + 0.15);
      env.gain.setValueAtTime(0.28, now + i * 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, now + i * 0.04 + 0.17);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + 0.18);
    });
  }

  public playPowerUp() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.05);
      env.gain.setValueAtTime(0.32, now + i * 0.05);
      env.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.22);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.24);
    });
  }

  public playAchievement() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    [587.33, 739.99, 880.0, 1174.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      env.gain.setValueAtTime(0.35, now + i * 0.07);
      env.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.28);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.3);
    });
  }
}

export const soundEngine = new SoundEngineClass();
