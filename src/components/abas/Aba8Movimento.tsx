'use client'
import { useAcessibilidade } from '@/hooks/useAcessibilidade'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'

export function Aba8Movimento() {
  const { estado, alternar } = useAcessibilidade()

  return (
    <SecaoDemoTutorial
      demoTitle="Epilepsia e redução de movimento"
      tutorialTitle="Implementar prefers-reduced-motion"
      demo={
        <div className="space-y-5">
          {/* Controle */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Reduzir animações</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {estado.reduzirMovimento
                  ? 'Ativo — animações desativadas (proteção para epilepsia e distúrbios vestibulares)'
                  : 'Inativo — animações normais'}
              </p>
            </div>
            <button
              role="switch"
              aria-checked={estado.reduzirMovimento}
              onClick={() => alternar('reduzirMovimento')}
              className={`relative w-14 h-7 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${estado.reduzirMovimento ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}
            >
              <span className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${estado.reduzirMovimento ? 'translate-x-7' : ''}`} aria-hidden="true" />
              <span className="sr-only">{estado.reduzirMovimento ? 'ativado' : 'desativado'}</span>
            </button>
          </div>

          {/* Comparação de animações */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Pulsação */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-center">
              <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-3">Pulsação (loader)</h4>
              <div className={`w-12 h-12 rounded-full bg-blue-500 mx-auto ${estado.reduzirMovimento ? 'opacity-80' : 'animate-pulse'}`} aria-label="Indicador pulsante" />
              <p className="text-xs mt-2 text-slate-500 dark:text-slate-400">
                {estado.reduzirMovimento ? 'Sem animação' : 'animate-pulse'}
              </p>
            </div>

            {/* Spin */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-center">
              <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-3">Carregamento</h4>
              <div className={`w-12 h-12 rounded-full border-4 border-slate-200 dark:border-slate-700 border-t-blue-500 mx-auto ${estado.reduzirMovimento ? '' : 'animate-spin'}`} aria-label="Indicador de carregamento" />
              <p className="text-xs mt-2 text-slate-500 dark:text-slate-400">
                {estado.reduzirMovimento ? 'Sem giro' : 'animate-spin'}
              </p>
            </div>

            {/* Bounce */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-center">
              <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-3">Notificação</h4>
              <div className={`w-12 h-12 rounded-xl bg-emerald-500 mx-auto flex items-center justify-center text-white text-xl ${estado.reduzirMovimento ? '' : 'animate-bounce'}`} aria-label="Ícone de notificação">
                🔔
              </div>
              <p className="text-xs mt-2 text-slate-500 dark:text-slate-400">
                {estado.reduzirMovimento ? 'Sem bounce' : 'animate-bounce'}
              </p>
            </div>
          </div>

          {/* WCAG info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {[
              { criterio: 'WCAG 2.3.1', nivel: 'A',   desc: 'Nenhum elemento pisca > 3x/segundo' },
              { criterio: 'WCAG 2.3.3', nivel: 'AAA', desc: 'Animações de interação podem ser desativadas' },
              { criterio: 'WCAG 2.2.2', nivel: 'A',   desc: 'Conteúdo em movimento pode ser pausado' },
            ].map(w => (
              <div key={w.criterio} className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3">
                <div className="font-semibold text-slate-700 dark:text-slate-300">{w.criterio}</div>
                <div className="text-blue-600 dark:text-blue-400">Nível {w.nivel}</div>
                <div className="text-slate-500 dark:text-slate-400 mt-1">{w.desc}</div>
              </div>
            ))}
          </div>
        </div>
      }
      tutorial={
        <>
          <PassoTutorial numero={1} titulo="Media query global prefers-reduced-motion" defaultAberto>
            <BlocoCode
              linguagem="css"
              arquivo="src/app/globals.css"
              codigo={`/* Respeita preferência do sistema operacional */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration:        0.01ms !important;
    animation-iteration-count: 1      !important;
    transition-duration:       0.01ms !important;
    scroll-behavior:           auto   !important;
  }
}

/* Classe manual — ativada pelo toggle no painel de acessibilidade */
html.reduzir-movimento *,
html.reduzir-movimento *::before,
html.reduzir-movimento *::after {
  animation-duration:        0.01ms !important;
  animation-iteration-count: 1      !important;
  transition-duration:       0.01ms !important;
  scroll-behavior:           auto   !important;
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Desativar animações do SweetAlert2">
            <BlocoCode
              linguagem="css"
              arquivo="src/app/globals.css"
              codigo={`@media (prefers-reduced-motion: reduce) {
  .swal2-show,
  .swal2-hide,
  .swal2-popup.swal2-show,
  .swal2-popup.swal2-hide {
    animation: none !important;
    transition: none !important;
  }
}

html.reduzir-movimento .swal2-show,
html.reduzir-movimento .swal2-hide {
  animation: none !important;
  transition: none !important;
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Desativar transições do FullCalendar">
            <BlocoCode
              linguagem="css"
              arquivo="src/app/globals.css"
              codigo={`@media (prefers-reduced-motion: reduce) {
  .fc-view-harness,
  .fc-scroller,
  .fc-event,
  .fc-popover,
  .fc-button {
    transition: none !important;
    animation:  none !important;
  }
}

html.reduzir-movimento .fc-view-harness,
html.reduzir-movimento .fc-event {
  transition: none !important;
  animation:  none !important;
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="Toggle manual com persistência">
            <BlocoCode
              linguagem="ts"
              arquivo="src/hooks/useReducedMotion.ts"
              codigo={`'use client'
import { useState, useEffect } from 'react'

export function useReducedMotion() {
  const [reduzir, setReduzir] = useState<boolean>(false)

  useEffect(() => {
    // Prioridade: localStorage > preferência do SO
    const salvo = localStorage.getItem('reduziuMovimento')
    setReduzir(
      salvo !== null
        ? salvo === 'true'
        : window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('reduzir-movimento', reduzir)
    localStorage.setItem('reduziuMovimento', String(reduzir))
  }, [reduzir])

  return { reduzir, alternar: () => setReduzir(r => !r) }
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={5} titulo="SweetAlert2 sem animações via mixin">
            <BlocoCode
              linguagem="ts"
              codigo={`const semMovimento =
  localStorage.getItem('reduziuMovimento') === 'true' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const Swal = (await import('sweetalert2')).default
const SwalSafe = Swal.mixin({
  // Strings vazias removem as classes de animação de entrada/saída
  showClass: { popup: semMovimento ? '' : 'swal2-show' },
  hideClass: { popup: semMovimento ? '' : 'swal2-hide' },
})`}
            />
          </PassoTutorial>
        </>
      }
    />
  )
}
