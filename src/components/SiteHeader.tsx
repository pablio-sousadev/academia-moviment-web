'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ACADEMIA_DATA, buildWhatsAppUrl } from '@/data/academia';
import { EASE_EXPO } from './MotionPrimitives';
import { MovimentMark } from './MovimentMark';

const NAV_LINKS = [
  { href: '#cardio-matrix', label: 'Cardio Matrix' },
  { href: '#estrutura', label: 'Estrutura' },
  { href: '#planos', label: 'Planos' },
  { href: '#horarios', label: 'Horários' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(ACADEMIA_DATA.hero.ctaPrincipalMensagem);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const barTransition = {
    duration: shouldReduceMotion ? 0 : 0.22,
    ease: EASE_EXPO,
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian-950/95 backdrop-blur-md">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-crimson focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-light focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-obsidian-950"
      >
        Ir para o conteúdo principal
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#topo"
          aria-label="MVT Moviment, página inicial"
          className="inline-flex min-h-[44px] items-center rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
        >
          <MovimentMark variant="dark" />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded px-1.5 py-2 text-sm font-medium text-ink-light-muted transition-colors hover:text-ink-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded bg-crimson px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink-light transition-colors hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950 sm:text-sm"
          >
            <span>Aula grátis</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <motion.button
            type="button"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-white/15 text-ink-light transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950 md:hidden"
          >
            <span
              className="relative flex h-4 w-5 flex-col items-center justify-center"
              aria-hidden="true"
            >
              <motion.span
                initial={false}
                animate={menuOpen ? { y: 0, rotate: 45 } : { y: -6, rotate: 0 }}
                transition={barTransition}
                className="absolute h-[2px] w-5 rounded-full bg-current"
              />
              <motion.span
                initial={false}
                animate={
                  menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }
                }
                transition={barTransition}
                className="absolute h-[2px] w-5 rounded-full bg-current"
              />
              <motion.span
                initial={false}
                animate={menuOpen ? { y: 0, rotate: -45 } : { y: 6, rotate: 0 }}
                transition={barTransition}
                className="absolute h-[2px] w-5 rounded-full bg-current"
              />
            </span>
          </motion.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Menu móvel"
            initial={
              shouldReduceMotion ? false : { gridTemplateRows: '0fr', opacity: 0 }
            }
            animate={{ gridTemplateRows: '1fr', opacity: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { gridTemplateRows: '0fr', opacity: 0 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.28,
              ease: EASE_EXPO,
            }}
            className="grid border-t border-white/10 bg-obsidian-950 md:hidden"
          >
            <div className="overflow-hidden">
              <ul className="flex flex-col gap-1 px-4 pb-5 pt-3">
                {NAV_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.2,
                      delay: shouldReduceMotion ? 0 : idx * 0.035,
                      ease: EASE_EXPO,
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded px-3 py-2 text-base font-medium text-ink-light transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-ink-light-muted"
                        aria-hidden="true"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
