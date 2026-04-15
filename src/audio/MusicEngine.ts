import * as Tone from 'tone';
import type { AudioManager } from './AudioManager';

export class MusicEngine {
  private audio: AudioManager;
  private introLoop: Tone.Loop | null = null;
  private gameLoop: Tone.Loop | null = null;
  private playing: 'intro' | 'game' | 'none' = 'none';
  private initialized = false;

  // Synths
  private melodySynth!: Tone.Synth;
  private bassSynth!: Tone.Synth;
  private padSynth!: Tone.PolySynth;
  private kickSynth!: Tone.MembraneSynth;
  private snareSynth!: Tone.NoiseSynth;
  private hatSynth!: Tone.NoiseSynth;
  private arpSynth!: Tone.Synth;

  constructor(audio: AudioManager) {
    this.audio = audio;
  }

  init(): void {
    if (this.initialized) return;
    this.initialized = true;

    // Lead melody — bright square wave
    this.melodySynth = new Tone.Synth({
      oscillator: { type: 'square' },
      envelope: { attack: 0.01, decay: 0.15, sustain: 0.2, release: 0.1 },
      volume: -16,
    }).toDestination();

    // Bass — deep sine
    this.bassSynth = new Tone.Synth({
      oscillator: { type: 'sine' },
      envelope: { attack: 0.01, decay: 0.3, sustain: 0.5, release: 0.2 },
      volume: -12,
    }).toDestination();

    // Pad chords — casino shimmer
    this.padSynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.1, decay: 0.5, sustain: 0.3, release: 0.5 },
      volume: -22,
    }).toDestination();

    // Kick
    this.kickSynth = new Tone.MembraneSynth({
      pitchDecay: 0.05,
      octaves: 5,
      envelope: { attack: 0.001, decay: 0.15, sustain: 0, release: 0.05 },
      volume: -10,
    }).toDestination();

    // Snare / clap
    this.snareSynth = new Tone.NoiseSynth({
      noise: { type: 'pink' },
      envelope: { attack: 0.001, decay: 0.12, sustain: 0, release: 0.05 },
      volume: -16,
    }).toDestination();

    // Hi-hat
    this.hatSynth = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.001, decay: 0.04, sustain: 0, release: 0.01 },
      volume: -22,
    }).toDestination();

    // Arp — casino sparkle
    this.arpSynth = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.08 },
      volume: -20,
    }).toDestination();
  }

  startIntro(): void {
    if (this.audio.muted || !this.initialized) return;
    this.stopAll();

    Tone.getTransport().bpm.value = 132;

    // Casino-style intro: upbeat, catchy, exciting
    const melody = [
      'C5', 'E5', 'G5', 'C6', 'B5', 'G5', 'A5', 'G5',
      'F5', 'A5', 'C6', 'F6', 'E6', 'C6', 'D6', 'C6',
    ];
    const bassLine = ['C3', 'C3', 'F3', 'F3', 'G3', 'G3', 'C3', 'G3'];
    const chords = [
      ['C4', 'E4', 'G4'],
      ['F4', 'A4', 'C5'],
      ['G4', 'B4', 'D5'],
      ['C4', 'E4', 'G4'],
    ];
    const arp = ['C5', 'E5', 'G5', 'C6', 'G5', 'E5'];

    let melIdx = 0;
    let bassIdx = 0;
    let chordIdx = 0;
    let arpIdx = 0;
    let beat = 0;

    this.introLoop = new Tone.Loop((time) => {
      const sixteenth = beat;

      // Melody: every 8th note
      if (sixteenth % 2 === 0) {
        this.melodySynth.triggerAttackRelease(
          melody[melIdx % melody.length], '16n', time,
        );
        melIdx++;
      }

      // Bass: every 4 beats
      if (sixteenth % 4 === 0) {
        this.bassSynth.triggerAttackRelease(
          bassLine[bassIdx % bassLine.length], '4n', time,
        );
        bassIdx++;
      }

      // Chords: every 8 beats
      if (sixteenth % 8 === 0) {
        this.padSynth.triggerAttackRelease(
          chords[chordIdx % chords.length], '2n', time,
        );
        chordIdx++;
      }

      // Kick: beats 0, 4, 8, 12 (four on floor)
      if (sixteenth % 4 === 0) {
        this.kickSynth.triggerAttackRelease('C1', '8n', time);
      }

      // Snare: beats 4, 12 (backbeat)
      if (sixteenth % 8 === 4) {
        this.snareSynth.triggerAttackRelease('16n', time);
      }

      // Hat: every beat
      this.hatSynth.triggerAttackRelease('32n', time);

      // Casino arp sparkle: every 3 sixteenths for a rushing feel
      if (sixteenth % 3 === 0) {
        this.arpSynth.triggerAttackRelease(
          arp[arpIdx % arp.length], '32n', time,
        );
        arpIdx++;
      }

      beat++;
    }, '16n');

    this.introLoop.start(0);
    Tone.getTransport().start();
    this.playing = 'intro';
  }

  startGameMusic(level = 0): void {
    if (this.audio.muted || !this.initialized) return;
    this.stopAll();

    // BPM scales: 110 at level 0, up to 160 at high levels
    const bpm = Math.min(110 + level * 8, 160);
    Tone.getTransport().bpm.value = bpm;

    const bassNotes = ['C2', 'E2', 'G2', 'C3', 'G2', 'E2', 'F2', 'G2'];
    let bassIdx = 0;
    let beat = 0;

    this.gameLoop = new Tone.Loop((time) => {
      // Punchy kick on beats
      if (beat % 4 === 0) {
        this.kickSynth.triggerAttackRelease('C1', '8n', time);
      }

      // Off-beat hat
      if (beat % 2 === 1) {
        this.hatSynth.triggerAttackRelease('32n', time);
      }

      // Snare backbeat
      if (beat % 8 === 4) {
        this.snareSynth.triggerAttackRelease('16n', time);
      }

      // Rolling bass
      if (beat % 4 === 0) {
        this.bassSynth.triggerAttackRelease(
          bassNotes[bassIdx % bassNotes.length], '8n', time,
        );
        bassIdx++;
      }

      // Subtle arp every 6 beats for casino feel
      if (beat % 6 === 0) {
        const arpNote = ['C5', 'E5', 'G5'][beat % 3];
        this.arpSynth.triggerAttackRelease(arpNote, '32n', time);
      }

      beat++;
    }, '16n');

    this.gameLoop.start(0);
    Tone.getTransport().start();
    this.playing = 'game';
  }

  updateBPM(level: number): void {
    if (this.playing !== 'game') return;
    const bpm = Math.min(110 + level * 8, 160);
    Tone.getTransport().bpm.rampTo(bpm, 1);
  }

  stopAll(): void {
    Tone.getTransport().stop();
    Tone.getTransport().cancel();
    if (this.introLoop) {
      this.introLoop.stop();
      this.introLoop.dispose();
      this.introLoop = null;
    }
    if (this.gameLoop) {
      this.gameLoop.stop();
      this.gameLoop.dispose();
      this.gameLoop = null;
    }
    this.playing = 'none';
  }

  get isPlaying(): string {
    return this.playing;
  }
}
