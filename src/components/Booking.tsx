import { House, MessageCircle, Store } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { WHATSAPP_DOMICILIO_URL, WHATSAPP_PRESENCIAL_URL } from '@/lib/contact';

interface BookingOption {
  icon: LucideIcon;
  title: string;
  description: string;
  featured?: boolean;
  href: string;
}

const BOOKING_OPTIONS: BookingOption[] = [
  {
    icon: Store,
    title: 'Agendamento Presencial',
    description: 'Venha até à barbearia e escolha o horário que lhe for mais conveniente para o seu corte.',
    href: WHATSAPP_PRESENCIAL_URL,
  },
  {
    icon: House,
    title: 'Agendamento ao Domicílio',
    description: 'Levamos o nosso serviço até si, com o mesmo cuidado e profissionalismo da barbearia.',
    featured: true,
    href: WHATSAPP_DOMICILIO_URL,
  },
];

export default function Booking() {
  return (
    <section id="agendamento" className="relative overflow-hidden bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900 py-16 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">Agendamento</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.2] text-ink-50 sm:text-5xl">
            Marque o seu corte em poucos segundos
          </h2>
          <p className="mt-6 text-base leading-normal text-ink-300">
            Escolha a forma que prefere. Ao clicar, abre-se o WhatsApp com a mensagem já preenchida.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-2">
          {BOOKING_OPTIONS.map((option, index) => (
            <Reveal key={option.title} delay={index * 150} className="h-full">
              <article className={`group relative flex h-full flex-col overflow-hidden rounded-sm border bg-gradient-to-br from-forest-900 to-ink-900 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-400/80 hover:shadow-2xl hover:shadow-black/60 sm:p-10 ${option.featured ? 'border-gold-400/70 shadow-xl shadow-gold-900/30' : 'border-gold-700/50'}`}>
                {option.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-900">
                    Serviço ao domicílio
                  </span>
                )}
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/50 bg-ink-900/60 text-gold-300 transition-transform duration-500 group-hover:scale-110">
                  <option.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-8 font-display text-2xl font-bold uppercase tracking-wide text-gold-100 sm:text-3xl">
                  {option.title}
                </h3>
                <p className="mt-4 flex-1 text-base leading-normal text-ink-300">{option.description}</p>
                <a
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-[3.5rem] items-center justify-center gap-2 rounded-full bg-gold-400 px-7 py-4 text-sm font-semibold uppercase tracking-wider text-ink-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-xl hover:shadow-gold-500/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  Agendar pelo WhatsApp
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
