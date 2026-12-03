import { Award, Gem, Sparkles, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

const PILLARS: Pillar[] = [
  {
    icon: Award,
    title: 'Profissionalismo',
    description: 'Postura, pontualidade e respeito em cada visita.',
  },
  {
    icon: Gem,
    title: 'Qualidade',
    description: 'Produtos e técnicas escolhidos para um acabamento impecável.',
  },
  {
    icon: Users,
    title: 'Atendimento',
    description: 'Ouvimos o que procura e aconselhamos o corte ideal para si.',
  },
  {
    icon: Sparkles,
    title: 'Experiência',
    description: 'Um ambiente acolhedor onde cada visita é um momento de cuidado.',
  },
];

export default function About() {
  return (
    <section id="sobre" className="relative bg-ink-900 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:gap-16 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div className="absolute -bottom-4 -right-4 hidden h-full w-full border border-gold-500/40 sm:block" aria-hidden="true" />
            <img
              src="/images/interior_JM_barbearia.jpg"
              alt="Interior da Barbearia JM do Dangereux com cadeiras de corte e espelhos"
              loading="lazy"
              className="relative aspect-[4/5] w-full object-cover shadow-2xl shadow-black/60 sm:aspect-[5/4]"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">Sobre Nós</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.2] text-ink-50 sm:text-5xl">
              Uma barbearia feita para quem valoriza o detalhe
            </h2>
            <p className="mt-6 text-base leading-normal text-ink-300 sm:text-lg">
              A Barbearia JM do Dangereux é um espaço dedicado ao cuidado masculino. Cada corte é pensado para
              realçar o estilo e a personalidade de quem se senta na cadeira, com técnica, paciência e atenção aos
              pormenores.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 120}>
                <div className="group h-full rounded-sm border border-ink-700 bg-ink-800/50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold-600/60 hover:bg-ink-800">
                  <pillar.icon className="h-6 w-6 text-gold-400 transition-transform duration-500 group-hover:scale-110" />
                  <h3 className="mt-4 text-base font-semibold text-ink-50">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-normal text-ink-300">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
