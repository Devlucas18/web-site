import { useEffect, useState, type KeyboardEvent } from 'react';
import { FaArrowLeft, FaArrowRight, FaPause, FaPlay, FaRedo } from 'react-icons/fa';
import type { Memory } from '../content/album';
import { PhotoStack } from './PhotoStack';
import './Album.css';

interface AlbumProps {
  memories: readonly Memory[];
  title: string;
  couple: string;
  slideDurationMs: number;
  onStart: () => void;
  onRestart: () => void;
}

type Playback = 'intro' | 'playing' | 'paused' | 'finished';

const playbackButtons = {
  playing: { label: 'Pausar história', Icon: FaPause },
  paused: { label: 'Continuar história', Icon: FaPlay },
  finished: { label: 'Rever história', Icon: FaRedo },
};

export function Album({
  memories,
  title,
  couple,
  slideDurationMs,
  onStart,
  onRestart,
}: AlbumProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playback, setPlayback] = useState<Playback>('intro');
  const [skipTransition, setSkipTransition] = useState(false);

  const lastIndex = memories.length - 1;
  const currentIndex = Math.min(activeIndex, lastIndex);
  const currentMemory = memories[currentIndex];

  useEffect(() => {
    if (playback !== 'playing' || lastIndex < 0) return;

    const timer = window.setTimeout(() => {
      if (currentIndex === lastIndex) {
        setPlayback('finished');
        return;
      }

      setSkipTransition(false);
      setActiveIndex(currentIndex + 1);
    }, slideDurationMs);

    return () => window.clearTimeout(timer);
  }, [currentIndex, lastIndex, playback, slideDurationMs]);

  useEffect(() => {
    function pauseWhenHidden() {
      if (document.hidden) {
        setPlayback(state => state === 'playing' ? 'paused' : state);
      }
    }

    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => document.removeEventListener('visibilitychange', pauseWhenHidden);
  }, []);

  function moveBy(direction: -1 | 1, fromKeyboard: boolean) {
    setSkipTransition(fromKeyboard);
    setActiveIndex(Math.max(0, Math.min(currentIndex + direction, lastIndex)));
    setPlayback(state => state === 'finished' ? 'paused' : state);
  }

  function handleArrowKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    moveBy(event.key === 'ArrowLeft' ? -1 : 1, true);
  }

  function start() {
    setPlayback('playing');
    onStart();
  }

  function togglePlayback() {
    if (playback === 'finished') {
      setActiveIndex(0);
      setPlayback('playing');
      onRestart();
      return;
    }

    setPlayback(playback === 'playing' ? 'paused' : 'playing');
  }

  if (!currentMemory) return null;

  const playbackButton = playback === 'intro' ? null : playbackButtons[playback];

  return (
    <section className="album" aria-label={title} onKeyDown={handleArrowKeys}>
      <PhotoStack
        memories={memories}
        currentIndex={currentIndex}
        skipTransition={skipTransition}
      />

      <div className="album-content">
        <div aria-live="polite">
          {playback === 'intro' && <p className="album-intro-names">{couple}</p>}
          <h1 className="album-title">
            {playback === 'intro' ? title : currentMemory.label}
          </h1>
        </div>

        {playbackButton ? (
          <div className="album-controls">
            <button
              type="button"
              onClick={event => moveBy(-1, event.detail === 0)}
              disabled={currentIndex === 0}
              aria-label="Lembrança anterior"
            >
              <FaArrowLeft />
            </button>
            <button type="button" onClick={togglePlayback} aria-label={playbackButton.label}>
              <playbackButton.Icon />
            </button>
            <button
              type="button"
              onClick={event => moveBy(1, event.detail === 0)}
              disabled={currentIndex === lastIndex}
              aria-label="Próxima lembrança"
            >
              <FaArrowRight />
            </button>
            <span className="album-counter">
              {String(currentIndex + 1).padStart(2, '0')}{' '}
              <span>/ {String(memories.length).padStart(2, '0')}</span>
            </span>
          </div>
        ) : (
          <button type="button" className="album-start" onClick={start}>
            <FaPlay size={12} />
            Rever nossa história
          </button>
        )}
      </div>
    </section>
  );
}
