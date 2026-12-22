import { useEffect, useRef, useState } from 'react';
import { CloudRain, Pause, Play, RotateCcw, Volume2, VolumeX, Wind } from 'lucide-react';

export type VibePreset = 'ocean' | 'matcha' | 'sunset';

interface VibeBarProps {
  vibe: VibePreset;
  onVibeChange: (next: VibePreset) => void;
}

type SoundMode = 'off' | 'rain' | 'breeze' | 'warm';

const VIBE_OPTIONS: Array<{ id: VibePreset; label: string; swatch: string }> = [
  { id: 'ocean', label: 'Ocean', swatch: 'bg-gradient-to-br from-teal-400 to-sky-500' },
  { id: 'matcha', label: 'Matcha', swatch: 'bg-gradient-to-br from-emerald-500 to-lime-400' },
  { id: 'sunset', label: 'Sunset', swatch: 'bg-gradient-to-br from-rose-500 to-amber-400' },
];

const FOCUS_SECONDS = 25 * 60;

export function VibeBar({ vibe, onVibeChange }: VibeBarProps) {
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [soundMode, setSoundMode] = useState<SoundMode>('off');
  const [volume, setVolume] = useState(0.5);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return FOCUS_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    if (gainRef.current) {
      gainRef.current.gain.value = 0.16 * volume;
    }
  }, [volume]);

  const stopSound = () => {
    try {
      sourceRef.current?.stop();
      sourceRef.current?.disconnect();
    } catch {
      // Already stopped
    }
    sourceRef.current = null;
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      void audioCtxRef.current.close();
    }
    audioCtxRef.current = null;
    gainRef.current = null;
  };

  useEffect(() => () => stopSound(), []);

  const toggleSound = (next: SoundMode) => {
    if (soundMode === next || next === 'off') {
      stopSound();
      setSoundMode('off');
      return;
    }

    stopSound();
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      let lastOut = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        if (next === 'rain') {
          data[i] = (lastOut + 0.04 * white) / 1.04;
          lastOut = data[i];
          data[i] *= 2.2;
        } else if (next === 'breeze') {
          data[i] = (lastOut + 0.015 * white) / 1.015;
          lastOut = data[i];
          data[i] *= 3.0;
        } else {
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 2.6;
        }
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = next === 'rain' ? 'bandpass' : 'lowpass';
      filter.frequency.value = next === 'rain' ? 950 : next === 'breeze' ? 360 : 220;
      filter.Q.value = next === 'rain' ? 0.45 : 0.7;

      const gain = ctx.createGain();
      gain.gain.value = 0.16 * volume;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      audioCtxRef.current = ctx;
      gainRef.current = gain;
      sourceRef.current = source;
      setSoundMode(next);
    } catch {
      setSoundMode('off');
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="glass-card mb-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-3">
      {/* Ambient Mood Swatches */}
      <div className="flex items-center gap-2.5">
        <span className="text-xs font-medium text-[var(--ink-muted)]">Vibe</span>
        <div className="flex items-center gap-1">
          {VIBE_OPTIONS.map((opt) => {
            const active = vibe === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onVibeChange(opt.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)] ring-1 ring-[var(--accent)]/40'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${opt.swatch}`} aria-hidden="true" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Soundscape Controls + Live Equalizer Bars */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex h-4 w-5 items-end gap-[2px]" aria-hidden="true">
          <span className={`w-[3px] rounded-full bg-[var(--accent)] ${soundMode !== 'off' ? 'h-full animate-wave-1' : 'h-1.5 opacity-40'}`} />
          <span className={`w-[3px] rounded-full bg-[var(--accent)] ${soundMode !== 'off' ? 'h-full animate-wave-2' : 'h-2.5 opacity-40'}`} />
          <span className={`w-[3px] rounded-full bg-[var(--accent)] ${soundMode !== 'off' ? 'h-full animate-wave-3' : 'h-1.5 opacity-40'}`} />
          <span className={`w-[3px] rounded-full bg-[var(--accent)] ${soundMode !== 'off' ? 'h-full animate-wave-4' : 'h-2 opacity-40'}`} />
        </div>

        <button
          type="button"
          onClick={() => toggleSound('rain')}
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
            soundMode === 'rain'
              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
          }`}
        >
          <CloudRain className="h-3.5 w-3.5" />
          <span>Rain</span>
        </button>
        <button
          type="button"
          onClick={() => toggleSound('breeze')}
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
            soundMode === 'breeze'
              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
          }`}
        >
          <Wind className="h-3.5 w-3.5" />
          <span>Breeze</span>
        </button>
        <button
          type="button"
          onClick={() => toggleSound('warm')}
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
            soundMode === 'warm'
              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
          }`}
        >
          {soundMode === 'off' ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          <span>Lo-Fi Hum</span>
        </button>
        {soundMode !== 'off' && (
          <label className="hidden items-center gap-1.5 pl-1 sm:inline-flex">
            <span className="sr-only">Ambient sound volume</span>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="h-1 w-16 cursor-pointer accent-[var(--accent)]"
            />
          </label>
        )}
      </div>

      {/* Calm Focus Timer */}
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm font-semibold tabular-nums text-[var(--ink-primary)]">
          {mins}:{secs}
        </span>
        <button
          type="button"
          onClick={() => setTimerRunning((r) => !r)}
          aria-label={timerRunning ? 'Pause focus timer' : 'Start focus timer'}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white"
        >
          {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => {
            setTimerRunning(false);
            setSecondsLeft(FOCUS_SECONDS);
          }}
          aria-label="Reset focus timer"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
