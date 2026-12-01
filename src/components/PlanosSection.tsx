'use client';

import React, { useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, ArrowUpRight, Sparkles, Award, Building2 } from 'lucide-react';
import { ACADEMIA_DATA, buildWhatsAppUrl } from '@/data/academia';
import { useMobileAutoCarousel } from '@/lib/useMobileAutoCarousel';
import { EASE_EXPO, Reveal } from './MotionPrimitives';

const PLANO_ICONS: Record<string, typeof Sparkles> = {
  experimental: Sparkles,
  anual: Award,
  flexivel: Building2,
};

export function PlanosSection() {
  const { planos } = ACADEMIA_DATA;
  const shouldReduceMotion = useReducedMotion();
  const anualIndex = Math.max(
    0,
    planos.findIndex((p) => p.destaque)
  );

  const getPlanAnnouncement = useCallback(
    (idx: number, total: number) =>
      `Plano ${idx + 1} de ${total}: ${planos[idx]?.nome ?? ''}`,
    [planos]
  );

  const plansCarousel = useMobileAutoCarousel({
    itemCount: planos.length,
    initialIndex: anualIndex,
    intervalMs: 4400,
    align: 'center',
    getAnnouncement: getPlanAnnouncement,
  });

  return (
    <section
      id="planos"
      className="overflow-x-clip bg-stone-100 py-16 text-ink sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-crimson-deep">
              Matrícula e Aula Grátis
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.35rem,4.5vw,3.5rem)] font-black uppercase leading-[0.94] tracking-tight text-ink">
              Planos e aula experimental.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Teste a academia de graça no seu primeiro treino ou garanta o plano anual a partir de{' '}
            <strong className="font-semibold text-ink tabular-nums">R$ 89,99/mês</strong>.
          </p>
        </Reveal>

        {/* Barra seletora deslizante sincronizada em mobile e tablet (< lg) */}
        <div
          className="mt-6 flex rounded-lg border border-stone-200 bg-stone-50 p-1 lg:hidden"
          {...plansCarousel.interactionHandlers}
        >
          {planos.map((plano, idx) => {
            const active = plansCarousel.activeIndex === idx;
            return (
              <button
                key={plano.id}
                type="button"
                onClick={() => plansCarousel.handleSelect(idx)}
                className={`relative min-h-[44px] flex-1 rounded-md px-2 py-2 text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 ${
                  active ? 'text-ink-light' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="planoMobileTab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: EASE_EXPO }
                    }
                    className="absolute inset-0 rounded-md bg-obsidian-950"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  {plano.id === 'experimental'
                    ? 'Grátis'
                    : plano.id === 'anual'
                      ? 'Anual'
                      : 'Wellhub'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Carrossel Horizontal Automático (< lg) / Grid 3 colunas (lg+) */}
        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Opções de planos e aula experimental"
          {...plansCarousel.interactionHandlers}
        >
          <div
            ref={plansCarousel.trackRef}
            className="moviment-carousel-track -mx-4 mt-6 gap-4 px-[7vw] pb-4 sm:-mx-6 sm:px-[17vw] lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {planos.map((plano, idx) => {
              const isFeatured = Boolean(plano.destaque);
              const ctaUrl = buildWhatsAppUrl(plano.whatsappMensagem);
              const CardIcon = PLANO_ICONS[plano.id] ?? Sparkles;
              const isCentered = idx === plansCarousel.activeIndex;

              return (
                <article
                  key={plano.id}
                  ref={(el) => {
                    plansCarousel.itemRefs.current[idx] = el;
                  }}
                  className={`flex w-[86vw] max-w-[360px] shrink-0 snap-center flex-col justify-between rounded-xl border p-6 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 sm:w-[66vw] sm:max-w-[440px] lg:w-auto lg:max-w-none ${
                    isCentered
                      ? 'scale-100 opacity-100'
                      : 'scale-[0.97] opacity-85 lg:scale-100 lg:opacity-100'
                  } ${
                    isFeatured
                      ? 'border-obsidian-800 bg-obsidian-950 text-ink-light shadow-xl lg:-translate-y-2 lg:hover:-translate-y-2.5'
                      : 'border-stone-200 bg-stone-50 text-ink'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CardIcon
                          className={`h-5 w-5 shrink-0 ${
                            isFeatured ? 'text-crimson-bright' : 'text-crimson-deep'
                          }`}
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-2xl font-black uppercase tracking-tight">
                          {plano.nome}
                        </h3>
                      </div>
                      {plano.badge && (
                        <span
                          className={`rounded px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                            isFeatured
                              ? 'bg-crimson text-ink-light'
                              : 'bg-stone-200 text-ink'
                          }`}
                        >
                          {plano.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 border-b border-current/10 pb-5">
                      <p
                        className={`text-xs font-semibold uppercase tracking-wider ${
                          isFeatured ? 'text-ink-light-muted' : 'text-ink-muted'
                        }`}
                      >
                        {plano.periodo}
                      </p>
                      <p className="mt-1 font-display text-4xl font-black uppercase tracking-tight tabular-nums sm:text-5xl">
                        {plano.preco}
                      </p>
                    </div>

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isFeatured ? 'text-ink-light-muted' : 'text-ink-muted'
                      }`}
                    >
                      {plano.descricao}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {plano.destaques.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isFeatured ? 'text-crimson-bright' : 'text-crimson-deep'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.a
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                    href={ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded px-5 py-3 text-center text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-sm ${
                      isFeatured
                        ? 'bg-crimson text-ink-light hover:bg-crimson-hover focus-visible:ring-white focus-visible:ring-offset-obsidian-950'
                        : 'border border-obsidian-950/35 bg-transparent text-ink hover:bg-obsidian-950 hover:text-ink-light focus-visible:ring-crimson focus-visible:ring-offset-stone-50'
                    }`}
                  >
                    <span>{plano.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </motion.a>
                </article>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            {plansCarousel.announcement}
          </p>
        </div>
      </div>
    </section>
  );
}
