'use client'
import { useState } from 'react'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'

function DemoSkipLink() {
  return (
    <div className="relative bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden h-24 flex items-center justify-center">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Pressione <kbd className="bg-white dark:bg-slate-700 px-2 py-0.5 rounded border border-slate-300 dark:border-slate-600 font-mono text-xs">Tab</kbd> com foco aqui para ver o skip link aparecer:
      </p>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold focus:shadow-lg focus:z-10"
      >
        Ir para o conteúdo principal
      </a>
    </div>
  )
}

function DemoTabs() {
  const [abaAtiva, setAbaAtiva] = useState(0)
  const abas = [
    { id: 'a1', label: 'Reuniões',   conteudo: 'Lista de reuniões agendadas para esta semana.' },
    { id: 'a2', label: 'Prazos',     conteudo: 'Prazos de entrega: Projeto X — 30/05, Relatório — 02/06.' },
    { id: 'a3', label: 'Pessoal',    conteudo: 'Eventos pessoais: Academia 06h, Aniversário 20h.' },
  ]

  return (
    <div>
      <div role="tablist" aria-label="Categorias de eventos" className="flex gap-1 border-b border-slate-200 dark:border-slate-700 mb-4">
        {abas.map((aba, i) => (
          <button
            key={aba.id}
            role="tab"
            id={`demo-tab-${aba.id}`}
            aria-selected={abaAtiva === i}
            aria-controls={`demo-panel-${aba.id}`}
            onClick={() => setAbaAtiva(i)}
            tabIndex={abaAtiva === i ? 0 : -1}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500 ${
              abaAtiva === i
                ? 'bg-blue-600 text-white border-b-2 border-blue-600'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {aba.label}
          </button>
        ))}
      </div>
      {abas.map((aba, i) => (
        <div
          key={aba.id}
          role="tabpanel"
          id={`demo-panel-${aba.id}`}
          aria-labelledby={`demo-tab-${aba.id}`}
          hidden={abaAtiva !== i}
          tabIndex={0}
          className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
        >
          {aba.conteudo}
        </div>
      ))}
    </div>
  )
}

function DemoLiveRegion() {
  const [msg, setMsg] = useState('')
  const acoes = ['Evento criado', 'Evento atualizado', 'Evento removido', 'Erro ao salvar']
  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-500 dark:text-slate-400">Clique para disparar anúncios (leitor de tela vai anunciar):</p>
      <div className="flex flex-wrap gap-2">
        {acoes.map(a => (
          <button key={a} onClick={() => setMsg(a + ' às ' + new Date().toLocaleTimeString('pt-BR'))}
            className="text-xs px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500">
            {a}
          </button>
        ))}
      </div>
      <div role="status" aria-live="polite" aria-atomic="true" className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-sm text-emerald-700 dark:text-emerald-300 min-h-[2.5rem]">
        {msg || <span className="text-slate-400 dark:text-slate-600">Aguardando ação…</span>}
      </div>
      <p className="text-xs text-slate-400 dark:text-slate-500">
        <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded">role=&quot;status&quot; aria-live=&quot;polite&quot;</code> — leitores de tela anunciam na próxima pausa
      </p>
    </div>
  )
}

export function Aba4AriaSemantica() {
  return (
    <SecaoDemoTutorial
      demoTitle="Semântica HTML e WAI-ARIA"
      tutorialTitle="Implementar semântica e ARIA corretamente"
      demo={
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Skip Link</h3>
            <DemoSkipLink />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Abas acessíveis com ARIA</h3>
            <DemoTabs />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Live region (anúncios para leitores de tela)</h3>
            <DemoLiveRegion />
          </div>
        </div>
      }
      tutorial={
        <>
          <PassoTutorial numero={1} titulo="Estrutura semântica do layout" defaultAberto>
            <p className="text-sm text-slate-600 dark:text-slate-300">Use tags semânticas HTML5 ao invés de <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">divs</code> genéricos:</p>
            <BlocoCode
              linguagem="tsx"
              arquivo="src/app/layout.tsx"
              codigo={`export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">     {/* lang é obrigatório para leitores de tela */}
      <body>
        <a href="#conteudo-principal" className="skip-link">
          Ir para o conteúdo principal
        </a>
        <header role="banner">
          <nav aria-label="Navegação principal">
            {/* links de navegação */}
          </nav>
        </header>
        <main id="conteudo-principal" tabIndex={-1}>
          {children}
        </main>
        <footer role="contentinfo">
          {/* rodapé */}
        </footer>
      </body>
    </html>
  )
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Skip link — pular navegação repetitiva">
            <BlocoCode
              linguagem="tsx"
              arquivo="src/components/layout/SkipLink.tsx"
              codigo={`// Fica invisível mas aparece ao receber foco via teclado
export function SkipLink() {
  return (
    <a
      href="#conteudo-principal"
      className="
        sr-only
        focus:not-sr-only
        focus:fixed focus:top-4 focus:left-4 focus:z-[9999]
        focus:bg-blue-600 focus:text-white
        focus:px-5 focus:py-3 focus:rounded-lg focus:font-semibold
      "
    >
      Ir para o conteúdo principal
    </a>
  )
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Componente de abas com WAI-ARIA">
            <BlocoCode
              linguagem="tsx"
              codigo={`// role="tablist" no container
// role="tab" em cada botão de aba
// role="tabpanel" em cada painel de conteúdo
// tabIndex={abaAtiva === i ? 0 : -1} — apenas a aba ativa está na ordem de Tab

<div role="tablist" aria-label="Módulos do sistema">
  {abas.map((aba, i) => (
    <button
      key={aba.id}
      role="tab"
      id={\`tab-\${aba.id}\`}
      aria-selected={abaAtiva === i}
      aria-controls={\`panel-\${aba.id}\`}
      tabIndex={abaAtiva === i ? 0 : -1}
      onClick={() => setAbaAtiva(i)}
    >
      {aba.titulo}
    </button>
  ))}
</div>

{abas.map((aba, i) => (
  <div
    key={aba.id}
    role="tabpanel"
    id={\`panel-\${aba.id}\`}
    aria-labelledby={\`tab-\${aba.id}\`}
    hidden={abaAtiva !== i}
    tabIndex={0}
  >
    {aba.conteudo}
  </div>
))}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="Live regions para feedback dinâmico">
            <BlocoCode
              linguagem="tsx"
              codigo={`// role="status" aria-live="polite" — anuncia na próxima pausa do leitor
// role="alert"  aria-live="assertive" — anuncia imediatamente (use para erros)

// Componente reutilizável
export function RegiaoViva({ mensagem }: { mensagem: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"      // invisível mas anunciado por leitores de tela
    >
      {mensagem}
    </div>
  )
}

// Uso: após salvar um evento
const [feedback, setFeedback] = useState('')
await criarEvento(dados)
setFeedback('Evento "Reunião" criado com sucesso')`}
            />
          </PassoTutorial>

          <PassoTutorial numero={5} titulo="Atributos ARIA em modais">
            <BlocoCode
              linguagem="tsx"
              codigo={`<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-titulo"
  aria-describedby="modal-descricao"
>
  <h2 id="modal-titulo">Criar evento</h2>
  <p id="modal-descricao">Preencha os campos para adicionar um novo evento.</p>
  {/* conteúdo do modal */}
</div>`}
            />
          </PassoTutorial>
        </>
      }
    />
  )
}
