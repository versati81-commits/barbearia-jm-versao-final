import { Scissors } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Agendamento', href: '#agendamento' },
  { label: 'Contactos', href: '#contactos' },
];

export default function Footer() {
  return (
    <footer className="border-t border-gold-900/50 bg-ink-900 py-10 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 sm:gap-8 sm:px-8 md:flex-row md:justify-between">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Voltar ao início">
          <img src="/logo_jm.png" alt="Logotipo da Barbearia JM" className="h-14 w-auto" />
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3" aria-label="Rodapé">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-ink-300 transition-colors hover:text-gold-300">
              {link.label}
            </a>
          ))}
        </nav>

        <p className="flex max-w-full flex-wrap items-center justify-center gap-2 text-center text-xs tracking-wide text-ink-400">
          <Scissors className="h-3.5 w-3.5 text-gold-500" />
          © {new Date().getFullYear()} Barbearia JM do Dangereux. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
