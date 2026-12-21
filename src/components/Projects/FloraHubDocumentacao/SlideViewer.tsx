'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react';
import { slides } from './data';

/**
 * Visualizador dos slides: setas do teclado (← →, Page Up/Down, espaço), tela cheia
 * com F e miniaturas para pular direto a um slide. O número do slide fica na URL (#slide-5).
 */
export default function SlideViewer() {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const total = slides.length;

  const go = useCallback(
    (i: number) => setIndex(Math.max(0, Math.min(total - 1, i))),
    [total],
  );

  // Abre no slide indicado na URL (#slide-5)
  useEffect(() => {
    const m = window.location.hash.match(/^#slide-(\d+)$/);
    if (m) go(Number(m[1]) - 1);
  }, [go]);

  useEffect(() => {
    if (window.location.hash.startsWith('#slide-') || index > 0) {
      history.replaceState(null, '', `#slide-${index + 1}`);
    }
    const thumb = thumbsRef.current?.children[index] as HTMLElement | undefined;
    thumb?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [index]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) stageRef.current?.requestFullscreen?.();
    else document.exitFullscreen?.();
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'VIDEO') return;
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        setIndex((i) => Math.min(total - 1, i + 1));
      } else if (['ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(total - 1);
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, toggleFullscreen, total]);

  const slide = slides[index];

  return (
    <div>
      <div
        ref={stageRef}
        className={`relative bg-black rounded-xl overflow-hidden select-none ${
          fullscreen ? 'flex items-center justify-center rounded-none' : ''
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slide.src}
          alt={`Slide ${slide.number} de ${total}: ${slide.title}`}
          width={1920}
          height={1080}
          className={`w-full h-auto ${fullscreen ? 'max-h-screen object-contain' : ''}`}
          onClick={() => go(index + 1)}
        />
        {/* Pré-carrega o próximo slide */}
        {index + 1 < total && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={slides[index + 1].src} alt="" aria-hidden className="hidden" />
        )}

        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Slide anterior"
          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 disabled:opacity-0 transition"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === total - 1}
          aria-label="Próximo slide"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 disabled:opacity-0 transition"
        >
          <ChevronRight size={28} />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={fullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
          className="absolute right-2 top-2 p-2 rounded-lg bg-black/50 text-white hover:bg-black/80 transition"
        >
          {fullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-sm">
        <p className="text-dark-header-text font-semibold" aria-live="polite">
          {slide.number} / {total} · {slide.title}
        </p>
        <p className="text-gray-500">Setas do teclado para navegar · F para tela cheia</p>
      </div>

      <div
        ref={thumbsRef}
        className="flex gap-2 overflow-x-auto mt-4 pb-2"
        role="tablist"
        aria-label="Miniaturas dos slides"
      >
        {slides.map((s, i) => (
          <button
            key={s.number}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Ir para o slide ${s.number}: ${s.title}`}
            onClick={() => go(i)}
            className={`shrink-0 w-32 rounded-md overflow-hidden border-2 transition ${
              i === index ? 'border-accent-orange' : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.thumb} alt="" width={480} height={270} loading="lazy" className="w-full h-auto" />
          </button>
        ))}
      </div>
    </div>
  );
}
