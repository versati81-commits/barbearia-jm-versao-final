import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-screen flex-col justify-end overflow-hidden">
      <img
        src="/images/Barbearia_jm_foto_trabalhada_para_capa_do_site.png"
        alt="Os barbeiros da Barbearia JM do Dangereux a cuidar dos clientes"
        className="absolute inset-x-0 top-0 h-auto w-full animate-fade-in sm:inset-0 sm:h-full sm:object-cover"
        style={{ objectPosition: 'center 35%' }}
      />
      <div className="absolute inset-x-0 top-0 h-[80vw] bg-gradient-to-b from-ink-900/20 via-transparent to-ink-900 sm:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-ink-900/85 via-ink-900/40 to-transparent sm:block" />
      <div className="absolute inset-0 hidden bg-gradient-to-t from-ink-900/80 via-transparent to-ink-900/30 sm:block" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-[calc(80vw+3rem)] sm:px-8 sm:pb-24 sm:pt-36 lg:pb-32">
        <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.35em] text-gold-300">
          Barbearia masculina de referência
        </p>

        <h1
          className="mt-6 max-w-3xl animate-fade-up font-display text-4xl font-bold leading-[1.1] text-ink-50 sm:text-6xl lg:text-7xl"
          style={{ animationDelay: '150ms' }}
        >
          Barbearia <span className="gold-text">JM</span>
          <br />
          do Dangereux
        </h1>

        <p
          className="mt-6 max-w-xl animate-fade-up text-base leading-normal text-ink-200 sm:text-lg"
          style={{ animationDelay: '300ms' }}
        >
          Cortes com precisão, estilo com identidade. Cada detalhe pensado para que saia daqui com a confiança que merece.
        </p>

        <div className="mt-10 flex animate-fade-up flex-col gap-4 sm:flex-row" style={{ animationDelay: '450ms' }}>
          <a
            href="#agendamento"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-400 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-ink-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-xl hover:shadow-gold-500/25"
          >
            Agendar Agora
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center justify-center rounded-full border border-gold-300/60 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-gold-100 transition-all duration-300 hover:border-gold-300 hover:bg-gold-400/10"
          >
            Ver Serviços
          </a>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Continuar para Sobre Nós"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-gold-300 transition-colors hover:text-gold-100 sm:block"
      >
        <ChevronDown className="h-7 w-7 animate-scroll-hint" />
      </a>
    </section>
  );
}
