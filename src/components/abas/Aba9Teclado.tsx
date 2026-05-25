'use client'
import { useState } from 'react'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'

function DemoFoco() {
  const elementos = [
    { tipo: 'button',   label: 'Novo evento',     desc: 'Botão primário' },
    { tipo: 'button',   label: 'Editar evento',   desc: 'Botão secundário' },
    { tipo: 'input',    label: 'Buscar evento',    desc: 'Campo de texto' },
    { tipo: 'select',   label: 'Categoria',        desc: 'Select/dropdown' },
    { tipo: 'link',     label: 'Ver calendário',   desc: 'Link de navegação' },
    { tipo: 'checkbox', label: 'Dia inteiro',       desc: 'Checkbox' },
  ]

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Use <kbd className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 px-2 py-0.5 rounded font-mono text-xs">Tab</kbd> e{' '}
        <kbd className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 px-2 py-0.5 rounded font-mono text-xs">Shift+Tab</kbd> para navegar. O indicador azul/laranja mostra o foco:
      </p>
      <div className="flex flex-wrap gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
        {elementos.map(el => {
          const cls = 'text-sm focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-orange-500 focus-visible:ring-0 rounded-lg transition-all'
          if (el.tipo === 'button') return (
            <button key={el.label} className={`px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium ${cls}`}>
              {el.label}
            </button>
          )
          if (el.tipo === 'input') return (
            <input key={el.label} type="text" placeholder={el.label}
              className={`px-3 py-2 border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 ${cls}`} />
          )
          if (el.tipo === 'select') return (
            <select key={el.label} className={`px-3 py-2 border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 ${cls}`}>
              <option>Reunião</option><option>Prazo</option>
            </select>
          )
          if (el.tipo === 'link') return (
            <a key={el.label} href="#" className={`px-4 py-2 text-blue-600 dark:text-blue-400 underline ${cls}`} onClick={e => e.preventDefault()}>
              {el.label}
            </a>
          )
          if (el.tipo === 'checkbox') return (
            <label key={el.label} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className={`w-4 h-4 accent-blue-600 ${cls}`} />
              <span className="text-sm text-slate-700 dark:text-slate-300">{el.label}</span>
            </label>
          )
          return null
        })}
      </div>
    </div>
  )
}

function DemoAtalhos() {
  const atalhos = [
    { tecla: 'N',         acao: 'Novo evento' },
    { tecla: 'T',         acao: 'Ir para hoje' },
    { tecla: 'Alt + ←',  acao: 'Período anterior' },
    { tecla: 'Alt + →',  acao: 'Próximo período' },
    { tecla: 'M',         acao: 'Vista de mês' },
    { tecla: 'W',         acao: 'Vista de semana' },
    { tecla: 'D',         acao: 'Vista de dia' },
    { tecla: '?',         acao: 'Mostrar atalhos' },
  ]
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800">
          <tr>
            <th className="px-4 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">Tecla</th>
            <th className="px-4 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">Ação</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
          {atalhos.map(a => (
            <tr key={a.tecla} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
              <td className="px-4 py-2">
                <kbd className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 px-2 py-0.5 rounded font-mono text-xs shadow-sm">
                  {a.tecla}
                </kbd>
              </td>
              <td className="px-4 py-2 text-slate-600 dark:text-slate-300">{a.acao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Aba9Teclado() {
  const [mostrarAtalhos, setMostrarAtalhos] = useState(false)

  return (
    <SecaoDemoTutorial
      demoTitle="Navegação por teclado e foco"
      tutorialTitle="Implementar acessibilidade por teclado"
      demo={
        <div className="space-y-5">
          <DemoFoco />
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Atalhos de teclado do calendário</h3>
              <button
                onClick={() => setMostrarAtalhos(a => !a)}
                aria-expanded={mostrarAtalhos}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
              >
                {mostrarAtalhos ? 'Ocultar' : 'Mostrar atalhos'}
              </button>
            </div>
            {mostrarAtalhos && <DemoAtalhos />}
          </div>
        </div>
      }
      tutorial={
        <>
          <PassoTutorial numero={1} titulo=":focus-visible — indicador de foco visível" defaultAberto>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Use <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">:focus-visible</code> ao invés de <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">:focus</code> — aparece apenas com teclado, não com mouse:
            </p>
            <BlocoCode
              linguagem="css"
              arquivo="src/app/globals.css"
              codigo={`/* Remove outline padrão (feio) mas NUNCA sem substituir */
:focus {
  outline: none;
}

/* Indicador bonito — aparece APENAS via teclado (não mouse) */
:focus-visible {
  outline:        3px solid #FF6600;
  outline-offset: 2px;
  border-radius:  4px;
  box-shadow:     0 0 0 5px rgba(255, 102, 0, 0.2);
}

/* WCAG 2.4.11: o indicador deve ter área mínima de 2px × perímetro */`}
            />
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Focus trap em modais">
            <BlocoCode
              linguagem="ts"
              arquivo="src/hooks/useFocusTrap.ts"
              codigo={`'use client'
import { useEffect, useRef } from 'react'

// Mantém o foco preso dentro do modal enquanto estiver aberto
export function useFocusTrap(ativo: boolean) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ativo || !containerRef.current) return

    const focaveis = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    )
    const primeiro = focaveis[0]
    const ultimo   = focaveis[focaveis.length - 1]
    primeiro?.focus()

    const trap = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        containerRef.current?.dispatchEvent(new CustomEvent('fechar-trap'))
        return
      }
      if (e.key !== 'Tab') return
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault(); ultimo?.focus()
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault(); primeiro?.focus()
      }
    }
    document.addEventListener('keydown', trap)
    return () => document.removeEventListener('keydown', trap)
  }, [ativo])

  return containerRef
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Atalhos de teclado globais">
            <BlocoCode
              linguagem="tsx"
              codigo={`// Registrar atalhos sem conflitar com inputs de formulário
useEffect(() => {
  const handler = (e: KeyboardEvent) => {
    // Ignorar quando foco está em campos editáveis
    const tag = (e.target as HTMLElement).tagName
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return

    switch (e.key) {
      case 'n': abrirNovoEvento();          break   // N = novo
      case 't': navegarParaHoje();          break   // T = hoje
      case 'm': mudarVista('dayGridMonth'); break   // M = mês
      case 'w': mudarVista('timeGridWeek'); break   // W = semana
      case 'd': mudarVista('timeGridDay');  break   // D = dia
      case '?': setMostrarAtalhos(a => !a); break  // ? = ajuda
    }
    if (e.altKey && e.key === 'ArrowLeft')  navegarAnterior()
    if (e.altKey && e.key === 'ArrowRight') navegarProximo()
  }
  window.addEventListener('keydown', handler)
  return () => window.removeEventListener('keydown', handler)
}, [])`}
            />
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="tabIndex e ordem lógica">
            <BlocoCode
              linguagem="tsx"
              codigo={`// ✅ Abas: apenas a aba ativa está na ordem natural de Tab
// As outras têm tabIndex={-1} e são acessadas com setas do teclado
<button
  role="tab"
  tabIndex={abaAtiva === i ? 0 : -1}
  onKeyDown={(e) => {
    if (e.key === 'ArrowRight') setAbaAtiva(i => Math.min(i + 1, total - 1))
    if (e.key === 'ArrowLeft')  setAbaAtiva(i => Math.max(i - 1, 0))
    if (e.key === 'Home')       setAbaAtiva(0)
    if (e.key === 'End')        setAbaAtiva(total - 1)
  }}
>
  {aba.titulo}
</button>

// ✅ Elementos que não devem ser focados via Tab
<div tabIndex={-1} aria-hidden="true">decorativo</div>

// ✅ Elemento que precisa receber foco programaticamente mas não via Tab
<main id="conteudo-principal" tabIndex={-1}>...</main>`}
            />
          </PassoTutorial>
        </>
      }
    />
  )
}
