'use client';

import React, { useCallback } from 'react';
import { ChevronLeft, ChevronRight, Dumbbell, Activity, Users } from 'lucide-react';
import { ACADEMIA_DATA } from '@/data/academia';
import { useMobileAutoCarousel } from '@/lib/useMobileAutoCarousel';
import { Reveal } from './MotionPrimitives';

const PILAR_ICONS = [Dumbbell, Activity, Users];

export function EstruturaBentoSection() {
  const { pilares, ambientes } = ACADEMIA_DATA;

  const getPilarAnnouncement = useCallback(
    (idx: number, total: number) =>
      `Pilar ${idx + 1} de ${total}: ${pilares[idx]?.titulo ?? ''}`,
    [pilares]
  );

  const getFotoAnnouncement = useCallback(
    (idx: number, total: number) =>
      `Ambiente ${idx + 1} de ${total}: ${ambientes[idx]?.titulo ?? ''}`,
    [ambientes]
  );

  const pilaresCarousel = useMobileAutoCarousel({
    itemCount: pilares.length,
    intervalMs: 3400,
    align: 'center',
    getAnnouncement: getPilarAnnouncement,
  });

  const fotosCarousel = useMobileAutoCarousel({
    itemCount: ambientes.length,
    intervalMs: 3800,
    align: 'center',
    getAnnouncement: getFotoAnnouncement,
  });

  return (
    <section
      id="estrutura"
      className="overflow-x-clip bg-obsidian-950 py-16 text-ink-light sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho + 3 Pilares (carrossel automático no mobile < sm, grid no sm+) */}
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-crimson-bright">
              Estrutura e Musculação
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.35rem,4.5vw,3.5rem)] font-black uppercase leading-[0.94] tracking-tight text-ink-light">
              Musculação LionPRO e estrutura completa.
            </h2>
          </Reveal>

          <div
            className="min-w-0 lg:col-span-7"
            {...pilaresCarousel.interactionHandlers}
          >
            <div
              ref={pilaresCarousel.trackRef}
              role="region"
              aria-roledescription="carrossel"
              aria-label="Pilares da MVT Moviment"
              className="moviment-carousel-track -mx-4 gap-3 px-[9vw] py-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:py-0"
            >
              {pilares.map((pilar, idx) => {
                const Icon = PILAR_ICONS[idx % PILAR_ICONS.length];
                const isCentered = idx === pilaresCarousel.activeIndex;
                return (
                  <div
                    key={pilar.numero}
                    ref={(el) => {
                      pilaresCarousel.itemRefs.current[idx] = el;
                    }}
                    className={`w-[82vw] max-w-[310px] shrink-0 snap-center rounded-lg border border-white/10 bg-obsidian-900/70 p-4 transition-[transform,opacity] duration-200 sm:w-auto sm:max-w-none ${
                      isCentered
                        ? 'scale-100 opacity-100'
                        : 'scale-[0.97] opacity-85 sm:scale-100 sm:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-black text-crimson-bright tabular-nums">
                        {pilar.numero}
                      </span>
                      <Icon className="h-4 w-4 text-crimson-bright" aria-hidden="true" />
                    </div>
                    <h3 className="mt-1 font-display text-xl font-extrabold uppercase tracking-wide text-ink-light">
                      {pilar.titulo}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-light-muted">
                      {pilar.descricao}
                    </p>
                  </div>
                );
              })}
            </div>

            <div
              className="mt-3 flex justify-center gap-1.5 sm:hidden"
              aria-hidden="true"
            >
              {pilares.map((pilar, idx) => (
                <button
                  key={pilar.numero}
                  type="button"
                  tabIndex={-1}
                  onClick={() => pilaresCarousel.handleSelect(idx)}
                  className={`h-1.5 rounded-full transition-[width,background-color] ${
                    idx === pilaresCarousel.activeIndex ? 'w-6 bg-crimson' : 'w-2 bg-white/25'
                  }`}
                />
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              {pilaresCarousel.announcement}
            </p>
          </div>
        </div>

        {/* Controles do carrossel de fotos em mobile e tablet (< lg) */}
        <div className="mt-8 flex items-center justify-between lg:hidden">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-light-muted tabular-nums">
            {String(fotosCarousel.activeIndex + 1).padStart(2, '0')} /{' '}
            {String(ambientes.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fotosCarousel.handlePrev}
              aria-label="Foto anterior da estrutura"
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/15 bg-obsidian-900 text-ink-light transition-colors hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={fotosCarousel.handleNext}
              aria-label="Próxima foto da estrutura"
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/15 bg-obsidian-900 text-ink-light transition-colors hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* DOM unificado: Carrossel automático (< lg) + Bento Grid assimétrico (lg+) */}
        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Fotos reais dos ambientes da MVT Moviment"
          {...fotosCarousel.interactionHandlers}
        >
          <div
            ref={fotosCarousel.trackRef}
            className="moviment-carousel-track -mx-4 mt-4 gap-4 px-[8vw] pb-2 sm:-mx-6 sm:px-[19vw] lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-12 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {ambientes.map((item, index) => {
              const spanClass =
                index === 0
                  ? 'lg:col-span-7'
                  : index === 1
                    ? 'lg:col-span-5'
                    : 'lg:col-span-4';

              const isSalao = item.id === 'salao';
              const isCentered = index === fotosCarousel.activeIndex;

              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    fotosCarousel.itemRefs.current[index] = el;
                  }}
                  className={`group w-[84vw] max-w-[360px] shrink-0 snap-center overflow-hidden rounded-lg border border-white/10 bg-obsidian-900 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 sm:w-[62vw] sm:max-w-[460px] lg:w-auto lg:max-w-none ${
                    isCentered
                      ? 'scale-100 opacity-100'
                      : 'scale-[0.97] opacity-85 lg:scale-100 lg:opacity-100'
                  } ${spanClass}`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian-950">
                    <img
                      src={item.imagem}
                      srcSet={
                        isSalao
                          ? '/images/salao-moviment-768.webp 768w, /images/salao-moviment-1440.webp 1440w'
                          : undefined
                      }
                      sizes={isSalao ? '(max-width: 1023px) 84vw, 58vw' : undefined}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: item.objectPosition ?? 'center' }}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 lg:p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-crimson-bright">
                      {item.tag}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-black uppercase leading-tight tracking-tight text-ink-light">
                      {item.titulo}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-light-muted">
                      {item.descricao}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Indicadores em mobile e tablet (< lg) */}
        <div className="mt-3 flex justify-center gap-1.5 lg:hidden" aria-hidden="true">
          {ambientes.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              tabIndex={-1}
              onClick={() => fotosCarousel.handleSelect(idx)}
              className={`h-1.5 rounded-full transition-[width,background-color] ${
                idx === fotosCarousel.activeIndex ? 'w-6 bg-crimson' : 'w-2 bg-white/25'
              }`}
            />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {fotosCarousel.announcement}
        </p>
      </div>
    </section>
  );
}
