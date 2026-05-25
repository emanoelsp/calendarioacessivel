'use client'
import { useState } from 'react'

interface PassoTutorialProps {
  numero: number
  titulo: string
  children: React.ReactNode
  defaultAberto?: boolean
}

export function PassoTutorial({ numero, titulo, children, defaultAberto = false }: PassoTutorialProps) {
  const [aberto, setAberto] = useState(defaultAberto)
  const id = `passo-${numero}-${titulo.replace(/\s+/g, '-').toLowerCase()}`

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
      <button
        onClick={() => setAberto(a => !a)}
        aria-expanded={aberto}
        aria-controls={id}
        className="w-full flex items-center gap-4 px-5 py-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500"
      >
        <span
          className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center"
          aria-hidden="true"
        >
          {numero}
        </span>
        <span className="flex-1 font-semibold text-slate-800 dark:text-slate-100">{titulo}</span>
        <span
          className={`text-slate-400 transition-transform duration-200 ${aberto ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>

      <div
        id={id}
        hidden={!aberto}
        className="px-5 pb-5 pt-2 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 space-y-4"
      >
        {children}
      </div>
    </div>
  )
}
