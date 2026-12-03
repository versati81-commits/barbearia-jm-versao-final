import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '@/data/gallery';

interface GalleryLightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function GalleryLightbox({ items, index, onClose, onNavigate }: GalleryLightboxProps) {
  const item = items[index];
  const total = items.length;

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((index + 1) % total);
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + total) % total);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [index, total, onClose, onNavigate]);

  return (
    <div
      className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 rounded-full border border-gold-700/60 p-2 text-gold-200 transition-colors hover:bg-gold-400/10"
        aria-label="Fechar"
      >
        <X className="h-6 w-6" />
      </button>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate((index - 1 + total) % total);
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-gold-700/60 p-2 text-gold-200 transition-colors hover:bg-gold-400/10 sm:left-6"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate((index + 1) % total);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-gold-700/60 p-2 text-gold-200 transition-colors hover:bg-gold-400/10 sm:right-6"
            aria-label="Foto seguinte"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <figure className="flex max-h-full w-full max-w-4xl flex-col items-center" onClick={(event) => event.stopPropagation()}>
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          className="max-h-[80vh] w-auto max-w-full animate-fade-in object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-sm tracking-wide text-ink-200">
          {item.caption} <span className="text-gold-400">· {index + 1} / {total}</span>
        </figcaption>
      </figure>
    </div>
  );
}
