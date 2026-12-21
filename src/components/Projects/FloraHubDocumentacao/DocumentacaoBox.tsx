'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileText, Presentation, PlayCircle, Download, GraduationCap } from 'lucide-react';
import { apresentacao, apresentacaoRoute, slides } from './data';

/**
 * Box "Apresentação da Documentação": leva à página com os 27 slides, o vídeo de
 * demonstração e os arquivos para baixar. Aparece nas duas páginas do Flora Hub.
 */
export default function DocumentacaoBox() {
  return (
    <section id="documentacao" className="py-16 px-4 md:px-8 bg-dark-bg-secondary">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto border border-accent-orange/40 rounded-2xl bg-dark-bg overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
          <Link
            href={apresentacaoRoute}
            className="relative group bg-[#1F4D3A] flex items-center"
            aria-label="Abrir a apresentação da documentação"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={apresentacao.cover}
              alt="Capa: Relatório de Desenvolvimento do Protótipo, Flora Hub, SENAI CIMATEC"
              width={1920}
              height={1080}
              className="w-full h-auto group-hover:opacity-90 transition-opacity"
            />
            <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-semibold px-3 py-1 rounded-full">
              {slides.length} slides + vídeo
            </span>
          </Link>

          <div className="p-6 md:p-8 flex flex-col">
            <p className="text-xs font-bold tracking-wider text-accent-orange uppercase mb-2 flex items-center gap-2">
              <GraduationCap size={16} /> {apresentacao.context}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-header-text mb-1">
              {apresentacao.title}
            </h2>
            <p className="text-lg text-accent-orange font-semibold mb-4">{apresentacao.subtitle}</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-2">
              Documentação do projeto apresentada em sala: problema, pesquisa com 37 pessoas,
              mercado, matriz de decisão, etapas do protótipo no Figma, requisitos (RF01 a RF21 e
              RS01 a RS08) com a situação de cada um, prova de conceito do back-end, custos e
              próximos passos.
            </p>
            <p className="text-gray-500 text-xs mb-6">
              Equipe Flora Hub: {apresentacao.team}. Professor: {apresentacao.professor}.{' '}
              {apresentacao.date}.
            </p>

            <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href={apresentacaoRoute}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-accent-orange text-black font-bold rounded-lg hover:shadow-lg hover:shadow-accent-orange/40 transition-all"
              >
                <Presentation size={18} /> Abrir apresentação
              </Link>
              <Link
                href={`${apresentacaoRoute}#video`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-accent-orange/50 text-dark-header-text font-semibold rounded-lg hover:bg-accent-orange/10 transition-all"
              >
                <PlayCircle size={18} /> Vídeo de demonstração
              </Link>
              <a
                href={apresentacao.pdf}
                download
                className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-dark-border text-gray-300 rounded-lg hover:border-accent-orange/50 transition-all"
              >
                <FileText size={18} /> Baixar PDF
              </a>
              <a
                href={apresentacao.pptx}
                download
                className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-dark-border text-gray-300 rounded-lg hover:border-accent-orange/50 transition-all"
              >
                <Download size={18} /> Baixar PowerPoint
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
