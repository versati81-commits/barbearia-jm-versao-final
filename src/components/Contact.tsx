import { MapPin, MessageCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { WHATSAPP_CHAT_URL, WHATSAPP_DISPLAY } from '@/lib/contact';

export default function Contact() {
  return (
    <section id="contactos" className="relative bg-ink-900 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">Contactos</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.2] text-ink-50 sm:text-5xl">
            Estamos a um toque de distância
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-2">
          <Reveal>
            <div className="group flex h-full flex-col rounded-sm border border-ink-700 bg-ink-800/50 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold-600/60 sm:p-10">
              <MessageCircle className="h-8 w-8 text-[#25D366]" />
              <h3 className="mt-6 font-display text-2xl font-semibold text-gold-100">WhatsApp</h3>
              <p className="mt-3 flex-1 text-base leading-normal text-ink-300">
                Tire as suas dúvidas ou peça informações diretamente pelo WhatsApp.
              </p>
              <p className="mt-6 text-lg font-semibold tracking-wide text-ink-50">{WHATSAPP_DISPLAY}</p>
              <a
                href={WHATSAPP_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full border border-gold-300/60 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-gold-100 transition-all duration-300 hover:border-gold-300 hover:bg-gold-400/10 sm:w-fit"
              >
                Enviar mensagem
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="group flex h-full flex-col rounded-sm border border-ink-700 bg-ink-800/50 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold-600/60 sm:p-10">
              <MapPin className="h-8 w-8 text-gold-400" />
              <h3 className="mt-6 font-display text-2xl font-semibold text-gold-100">Localização</h3>
              <p className="mt-3 flex-1 text-base leading-normal text-ink-300">
                Peça-nos a morada exata da barbearia pelo WhatsApp e chegue com facilidade.
              </p>
              <a
                href="https://maps.app.goo.gl/WCc3CEsnugjvTb7ZA"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full border border-gold-300/60 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-gold-100 transition-all duration-300 hover:border-gold-300 hover:bg-gold-400/10 sm:w-fit"
              >
                VER LOCALIZAÇÃO NO GOOGLE MAPS
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
