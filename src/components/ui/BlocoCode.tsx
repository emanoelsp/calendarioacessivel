'use client'
import { useState } from 'react'

interface BlocoCodeProps {
  codigo: string
  linguagem?: string
  arquivo?: string
  altura?: string
}

export function BlocoCode({ codigo, linguagem = 'tsx', arquivo, altura = 'auto' }: BlocoCodeProps) {
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    await navigator.clipboard.writeText(codigo)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div className="rounded-lg overflow-hidden border border-slate-700 text-sm">
      {/* barra superior */}
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-green-500" aria-hidden="true" />
          </div>
          {arquivo && (
            <span className="text-slate-300 font-mono text-xs">{arquivo}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400 text-xs uppercase tracking-wider">{linguagem}</span>
          <button
            onClick={copiar}
            className="text-slate-400 hover:text-white transition-colors text-xs px-2 py-1 rounded border border-slate-600 hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-400"
            aria-label={copiado ? 'Código copiado' : 'Copiar código'}
          >
            {copiado ? '✓ Copiado' : 'Copiar'}
          </button>
        </div>
      </div>
      {/* código */}
      <pre
        className={`bg-slate-900 text-slate-100 p-4 overflow-x-auto font-mono text-xs leading-relaxed ${altura !== 'auto' ? `max-h-[${altura}]` : ''}`}
        tabIndex={0}
        aria-label={arquivo ? `Código do arquivo ${arquivo}` : `Código ${linguagem}`}
      >
        <code>{codigo.trim()}</code>
      </pre>
    </div>
  )
}
