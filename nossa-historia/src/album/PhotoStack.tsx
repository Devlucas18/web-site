import type { SyntheticEvent } from 'react';
import type { Memory } from '../content/album';

interface PhotoStackProps {
  memories: readonly Memory[];
  currentIndex: number;
  skipTransition: boolean;
}

const fallbackPhoto = `${import.meta.env.BASE_URL}assets/fallback.svg`;

function photoPosition(index: number, currentIndex: number, total: number) {
  if (index === currentIndex) return 'current';
  if (index === (currentIndex - 1 + total) % total) return 'previous';
  if (index === (currentIndex + 1) % total) return 'next';
  return 'hidden';
}

function showFallbackPhoto(event: SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  if (image.getAttribute('src') !== fallbackPhoto) {
    image.src = fallbackPhoto;
  }
}

export function PhotoStack({ memories, currentIndex, skipTransition }: PhotoStackProps) {
  return (
    <div className="album-photos" data-skip-transition={skipTransition}>
      {memories.map((memory, index) => {
        const position = photoPosition(index, currentIndex, memories.length);
        const isCurrent = position === 'current';

        return (
          <img
            key={`${index}:${memory.photo}`}
            className="album-photo"
            data-position={position}
            src={`${import.meta.env.BASE_URL}fotos/${memory.photo}`}
            alt={isCurrent ? memory.alt || memory.label : ''}
            aria-hidden={!isCurrent}
            onError={showFallbackPhoto}
          />
        );
      })}
    </div>
  );
}
