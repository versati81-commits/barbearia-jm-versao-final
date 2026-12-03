
import { useCallback, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import GalleryLightbox from '@/components/GalleryLightbox';
import Reveal from '@/components/Reveal';
import { GALLERY_ITEMS } from '@/data/gallery';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  return (
    <section id="galeria" className="relative bg-ink-900 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">Galeria</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.2] text-ink-50 sm:text-5xl">
            Cortes reais, feitos na nossa barbearia
          </h2>
          <p className="mt-6 text-base leading-normal text-ink-300">
            Veja o resultado do trabalho da equipa e o ambiente onde cada cliente é recebido.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {GALLERY_ITEMS.map((item, index) => (
            <li key={item.src} className="min-w-0">
              <Reveal delay={index * 150}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative block w-full overflow-hidden rounded-md bg-ink-800 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                  aria-label={`Ampliar foto: ${item.caption}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2 sm:p-6">
                    <span className="font-display text-sm font-semibold text-gold-100 sm:text-xl">{item.caption}</span>
                    <span className="hidden h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-gold-300/70 bg-ink-900/60 text-gold-200 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      {activeIndex !== null && (
        <GalleryLightbox
          items={GALLERY_ITEMS}
          index={activeIndex}
          onClose={closeLightbox}
          onNavigate={setActiveIndex}
        />
      )}
    </section>
  );
}
