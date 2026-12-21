'use client';

import Link from 'next/link';
import { Presentation, PlayCircle, Download, FileText, ArrowLeft } from 'lucide-react';
import ProjectHeader from '@/components/Projects/ProjectHeader';
import { Footer } from '@/components';
import { SlideViewer, apresentacao } from '@/components/Projects/FloraHubDocumentacao';

export default function FloraHubApresentacaoPage() {
  const sections = [
    { id: 'slides', label: 'Slides', icon: <Presentation size={16} /> },
    { id: 'video', label: 'Vídeo', icon: <PlayCircle size={16} /> },
    { id: 'arquivos', label: 'Arquivos', icon: <Download size={16} /> },
  ];

  return (
    <main className="w-full bg-dark-bg min-h-screen">
      <ProjectHeader
        projectTitle="Apresentação da Documentação"
        sections={sections}
        areaSlug="backend"
        backUrl="/backend/flora-hub"
      />

      <section id="slides" className="pt-10 pb-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold tracking-wider text-accent-orange uppercase mb-2">
            {apresentacao.context}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-dark-header-text mb-2">
            Flora Hub · {apresentacao.title}
          </h1>
          <p className="text-lg text-gray-400 mb-8">
            {apresentacao.subtitle}. Equipe Flora Hub: {apresentacao.team}. Professor:{' '}
            {apresentacao.professor}. {apresentacao.date}.
          </p>
          <SlideViewer />
        </div>
      </section>

      <section id="video" className="py-12 px-4 md:px-8 bg-dark-bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-header-text mb-2">
            Demonstração em <span className="text-accent-orange">vídeo</span>
          </h2>
          <p className="text-gray-400 mb-6 max-w-3xl">
            1min23s, sem áudio: a navegação no protótipo do Figma e o back-end funcionando
            (identificação pela foto, cuidados, clima e toxicidade).
          </p>
          <video
            controls
            preload="metadata"
            playsInline
            poster={apresentacao.videoPoster}
            className="w-full rounded-xl bg-black"
          >
            <source src={apresentacao.video} type="video/mp4" />
            Seu navegador não reproduz vídeo.{' '}
            <a href={apresentacao.video}>Baixe o vídeo</a>.
          </video>
        </div>
      </section>

      <section id="arquivos" className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-header-text mb-6">Arquivos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <a
              href={apresentacao.pdf}
              download
              className="flex items-center gap-3 p-5 rounded-xl border border-dark-border hover:border-accent-orange/60 transition"
            >
              <FileText className="text-accent-orange" />
              <span className="text-dark-header-text font-semibold">Slides em PDF</span>
            </a>
            <a
              href={apresentacao.pptx}
              download
              className="flex items-center gap-3 p-5 rounded-xl border border-dark-border hover:border-accent-orange/60 transition"
            >
              <Presentation className="text-accent-orange" />
              <span className="text-dark-header-text font-semibold">PowerPoint (com vídeo)</span>
            </a>
            <a
              href={apresentacao.video}
              download
              className="flex items-center gap-3 p-5 rounded-xl border border-dark-border hover:border-accent-orange/60 transition"
            >
              <PlayCircle className="text-accent-orange" />
              <span className="text-dark-header-text font-semibold">Vídeo (MP4)</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-6">
            <Link href="/backend/flora-hub" className="inline-flex items-center gap-2 text-accent-orange font-semibold hover:underline">
              <ArrowLeft size={16} /> Flora Hub · requisitos e back-end
            </Link>
            <Link href="/frontend/google-ux-designer" className="inline-flex items-center gap-2 text-accent-orange font-semibold hover:underline">
              <ArrowLeft size={16} /> Flora Hub · UX Design (Google)
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
