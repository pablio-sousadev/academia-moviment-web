import React from 'react';
import { Clock, MapPin, MessageCircle, ChevronDown, ArrowUpRight } from 'lucide-react';
import { ACADEMIA_DATA, buildWhatsAppUrl } from '@/data/academia';
import { Reveal, StaggerItem } from './MotionPrimitives';

export function HorariosLocalizacaoSection() {
  const { horarios, endereco, faq } = ACADEMIA_DATA;
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de falar com a recepção da MVT Moviment sobre horários e matrícula.'
  );

  return (
    <section
      id="horarios"
      className="overflow-x-clip bg-obsidian-900 py-16 text-ink-light sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Bloco Horários e Localização */}
          <Reveal className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-obsidian-950">
              {/* Faixa superior inspirada no destaque oficial de horários da MVT */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-crimson px-6 py-5 text-ink-light">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink-light">
                    Funcionamento Oficial
                  </p>
                  <h2 className="mt-1 font-display text-[clamp(2.25rem,4vw,3.1rem)] font-black uppercase leading-none tracking-tight text-ink-light">
                    Horários da MVT Moviment
                  </h2>
                </div>
                <Clock className="h-8 w-8 text-ink-light" aria-hidden="true" />
              </div>

              <div className="divide-y divide-white/10 px-6 py-2">
                {horarios.map((bloco) => (
                  <div
                    key={bloco.dias}
                    className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-ink-light sm:text-2xl">
                        {bloco.dias}
                      </h3>
                      {bloco.observacao && (
                        <p className="text-xs text-ink-light-muted">{bloco.observacao}</p>
                      )}
                    </div>
                    <div className="flex flex-col items-start sm:items-end">
                      {bloco.horarios.map((faixa) => (
                        <span
                          key={faixa}
                          className="font-display text-xl font-black uppercase tracking-tight text-crimson-bright tabular-nums sm:text-2xl"
                        >
                          {faixa}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Endereço e rotas */}
              <div className="border-t border-white/10 bg-obsidian-900/60 p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-crimson-bright" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-light-muted">
                      Localização
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink-light">
                      {endereco.completo}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={endereco.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded border border-white/35 bg-transparent px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-ink-light transition-colors hover:border-white/70 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950 sm:text-sm"
                  >
                    <span>Ver rota no mapa</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded bg-crimson px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-ink-light transition-colors hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Chamar no WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bloco Perguntas Frequentes */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-crimson-bright">
              Dúvidas Frequentes
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.1rem)] font-black uppercase leading-[0.94] tracking-tight text-ink-light">
              Dúvidas sobre treinos e planos.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-light-muted sm:text-base">
              Respostas rápidas sobre aula experimental, horários de fim de semana e convênios.
            </p>

            <div className="mt-7 space-y-3">
              {faq.map((item, idx) => (
                <StaggerItem key={item.pergunta} index={idx}>
                  <details className="group rounded-lg border border-white/10 bg-obsidian-950/90 transition-colors open:border-crimson/60">
                    <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-5 py-3.5 text-sm font-semibold text-ink-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950 sm:text-base [&::-webkit-details-marker]:hidden">
                      <span>{item.pergunta}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-ink-light-muted transition-transform duration-200 group-open:rotate-180 group-open:text-crimson-bright"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="faq-answer">
                      <div className="faq-answer-inner">
                        <p className="border-t border-white/10 px-5 pb-4 pt-3 text-sm leading-relaxed text-ink-light-muted">
                          {item.resposta}
                        </p>
                      </div>
                    </div>
                  </details>
                </StaggerItem>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
