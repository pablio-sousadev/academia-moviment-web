import React from 'react';
import { Instagram, MessageCircle, MapPin } from 'lucide-react';
import { ACADEMIA_DATA, buildWhatsAppUrl } from '@/data/academia';
import { MovimentMark } from './MovimentMark';

export function SiteFooter() {
  const { marca, endereco } = ACADEMIA_DATA;
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da MVT Moviment e gostaria de mais informações.'
  );

  return (
    <footer className="border-t border-white/10 bg-obsidian-950 py-12 text-ink-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <MovimentMark variant="dark" />
            <p className="mt-3 max-w-sm text-sm text-ink-light-muted">
              {marca.assinatura}: {marca.slogan}
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm text-ink-light-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <a
              href={endereco.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded px-1 transition-colors hover:text-ink-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              <MapPin className="h-4 w-4 shrink-0 text-crimson-bright" aria-hidden="true" />
              <span>{endereco.completo}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded px-1 tabular-nums transition-colors hover:text-ink-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-crimson-bright" aria-hidden="true" />
              <span>{marca.whatsappDisplay}</span>
            </a>

            <a
              href={marca.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded px-1 transition-colors hover:text-ink-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              <Instagram className="h-4 w-4 shrink-0 text-crimson-bright" aria-hidden="true" />
              <span>{marca.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-ink-light-muted">
          <p>
            © {new Date().getFullYear()} {marca.nome} · {marca.cidadeUf}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
