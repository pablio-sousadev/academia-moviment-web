'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, MapPin, Clock } from 'lucide-react';
import { ACADEMIA_DATA, buildWhatsAppUrl } from '@/data/academia';
import { EASE_EXPO } from './MotionPrimitives';

const HERO_HIGHLIGHTS = [
  'Planos anuais a partir de R$ 89,99/mês',
  'Primeira aula experimental grátis',
  'Área cardio padrão nacional Matrix',
  'Musculação completa linha LionPRO',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { hero, endereco, horarios } = ACADEMIA_DATA;
  const whatsappUrl = buildWhatsAppUrl(hero.ctaPrincipalMensagem);

  const [highlightIdx, setHighlightIdx] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [isHighlightPaused, setIsHighlightPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '7%']);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !isInView || isHighlightPaused) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setHighlightIdx((prev) => (prev + 1) % HERO_HIGHLIGHTS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isHighlightPaused, isInView, shouldReduceMotion]);

  const activeHighlight = HERO_HIGHLIGHTS[highlightIdx] ?? HERO_HIGHLIGHTS[0];

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[calc(100svh-4rem)] min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-hidden bg-obsidian-950"
    >
      {/* Background image (LCP candidate) with subtle scroll parallax */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: photoY, scale: photoScale }}
          className="h-full w-full will-change-transform"
        >
          <img
            src={hero.imagem}
            srcSet={`${hero.imagemMobile} 768w, ${hero.imagem} 1440w`}
            sizes="100vw"
            alt={hero.imagemAlt}
            width={hero.imagemWidth}
            height={hero.imagemHeight}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center sm:object-[center_42%]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian-950 via-obsidian-950/85 to-obsidian-950/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-obsidian-950/50"
        />
      </div>

      {/* Main asymmetric hero content */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-10 pt-14 sm:px-6 md:py-20 lg:px-8">
        <div className="max-w-2xl">
          <motion.p
            data-motion-reveal=""
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0, ease: EASE_EXPO }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-ink-light-muted"
          >
            <span className="inline-block h-1.5 w-6 bg-crimson" aria-hidden="true" />
            <span>{hero.kicker}</span>
          </motion.p>

          <motion.h1
            data-motion-reveal=""
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.06, ease: EASE_EXPO }}
            className="mt-4 font-display uppercase text-ink-light"
          >
            <span className="mb-1.5 block font-sans text-xs font-bold tracking-[0.2em] text-ink-light sm:text-sm">
              Academia de Musculação e Cardio
            </span>
            <span className="block text-[clamp(3.35rem,9vw,6.25rem)] font-black leading-[0.88] tracking-tight">
              {hero.headlineParte1}
              <br />
              <span className="text-crimson-bright">{hero.headlineParte2}</span>
            </span>
          </motion.h1>

          <motion.p
            data-motion-reveal=""
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.13, ease: EASE_EXPO }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ink-light-muted sm:text-lg"
          >
            {hero.subtitulo}
          </motion.p>

          {/* Faixa cinética rotativa da MVT */}
          <motion.div
            data-motion-reveal=""
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.2, ease: EASE_EXPO }}
            className="mt-5"
          >
            <button
              type="button"
              onClick={() =>
                setHighlightIdx((prev) => (prev + 1) % HERO_HIGHLIGHTS.length)
              }
              onMouseEnter={() => setIsHighlightPaused(true)}
              onMouseLeave={() => setIsHighlightPaused(false)}
              onFocus={() => setIsHighlightPaused(true)}
              onBlur={() => setIsHighlightPaused(false)}
              aria-label={`Destaque atual: ${activeHighlight}. Clique para alternar`}
              className="inline-flex min-h-[44px] max-w-full items-center gap-3 rounded border border-white/15 bg-obsidian-900/90 px-3.5 py-2 text-left text-xs font-semibold tracking-wide text-ink-light transition-colors hover:border-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950 sm:text-sm"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-crimson-bright"
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeHighlight}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_EXPO }}
                    className="block truncate tabular-nums"
                  >
                    {activeHighlight}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span
                className="hidden shrink-0 items-center gap-1 pl-1 sm:inline-flex"
                aria-hidden="true"
              >
                {HERO_HIGHLIGHTS.map((item, idx) => (
                  <span
                    key={item}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                      idx === highlightIdx ? 'w-4 bg-crimson-bright' : 'w-1.5 bg-white/25'
                    }`}
                  />
                ))}
              </span>
            </button>
          </motion.div>

          <motion.div
            data-motion-reveal=""
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.26, ease: EASE_EXPO }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <motion.a
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-crimson px-6 py-3 text-sm font-bold uppercase tracking-wider text-ink-light transition-colors hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              <span>{hero.ctaPrincipal}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              href="#planos"
              className="inline-flex min-h-[48px] items-center justify-center rounded border border-white/35 bg-transparent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ink-light transition-colors hover:border-white/70 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              {hero.ctaSecundario}
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Bottom factual strip */}
      <div className="border-t border-white/10 bg-obsidian-950/90 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 py-4 text-xs text-ink-light-muted sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-crimson-bright" aria-hidden="true" />
            <span className="tabular-nums">
              <strong className="font-semibold text-ink-light">Seg a Sex:</strong>{' '}
              {horarios[0].horarios[0]}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-saddle" aria-hidden="true" />
            <span className="tabular-nums">
              <strong className="font-semibold text-ink-light">Sáb:</strong>{' '}
              08h às 12h · 16h às 20h{' '}
              <span className="text-white/30">|</span>{' '}
              <strong className="font-semibold text-ink-light">Dom/Fer:</strong> 09h às 13h
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:col-span-2 lg:col-span-1 lg:justify-end">
            <MapPin className="h-4 w-4 shrink-0 text-crimson-bright" aria-hidden="true" />
            <span>{endereco.completo}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
