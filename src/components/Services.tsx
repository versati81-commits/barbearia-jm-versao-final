import { Scissors } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { SERVICES } from '@/data/services';

export default function Services() {
  return (
    <section id="servicos" className="relative overflow-hidden bg-gradient-to-b from-ink-900 via-forest-900/50 to-ink-900 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">Nossos Serviços</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.2] text-ink-50 sm:text-5xl">
            Estilos que definem o seu visual
          </h2>
          <p className="mt-6 text-base leading-normal text-ink-300">
            Da linha mais clássica à mais ousada, cada estilo é executado com técnica e precisão.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <li key={service.name} className="h-full">
              <Reveal delay={(index % 3) * 100} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-gold-900/60 bg-ink-800/60 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-500/70 hover:bg-ink-800 hover:shadow-2xl hover:shadow-black/50 sm:p-7">
                  <div className="flex items-start justify-between">
                    <Scissors className="h-6 w-6 text-gold-400 transition-transform duration-500 group-hover:-rotate-12" />
                    <span className="font-display text-3xl font-bold text-gold-900 transition-colors duration-500 group-hover:text-gold-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-semibold text-gold-100">{service.name}</h3>
                  <p className="mt-3 text-sm leading-normal text-ink-300">{service.description}</p>
                  <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-gold-600 to-gold-300 transition-transform duration-700 group-hover:scale-x-100" aria-hidden="true" />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
