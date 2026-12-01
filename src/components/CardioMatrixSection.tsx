'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Check, ArrowUpRight } from 'lucide-react';
import { ACADEMIA_DATA, buildWhatsAppUrl } from '@/data/academia';
import { EASE_EXPO, Reveal, StaggerItem } from './MotionPrimitives';

export function CardioMatrixSection() {
  const { cardioMatrix } = ACADEMIA_DATA;
  const [ativoId, setAtivoId] = useState<'esteiras' | 'elipticos' | 'bikes'>('esteiras');
  const [isAutoStopped, setIsAutoStopped] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const interactiveRef = useRef<HTMLDivElement>(null);
  const autoCountRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const ativo =
    cardioMatrix.equipamentos.find((e) => e.id === ativoId) ??
    cardioMatrix.equipamentos[0];

  const whatsappCardio = buildWhatsAppUrl(
    'Olá! Quero agendar minha aula experimental para testar a área cardio Matrix da MVT Moviment.'
  );

  // Track section visibility for silent tab rotation
  useEffect(() => {
    const el = interactiveRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Silent auto-rotation across Matrix machines (max 2 cycles = 6 advances, stops forever on click)
  useEffect(() => {
    if (shouldReduceMotion || isAutoStopped || isInteracting || !isInView) return;

    const maxSteps = cardioMatrix.equipamentos.length * 2;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      if (autoCountRef.current >= maxSteps) {
        setIsAutoStopped(true);
        return;
      }
      autoCountRef.current += 1;
      setAtivoId((prev) => {
        const currentIdx = cardioMatrix.equipamentos.findIndex((e) => e.id === prev);
        const nextIdx = (currentIdx + 1) % cardioMatrix.equipamentos.length;
        return cardioMatrix.equipamentos[nextIdx].id;
      });
    }, 4200);

    return () => window.clearInterval(timer);
  }, [
    cardioMatrix.equipamentos,
    isAutoStopped,
    isInView,
    isInteracting,
    shouldReduceMotion,
  ]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleSelectEquip = (id: 'esteiras' | 'elipticos' | 'bikes') => {
    setIsAutoStopped(true);
    setAtivoId(id);
  };

  const pauseHover = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsInteracting(true);
  };

  const resumeHover = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 3500);
  };

  return (
    <section
      id="cardio-matrix"
      className="overflow-x-clip bg-stone-50 py-16 text-ink sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Coluna Editorial Esquerda */}
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-crimson-deep">
              Padrão Nacional de Equipamentos
            </p>

            <h2 className="mt-3 font-display text-[clamp(2.35rem,4.5vw,3.5rem)] font-black uppercase leading-[0.94] tracking-tight text-ink">
              {cardioMatrix.titulo}
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
              {cardioMatrix.subtitulo}
            </p>

            {/* Benefícios biomecânicos com entrada escalonada */}
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {cardioMatrix.beneficios.map((item, idx) => (
                <StaggerItem key={item} index={idx}>
                  <li className="flex items-center gap-3 rounded-md border border-stone-200 bg-stone-100/70 px-3.5 py-2.5 text-sm font-medium text-ink">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-crimson text-ink-light">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                </StaggerItem>
              ))}
            </ul>

            <div className="mt-7">
              <motion.a
                whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                href={whatsappCardio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded border border-obsidian-950/35 bg-transparent px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-obsidian-950 hover:text-ink-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 sm:text-sm"
              >
                <span>Testar equipamentos na aula grátis</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>
          </Reveal>

          {/* Coluna Interativa Direita: Seletor Matrix + Galeria */}
          <div
            ref={interactiveRef}
            onMouseEnter={pauseHover}
            onMouseLeave={resumeHover}
            onFocusCapture={pauseHover}
            onBlurCapture={resumeHover}
            className="min-w-0 lg:col-span-7"
          >
            {/* Tabs com layoutId deslizante */}
            <div
              role="tablist"
              aria-label="Equipamentos da linha Matrix"
              className="scroll-mt-24 inline-flex w-full rounded-lg border border-stone-200 bg-stone-100 p-1 sm:w-auto"
            >
              {cardioMatrix.equipamentos.map((equip) => {
                const isSelected = equip.id === ativoId;
                return (
                  <button
                    key={equip.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`panel-${equip.id}`}
                    onClick={() => handleSelectEquip(equip.id)}
                    className={`relative min-h-[44px] flex-1 rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-stone-100 sm:flex-initial sm:px-5 sm:text-sm ${
                      isSelected ? 'text-ink-light' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="matrixTabIndicator"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-md bg-obsidian-950"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{equip.nome.replace(' Matrix', '')}</span>
                  </button>
                );
              })}
            </div>

            {/* Painel principal + miniaturas clicáveis */}
            <div
              id={`panel-${ativo.id}`}
              role="tabpanel"
              className="mt-4 grid gap-4 sm:grid-cols-12"
            >
              <div className="relative overflow-hidden rounded-lg bg-obsidian-950 sm:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={ativo.id}
                    initial={shouldReduceMotion ? false : { opacity: 0.4, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.4 }}
                    transition={{ duration: 0.28, ease: EASE_EXPO }}
                    className="relative aspect-[4/4.3] w-full sm:aspect-[4/4.2]"
                  >
                    <img
                      src={ativo.imagem}
                      alt={ativo.alt}
                      width={ativo.width}
                      height={ativo.height}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover ${
                        ativo.id === 'bikes' ? 'object-top' : 'object-center'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/75 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-ink-light sm:p-6">
                      <span className="inline-block rounded bg-crimson px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-light">
                        {ativo.categoria}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-black uppercase leading-none tracking-tight sm:text-[1.75rem]">
                        {ativo.nome}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-light">
                        {ativo.detalhe}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mini cards laterais para acesso rápido */}
              <div className="grid grid-cols-3 gap-2.5 sm:col-span-4 sm:grid-cols-1">
                {cardioMatrix.equipamentos.map((item) => {
                  const isCurrent = item.id === ativoId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectEquip(item.id)}
                      className={`group flex flex-col overflow-hidden rounded-lg border text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 ${
                        isCurrent
                          ? 'border-crimson bg-obsidian-950 text-ink-light'
                          : 'border-stone-200 bg-stone-100 text-ink hover:border-obsidian-700'
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
                        <img
                          src={item.thumbImagem}
                          alt={item.alt}
                          width={item.thumbWidth}
                          height={item.thumbHeight}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="p-2.5 sm:p-3">
                        <p className="font-display text-base font-extrabold uppercase leading-tight tracking-wide sm:text-lg">
                          {item.nome}
                        </p>
                        <p
                          className={`mt-0.5 hidden text-xs leading-snug sm:block ${
                            isCurrent ? 'text-ink-light-muted' : 'text-ink-muted'
                          }`}
                        >
                          {item.resumo}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
