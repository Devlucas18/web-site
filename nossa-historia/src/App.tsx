import { FaVolumeMute, FaVolumeUp } from 'react-icons/fa';
import { Album } from './album/Album';
import { album, memories } from './content/album';
import { useSoundtrack } from './hooks/useSoundtrack';

export function App() {
  const soundtrack = useSoundtrack(album.soundtrack.volume);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="site-brand" href={import.meta.env.BASE_URL}>
          nós dois<span> ♡</span>
        </a>
        <button
          type="button"
          className="sound-button"
          onClick={soundtrack.toggle}
          aria-label={soundtrack.enabled ? 'Desligar música' : 'Reproduzir música'}
        >
          {soundtrack.enabled ? <FaVolumeUp /> : <FaVolumeMute />}
        </button>
      </header>

      <main className="site-main">
        <Album
          memories={memories}
          title={album.title}
          couple={album.couple}
          slideDurationMs={album.slideDurationMs}
          onStart={soundtrack.start}
          onRestart={soundtrack.restart}
        />
      </main>

      <footer className="site-footer">{album.couple}</footer>
      {soundtrack.failed && (
        <p role="status" className="sound-error">
          Toque no som para tentar a música novamente.
        </p>
      )}
      <audio
        ref={soundtrack.audioRef}
        src={`${import.meta.env.BASE_URL}audio/${album.soundtrack.file}`}
        preload="none"
        loop
      />
    </div>
  );
}
