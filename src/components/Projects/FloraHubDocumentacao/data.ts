/**
 * Apresentação da Documentação do Flora Hub (Relatório de Desenvolvimento do Protótipo),
 * apresentada na unidade curricular de Prototipagem do SENAI CIMATEC em dezembro de 2026.
 * Os slides são imagens exportadas da versão final (27 slides) e ficam em
 * `public/apresentacao/flora-hub/`.
 */
const BASE = '/apresentacao/flora-hub';

export const apresentacaoRoute = '/backend/flora-hub/apresentacao';

export const apresentacao = {
  title: 'Apresentação da Documentação',
  subtitle: 'Relatório de Desenvolvimento do Protótipo',
  context: 'SENAI CIMATEC · Técnico em Desenvolvimento de Sistemas · Prototipagem',
  team: 'Diego Santos, Lucas Martins, Pedro Canuto, Rodrigo Rodovalho e Vinicius Andrade',
  professor: 'Pedro Henrique de Jesus Santana',
  date: 'dezembro de 2026',
  pdf: `${BASE}/flora-hub-documentacao.pdf`,
  pptx: `${BASE}/flora-hub-documentacao.pptx`,
  video: `${BASE}/demo-figma-backend.mp4`,
  videoPoster: `${BASE}/demo-poster.jpg`,
  cover: `${BASE}/slides/01.jpg`,
};

const titles = [
  'Capa',
  'Resumo executivo',
  'Mapa de empatia',
  'Justificativa e pesquisa',
  'Descrição do produto',
  'Mercado e concorrentes',
  'Materiais e ferramentas',
  'Matriz de decisão',
  'Diário de desenvolvimento',
  'Etapa 1 · Papel',
  'Etapa 2 · Wireframe digital',
  'Etapa 3 · Baixa fidelidade',
  'Etapa 4 · Style guide',
  'Evolução das telas',
  'Protótipo final · alta fidelidade',
  'Protótipo final · navegação no Figma',
  'Requisitos funcionais · 1 de 2',
  'Requisitos funcionais · 2 de 2',
  'Requisitos de sistema',
  'Como funciona a identificação',
  'Prova de conceito · back-end',
  'Matriz de prova de conceito',
  'Custos e viabilidade',
  'Melhorias futuras',
  'Conclusão',
  'Referências e anexos',
  'Demonstração em vídeo',
];

export const slides = titles.map((title, i) => {
  const n = String(i + 1).padStart(2, '0');
  return {
    number: i + 1,
    title,
    src: `${BASE}/slides/${n}.jpg`,
    thumb: `${BASE}/thumbs/${n}.jpg`,
  };
});
