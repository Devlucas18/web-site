import { useCallback, useEffect, useRef, useState } from 'react';

type SoundStatus = 'enabled' | 'muted' | 'failed';

export function useSoundtrack(volume: number) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const playbackRequest = useRef(0);
  const [status, setStatus] = useState<SoundStatus>('enabled');
  const enabled = status === 'enabled';

  const mute = useCallback(() => {
    playbackRequest.current += 1;
    audioRef.current?.pause();
    setStatus(current => current === 'failed' ? current : 'muted');
  }, []);

  useEffect(() => {
    function muteWhenHidden() {
      if (document.hidden) mute();
    }

    document.addEventListener('visibilitychange', muteWhenHidden);
    return () => document.removeEventListener('visibilitychange', muteWhenHidden);
  }, [mute]);

  async function play() {
    const audio = audioRef.current;
    if (!audio) return;

    const request = ++playbackRequest.current;
    setStatus('enabled');
    audio.volume = volume;

    try {
      await audio.play();
    } catch {
      // Uma pausa ou uma nova tentativa pode ter substituído esta reprodução.
      if (request === playbackRequest.current) setStatus('failed');
    }
  }

  function start() {
    if (enabled) void play();
  }

  function restart() {
    if (audioRef.current) audioRef.current.currentTime = 0;
    start();
  }

  function toggle() {
    if (enabled) mute();
    else void play();
  }

  return { audioRef, enabled, failed: status === 'failed', start, restart, toggle };
}
