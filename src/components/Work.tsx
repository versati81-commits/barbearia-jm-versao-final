import { useCallback, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import GalleryLightbox from '@/components/GalleryLightbox';
import Reveal from '@/components/Reveal';
import type { GalleryItem } from '@/data/gallery';

const WORK_ITEMS: GalleryItem[] = [
  {
    src: '/images/colagem_promocional_barbearia_jm.png',
    alt: 'Colagem com cortes e estilos realizados na Barbearia JM do Dangereux',
    caption: 'O Nosso Trabalho',
  },
  {
    src: '/images/IMG-20261202-WA0010.jpg',
    alt: 'Trabalho de manicure com nail art realizado na Barbearia JM do Dangereux',
    caption: 'Manicure com nail art',
  },
  {
    src: '/images/IMG-20261202-WA0015.jpg',
    alt: 'Trabalho de manicure com acabamento elegante realizado na Barbearia JM do Dangereux',
    caption: 'Manicure com acabamento elegante',
  },
];

export default function Work() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  return (
    <section id="trabalho" className="relative overflow-hidden bg-ink-900 py-16 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">O Nosso Trabalho</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.2] text-ink-50 sm:text-5xl">
            Estilo, precisão e qualidade em cada corte
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-6 sm:mt-16">
          {WORK_ITEMS.map((item, index) => (
            <Reveal key={item.src} delay={index * 150} className={index === 0 ? 'col-span-2' : ''}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative block w-full overflow-hidden rounded-sm border border-gold-800/60 bg-ink-800 p-2 text-left shadow-2xl shadow-black/60 transition-all duration-500 hover:border-gold-400/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 sm:p-3"
                aria-label={`Ampliar ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={index === 0 ? 'block h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]' : 'block aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]'}
                />
                <span className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full border border-gold-300/70 bg-ink-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-200 opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 sm:bottom-8 sm:right-8">
                  <Maximize2 className="h-4 w-4" />
                  Ampliar
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <GalleryLightbox items={WORK_ITEMS} index={activeIndex} onClose={closeLightbox} onNavigate={setActiveIndex} />
      )}
    </section>
  );
}
