'use client';

import { motion } from 'framer-motion';
import { CalendarCheck } from 'lucide-react';

/**
 * "Onde o projeto está hoje": posicionamento, pesquisa real e o que funciona,
 * conforme a documentação apresentada no SENAI CIMATEC em dezembro de 2026.
 */
const pesquisa = [
  { valor: '37', texto: 'respostas na pesquisa (Google Forms, 27 a 29/03/2026)' },
  { valor: '78,3%', texto: 'de quem cuida de plantas sente falta de uma comunidade' },
  { valor: '56,5%', texto: 'não usa nenhum app de plantas; se informa no Instagram e no YouTube' },
  { valor: '92,9%', texto: 'de quem ainda não cuida acha a ideia interessante' },
];

const funcionalidades: [string, string, 'ok' | 'parcial' | 'figma'][] = [
  ['Identificação pela foto (GPT-4o), nome científico conferido no GBIF', 'Funciona no back-end', 'ok'],
  ['Fotos reais e fontes da espécie (iNaturalist, POWO/Kew, GBIF)', 'Funciona no back-end', 'ok'],
  ['Toxicidade para cães e gatos, base de 54 plantas (ASPCA), com primeiros socorros', 'Funciona no back-end', 'ok'],
  ['Uso medicinal com fonte oficial (Farmacopeia Brasileira, Anvisa; 20 plantas)', 'Funciona no back-end', 'ok'],
  ['Cuidados da espécie + recomendações pelo clima (OpenWeather)', 'Funciona; cuidados ainda sem fonte', 'parcial'],
  ['Login, comunidade e troca entre usuários', 'Só no protótipo (2027)', 'figma'],
];

const cor = {
  ok: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  parcial: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  figma: 'bg-gray-500/15 text-gray-300 border-gray-500/40',
};

export default function SituacaoAtual({ intro }: { intro: string }) {
  return (
    <section className="py-16 px-4 md:px-8 bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-header-text mb-4">
            <CalendarCheck className="inline-block mb-2 text-accent-orange mr-2" size={36} />
            Situação <span className="text-accent-orange">atual</span>{' '}
            <span className="text-gray-500 text-2xl md:text-3xl">dez/2026</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl">{intro}</p>
        </motion.div>

        <div className="bg-dark-bg-secondary border border-dark-border rounded-xl p-6 md:p-8 mb-8">
          <h3 className="text-xl font-bold text-dark-header-text mb-2">Posicionamento</h3>
          <p className="text-gray-300 leading-relaxed">
            O Flora Hub é para quem cuida de plantas. Dicas sobre plantas estão espalhadas em grupos
            de WhatsApp, vídeos, sites, apps e lojas, e muitas vezes se contradizem. O hub reúne base
            científica com fonte clicável e a experiência da comunidade para responder rápido: essa
            informação procede? Oferece risco a quem está por perto? É a época certa? A segurança
            para crianças e animais é uma camada complementar, não o público-alvo.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {pesquisa.map((p) => (
            <div key={p.valor} className="bg-dark-bg-secondary border border-dark-border rounded-xl p-5">
              <p className="text-3xl font-bold text-accent-orange">{p.valor}</p>
              <p className="text-gray-400 text-sm mt-1">{p.texto}</p>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-dark-border mb-6">
          <table className="w-full text-left text-sm">
            <thead className="bg-dark-bg-secondary">
              <tr>
                <th className="p-3 text-gray-400 font-semibold">Funcionalidade</th>
                <th className="p-3 text-gray-400 font-semibold w-64">Situação hoje</th>
              </tr>
            </thead>
            <tbody>
              {funcionalidades.map(([f, s, c]) => (
                <tr key={f} className="border-t border-dark-border align-top">
                  <td className="p-3 text-gray-200">{f}</td>
                  <td className="p-3">
                    <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full border ${cor[c]}`}>
                      {s}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-gray-500 text-sm max-w-3xl">
          O protótipo ainda não foi testado com usuários: o teste de usabilidade é o próximo passo,
          depois da análise do professor e da banca. Na prova de conceito, a OpenAI custou US$ 0,17
          no total; OpenWeather e ASPCA são gratuitos.
        </p>
      </div>
    </section>
  );
}
