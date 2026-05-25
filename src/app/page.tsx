'use client'
import { useState, useCallback, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'

// Abas com carregamento lazy para não pesar o bundle inicial
const Aba1FullCalendar = dynamic(() => import('@/components/abas/Aba1FullCalendar').then(m => ({ default: m.Aba1FullCalendar })), { ssr: false, loading: () => <Skeleton /> })
const Aba2Firestore    = dynamic(() => import('@/components/abas/Aba2Firestore').then(m => ({ default: m.Aba2Firestore })),    { ssr: false, loading: () => <Skeleton /> })
const Aba3SweetAlert   = dynamic(() => import('@/components/abas/Aba3SweetAlert').then(m => ({ default: m.Aba3SweetAlert })),  { ssr: false, loading: () => <Skeleton /> })
const Aba4AriaSemantica = dynamic(() => import('@/components/abas/Aba4AriaSemantica').then(m => ({ default: m.Aba4AriaSemantica })), { ssr: false, loading: () => <Skeleton /> })
const Aba5Daltonismo   = dynamic(() => import('@/components/abas/Aba5Daltonismo').then(m => ({ default: m.Aba5Daltonismo })),  { ssr: false, loading: () => <Skeleton /> })
const Aba6Contraste    = dynamic(() => import('@/components/abas/Aba6Contraste').then(m => ({ default: m.Aba6Contraste })),    { ssr: false, loading: () => <Skeleton /> })
const Aba7Tipografia   = dynamic(() => import('@/components/abas/Aba7Tipografia').then(m => ({ default: m.Aba7Tipografia })),  { ssr: false, loading: () => <Skeleton /> })
const Aba8Movimento    = dynamic(() => import('@/components/abas/Aba8Movimento').then(m => ({ default: m.Aba8Movimento })),    { ssr: false, loading: () => <Skeleton /> })
const Aba9Teclado      = dynamic(() => import('@/components/abas/Aba9Teclado').then(m => ({ default: m.Aba9Teclado })),        { ssr: false, loading: () => <Skeleton /> })
const Aba10TTS         = dynamic(() => import('@/components/abas/Aba10TTS').then(m => ({ default: m.Aba10TTS })),              { ssr: false, loading: () => <Skeleton /> })

function Skeleton() {
  return (
    <div className="space-y-4 p-4" role="status" aria-label="Carregando conteúdo">
      <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-lg animate-pulse w-1/3" />
      <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse w-2/3" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse w-1/2" />
    </div>
  )
}

interface AbaConfig {
  id: string
  numero: string
  titulo: string
  icone: string
  badge?: string
  componente: React.ComponentType
}

const ABAS: AbaConfig[] = [
  { id: 'fullcalendar', numero: '01', titulo: 'Full Calendar',    icone: '📅',  componente: Aba1FullCalendar },
  { id: 'firestore',    numero: '02', titulo: 'Firestore',        icone: '🔥',  componente: Aba2Firestore },
  { id: 'sweetalert',   numero: '03', titulo: 'SweetAlert2',      icone: '💬',  componente: Aba3SweetAlert },
  { id: 'aria',         numero: '04', titulo: 'ARIA Semântica',    icone: '🏗️',  badge: 'A11Y', componente: Aba4AriaSemantica },
  { id: 'daltonismo',   numero: '05', titulo: 'Daltonismo',        icone: '👁️',  badge: 'A11Y', componente: Aba5Daltonismo },
  { id: 'contraste',    numero: '06', titulo: 'Contraste',         icone: '◑',   badge: 'A11Y', componente: Aba6Contraste },
  { id: 'tipografia',   numero: '07', titulo: 'Tipografia',        icone: '🔤',  badge: 'A11Y', componente: Aba7Tipografia },
  { id: 'movimento',    numero: '08', titulo: 'Movimento',         icone: '⚡',  badge: 'A11Y', componente: Aba8Movimento },
  { id: 'teclado',      numero: '09', titulo: 'Teclado',           icone: '⌨️',  badge: 'A11Y', componente: Aba9Teclado },
  { id: 'tts',          numero: '10', titulo: 'TTS & VLibras',     icone: '🔊',  badge: 'A11Y', componente: Aba10TTS },
]

export default function Home() {
  const [abaAtiva, setAbaAtiva]   = useState(0)
  const [menuAberto, setMenuAberto] = useState(false)
  const tablistRef = useRef<HTMLDivElement>(null)

  // Navegação por setas dentro do tablist
  const handleKeyDown = useCallback((e: React.KeyboardEvent, i: number) => {
    let next: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = Math.min(i + 1, ABAS.length - 1)
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   next = Math.max(i - 1, 0)
    if (e.key === 'Home') next = 0
    if (e.key === 'End')  next = ABAS.length - 1
    if (next !== null) {
      e.preventDefault()
      setAbaAtiva(next)
      const tab = tablistRef.current?.querySelector<HTMLButtonElement>(`[data-tab-index="${next}"]`)
      tab?.focus()
    }
  }, [])

  // Fechar menu mobile ao selecionar aba
  function selecionarAba(i: number) {
    setAbaAtiva(i)
    setMenuAberto(false)
  }

  // Fechar menu com Escape
  useEffect(() => {
    if (!menuAberto) return
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuAberto(false) }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [menuAberto])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Live region para anúncio de troca de aba */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        Aba {ABAS[abaAtiva].numero} — {ABAS[abaAtiva].titulo} carregada
      </div>

      {/* Cabeçalho da página */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Sistema de Calendário Acessível
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          10 módulos progressivos • React Full Calendar • Firebase • WCAG 2.1/2.2
        </p>
      </div>

      <div className="flex gap-6">
        {/* ── Sidebar de navegação (desktop) ── */}
        <nav
          aria-label="Módulos do sistema"
          className="hidden lg:flex flex-col w-56 flex-shrink-0 gap-1"
        >
          <div
            ref={tablistRef}
            role="tablist"
            aria-orientation="vertical"
            aria-label="Módulos"
            className="flex flex-col gap-1"
          >
            {ABAS.map((aba, i) => (
              <button
                key={aba.id}
                role="tab"
                id={`tab-${aba.id}`}
                aria-selected={abaAtiva === i}
                aria-controls={`panel-${aba.id}`}
                tabIndex={abaAtiva === i ? 0 : -1}
                data-tab-index={i}
                onClick={() => selecionarAba(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-orange-500 ${
                  abaAtiva === i
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200 dark:shadow-none'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="text-base" aria-hidden="true">{aba.icone}</span>
                <span className="flex-1 leading-tight">
                  <span className="block text-xs opacity-60 font-mono">{aba.numero}</span>
                  {aba.titulo}
                </span>
                {aba.badge && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${abaAtiva === i ? 'bg-white/20 text-white' : 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300'}`}>
                    {aba.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Legenda */}
          <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2.5 h-2.5 rounded bg-blue-100 dark:bg-blue-900 border border-blue-300 dark:border-blue-700" />
              <span className="font-semibold text-blue-600 dark:text-blue-400">A11Y</span>
            </div>
            <span>Módulo de acessibilidade WCAG</span>
          </div>
        </nav>

        {/* ── Menu mobile ── */}
        <div className="lg:hidden mb-4 w-full">
          <button
            onClick={() => setMenuAberto(a => !a)}
            aria-expanded={menuAberto}
            aria-haspopup="listbox"
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
          >
            <span className="flex items-center gap-2">
              <span aria-hidden="true">{ABAS[abaAtiva].icone}</span>
              <span className="font-mono text-xs text-slate-400 mr-1">{ABAS[abaAtiva].numero}</span>
              {ABAS[abaAtiva].titulo}
            </span>
            <span aria-hidden="true" className={`transition-transform ${menuAberto ? 'rotate-180' : ''}`}>▼</span>
          </button>

          {menuAberto && (
            <div className="mt-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden z-20 relative" role="listbox">
              {ABAS.map((aba, i) => (
                <button
                  key={aba.id}
                  role="option"
                  aria-selected={abaAtiva === i}
                  onClick={() => selecionarAba(i)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500 ${abaAtiva === i ? 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-semibold' : 'text-slate-700 dark:text-slate-300'}`}
                >
                  <span aria-hidden="true">{aba.icone}</span>
                  <span className="font-mono text-xs text-slate-400 w-6">{aba.numero}</span>
                  <span className="flex-1">{aba.titulo}</span>
                  {aba.badge && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">{aba.badge}</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Painel de conteúdo ── */}
        <div className="flex-1 min-w-0">
          {ABAS.map((aba, i) => {
            const Comp = aba.componente
            return (
              <div
                key={aba.id}
                role="tabpanel"
                id={`panel-${aba.id}`}
                aria-labelledby={`tab-${aba.id}`}
                hidden={abaAtiva !== i}
                tabIndex={0}
                className="focus:outline-none"
              >
                {/* Breadcrumb da aba */}
                <div className="flex items-center gap-2 mb-5">
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {aba.numero}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span aria-hidden="true">{aba.icone}</span>
                    {aba.titulo}
                  </h2>
                  {aba.badge && (
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
                      WCAG 2.1
                    </span>
                  )}
                </div>

                {/* Conteúdo lazy */}
                {abaAtiva === i && <Comp />}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
