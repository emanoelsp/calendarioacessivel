'use client'
import { useEffect } from 'react'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import type { EstadoAcessibilidade, FiltroVisual } from '@/hooks/useAcessibilidade'

interface PainelProps {
  aberto: boolean
  onFechar: () => void
  estado: EstadoAcessibilidade
  atualizar: <K extends keyof EstadoAcessibilidade>(chave: K, valor: EstadoAcessibilidade[K]) => void
  alternar: (chave: keyof Pick<EstadoAcessibilidade, 'darkMode' | 'altoContraste' | 'fonteDislexia' | 'reduzirMovimento' | 'reguaLeitura'>) => void
}

const FILTROS: { valor: FiltroVisual; label: string }[] = [
  { valor: 'nenhum',       label: 'Nenhum'        },
  { valor: 'protanopia',   label: 'Protanopia'    },
  { valor: 'deuteranopia', label: 'Deuteranopia'  },
  { valor: 'tritanopia',   label: 'Tritanopia'    },
  { valor: 'acromatopsia', label: 'Acromatopsia'  },
]

function Toggle({ id, label, ativo, onChange }: { id: string; label: string; ativo: boolean; onChange: () => void }) {
  return (
    <label htmlFor={id} className="flex items-center justify-between cursor-pointer group">
      <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white">
        {label}
      </span>
      <button
        id={id}
        role="switch"
        aria-checked={ativo}
        onClick={onChange}
        className={`relative w-11 h-6 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${ativo ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${ativo ? 'translate-x-5' : 'translate-x-0'}`}
          aria-hidden="true"
        />
        <span className="sr-only">{ativo ? 'ativado' : 'desativado'}</span>
      </button>
    </label>
  )
}

export function PainelAcessibilidade({ aberto, onFechar, estado, atualizar, alternar }: PainelProps) {
  const containerRef = useFocusTrap(aberto)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && aberto) onFechar()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-[100]"
        aria-hidden="true"
        onClick={onFechar}
      />

      {/* Painel */}
      <div
        id="painel-acessibilidade"
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="painel-titulo"
        className="fixed right-0 top-0 h-full w-80 bg-white dark:bg-slate-900 shadow-2xl z-[101] overflow-y-auto"
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-700">
          <h2 id="painel-titulo" className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span aria-hidden="true">♿</span> Acessibilidade
          </h2>
          <button
            onClick={onFechar}
            aria-label="Fechar painel de acessibilidade"
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-700 dark:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Visão */}
          <section aria-labelledby="visao-titulo">
            <h3 id="visao-titulo" className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
              Visão
            </h3>
            <div className="space-y-3">
              <Toggle id="toggle-dark"     label="Modo escuro"     ativo={estado.darkMode}      onChange={() => alternar('darkMode')} />
              <Toggle id="toggle-contraste" label="Alto contraste" ativo={estado.altoContraste} onChange={() => alternar('altoContraste')} />

              <div>
                <label htmlFor="filtro-select" className="block text-sm text-slate-700 dark:text-slate-300 mb-1">
                  Simulação de daltonismo
                </label>
                <select
                  id="filtro-select"
                  value={estado.filtroVisual}
                  onChange={e => atualizar('filtroVisual', e.target.value as FiltroVisual)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
                >
                  {FILTROS.map(f => <option key={f.valor} value={f.valor}>{f.label}</option>)}
                </select>
              </div>
            </div>
          </section>

          {/* Texto */}
          <section aria-labelledby="texto-titulo">
            <h3 id="texto-titulo" className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
              Texto
            </h3>
            <div className="space-y-3">
              <Toggle id="toggle-dislexia" label="Fonte para dislexia (OpenDyslexic)" ativo={estado.fonteDislexia} onChange={() => alternar('fonteDislexia')} />

              <div>
                <label htmlFor="tamanho-fonte" className="flex justify-between text-sm text-slate-700 dark:text-slate-300 mb-1">
                  <span>Tamanho do texto</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">{estado.tamanhoFonte}px</span>
                </label>
                <input
                  id="tamanho-fonte"
                  type="range"
                  min={12}
                  max={24}
                  step={2}
                  value={estado.tamanhoFonte}
                  onChange={e => atualizar('tamanhoFonte', Number(e.target.value))}
                  aria-valuemin={12}
                  aria-valuemax={24}
                  aria-valuenow={estado.tamanhoFonte}
                  aria-valuetext={`${estado.tamanhoFonte} pixels`}
                  className="w-full accent-blue-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-0.5">
                  <span>12px</span><span>24px</span>
                </div>
              </div>
            </div>
          </section>

          {/* Movimento */}
          <section aria-labelledby="movimento-titulo">
            <h3 id="movimento-titulo" className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
              Movimento
            </h3>
            <Toggle id="toggle-movimento" label="Reduzir animações" ativo={estado.reduzirMovimento} onChange={() => alternar('reduzirMovimento')} />
          </section>

          {/* Leitura */}
          <section aria-labelledby="leitura-titulo">
            <h3 id="leitura-titulo" className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
              Leitura
            </h3>
            <div className="space-y-3">
              <Toggle id="toggle-regua" label="Régua de leitura" ativo={estado.reguaLeitura} onChange={() => alternar('reguaLeitura')} />

              <div>
                <label htmlFor="tts-velocidade" className="flex justify-between text-sm text-slate-700 dark:text-slate-300 mb-1">
                  <span>Velocidade da voz</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">{estado.ttsVelocidade.toFixed(1)}×</span>
                </label>
                <input
                  id="tts-velocidade"
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.25}
                  value={estado.ttsVelocidade}
                  onChange={e => atualizar('ttsVelocidade', Number(e.target.value))}
                  aria-valuemin={0.5}
                  aria-valuemax={2.0}
                  aria-valuenow={estado.ttsVelocidade}
                  aria-valuetext={`${estado.ttsVelocidade.toFixed(1)} vezes`}
                  className="w-full accent-blue-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-0.5">
                  <span>0.5×</span><span>2.0×</span>
                </div>
              </div>
            </div>
          </section>

          {/* Botão reset */}
          <button
            onClick={() => {
              localStorage.removeItem('acessibilidade')
              window.location.reload()
            }}
            className="w-full py-2 px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
          >
            Restaurar padrões
          </button>
        </div>
      </div>
    </>
  )
}
