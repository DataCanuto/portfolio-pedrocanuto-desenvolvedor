'use client';

import { motion } from 'framer-motion';
import { ClipboardCheck } from 'lucide-react';

type Situacao = 'back-end' | 'figma' | 'planejado';

const label: Record<Situacao, string> = {
  'back-end': 'Funciona no back-end',
  figma: 'Só no protótipo (Figma)',
  planejado: 'Planejado (2027)',
};

const badge: Record<Situacao, string> = {
  'back-end': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  figma: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  planejado: 'bg-gray-500/15 text-gray-300 border-gray-500/40',
};

/** Situação dos requisitos em dezembro de 2026, igual aos slides da documentação. */
const funcionais: [string, string, Situacao][] = [
  ['RF01', 'Enviar uma imagem da planta para identificação', 'back-end'],
  ['RF02', 'Mostrar os dados da planta: nome científico e popular, família, gênero, espécie, origem e saúde', 'back-end'],
  ['RF03', 'Ativar a localização durante a identificação', 'back-end'],
  ['RF04', 'Com localização, consultar o OpenWeather e recomendar cuidados pelo clima', 'back-end'],
  ['RF05', 'Recomendar cuidados da planta (rega, luz, produtos, presença de animais)', 'back-end'],
  ['RF06', 'Tela de sucesso com dados e recomendações, ou tela de falha', 'back-end'],
  ['RF07', 'Toda identificação gera uma publicação no feed', 'figma'],
  ['RF08', 'Ir da tela de resultado para a página inicial e o feed', 'figma'],
  ['RF09', 'Feed com publicações das últimas 24 horas', 'figma'],
  ['RF10', 'Feed ordenado por proximidade (com localização) ou por interesses', 'figma'],
  ['RF11', 'Publicações de quem está perto aparecem primeiro', 'figma'],
  ['RF12', 'Endereço nunca aparece: só apelido, bairro, cidade e faixa de distância', 'figma'],
  ['RF13', 'Ao tocar em algo bloqueado, levar ao cadastro ou login', 'figma'],
  ['RF14', 'Cadastro com dados básicos de conta', 'figma'],
  ['RF15', 'Informar interesses, ambiente e nível de experiência (opcional)', 'planejado'],
  ['RF16', 'Editar interesses e preferências no painel do usuário', 'planejado'],
  ['RF17', 'Recomendar publicações e pessoas com perfil parecido', 'planejado'],
  ['RF18', 'Login e recuperação de senha', 'figma'],
  ['RF19', 'Criar publicações manuais', 'figma'],
  ['RF20', 'Contatos e inbox para conversar entre usuários', 'figma'],
  ['RF21', 'Administrador modera conteúdo, usuários e publicações', 'planejado'],
];

const sistema: [string, string, Situacao][] = [
  ['RS01', 'Falar com serviços externos (IA, OpenWeather) e mostrar tela de falha clara se caírem', 'back-end'],
  ['RS02', 'Tela de carregamento enquanto a identificação é processada', 'back-end'],
  ['RS03', 'Localização opcional, só com consentimento explícito', 'back-end'],
  ['RS04', 'Endereço cifrado no banco, fora dos logs; distância só em faixas, contra triangulação', 'planejado'],
  ['RS05', 'Uso sem login (modo visitante)', 'back-end'],
  ['RS06', 'Front-end, back-end e serviços externos bem separados', 'back-end'],
  ['RS07', 'Responsivo e mobile-first', 'figma'],
  ['RS08', 'Recomendação combina proximidade e interesses em comum', 'planejado'],
];

function Tabela({ titulo, linhas }: { titulo: string; linhas: [string, string, Situacao][] }) {
  return (
    <div className="mb-10">
      <h3 className="text-2xl font-bold text-dark-header-text mb-4">{titulo}</h3>
      <div className="overflow-x-auto rounded-xl border border-dark-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-dark-bg">
            <tr>
              <th className="p-3 text-gray-400 font-semibold w-20">Código</th>
              <th className="p-3 text-gray-400 font-semibold">Requisito</th>
              <th className="p-3 text-gray-400 font-semibold w-56">Situação hoje</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map(([cod, req, sit]) => (
              <tr key={cod} className="border-t border-dark-border align-top">
                <td className="p-3 font-bold text-accent-orange whitespace-nowrap">{cod}</td>
                <td className="p-3 text-gray-200">{req}</td>
                <td className="p-3">
                  <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full border whitespace-nowrap ${badge[sit]}`}>
                    {label[sit]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function RequisitosStatus() {
  const todos = [...funcionais, ...sistema];
  const conta = (s: Situacao) => todos.filter(([, , x]) => x === s).length;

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
            <ClipboardCheck className="inline-block mb-2 text-accent-orange mr-2" size={36} />
            Requisitos e <span className="text-accent-orange">situação atual</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl">
            Os 21 requisitos funcionais e 8 requisitos de sistema documentados no README do
            repositório da equipe, com o que já roda no back-end, o que existe só no protótipo do
            Figma e o que fica para a próxima fase (2027). Situação em dezembro de 2026.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {(['back-end', 'figma', 'planejado'] as Situacao[]).map((s) => (
            <div key={s} className={`rounded-xl border p-5 ${badge[s]}`}>
              <p className="text-3xl font-bold">{conta(s)}</p>
              <p className="text-sm font-semibold">{label[s]}</p>
            </div>
          ))}
        </div>

        <Tabela titulo="Requisitos funcionais (RF)" linhas={funcionais} />
        <Tabela titulo="Requisitos de sistema (RS)" linhas={sistema} />

        <a
          href="https://github.com/DataCanuto/florahub-team-repository"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-orange font-semibold hover:underline"
        >
          Requisitos e diagramas no repositório da equipe (GitHub)
        </a>
      </div>
    </section>
  );
}
