'use client'
import { useState } from 'react'
import { PainelAcessibilidade } from '@/components/acessibilidade/PainelAcessibilidade'
import { useAcessibilidade } from '@/contexts/AcessibilidadeContext'

export function Header() {
  const [painelAberto, setPainelAberto] = useState(false)
  const { estado, atualizar, alternar } = useAcessibilidade()

  return (
    <>
      <header
        role="banner"
        className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo / Título */}
          <div className="flex items-center gap-3">
            <span className="text-2xl" aria-hidden="true">📅</span>
            <div>
              <h1 className="font-bold text-slate-900 dark:text-white text-lg leading-tight">
                Calendário Acessível
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                React Full Calendar + Firebase + WCAG 2.1
              </p>
            </div>
          </div>

          {/* Ações */}
          <div className="flex items-center gap-2">
            {/* Toggle dark */}
            <button
              onClick={() => alternar('darkMode')}
              aria-label={estado.darkMode ? 'Desativar modo escuro' : 'Ativar modo escuro'}
              aria-pressed={estado.darkMode}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
            >
              {estado.darkMode ? '☀️' : '🌙'}
            </button>

            {/* Painel acessibilidade */}
            <button
              onClick={() => setPainelAberto(a => !a)}
              aria-label="Abrir painel de acessibilidade"
              aria-expanded={painelAberto}
              aria-controls="painel-acessibilidade"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <span aria-hidden="true">♿</span>
              <span className="hidden sm:inline">Acessibilidade</span>
            </button>
          </div>
        </div>
      </header>

      <PainelAcessibilidade
        aberto={painelAberto}
        onFechar={() => setPainelAberto(false)}
        estado={estado}
        atualizar={atualizar}
        alternar={alternar}
      />
    </>
  )
}
