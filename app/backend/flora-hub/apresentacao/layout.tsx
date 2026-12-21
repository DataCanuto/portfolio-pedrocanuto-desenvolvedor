import { pageMetadata } from '@/utils/metadata';

export const metadata = pageMetadata(
  '/backend/flora-hub/apresentacao',
  'Flora Hub · Apresentação da Documentação',
  'Relatório de Desenvolvimento do Protótipo do Flora Hub (SENAI CIMATEC, dez/2026): 27 slides, vídeo de demonstração do protótipo no Figma e do back-end, PDF e PowerPoint.',
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
