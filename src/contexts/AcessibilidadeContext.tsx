'use client'
import { createContext, useContext, useState, useEffect, useCallback } from 'react'

export type FiltroVisual = 'nenhum' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'acromatopsia'

export interface EstadoAcessibilidade {
  darkMode:         boolean
  altoContraste:    boolean
  filtroVisual:     FiltroVisual
  fonteDislexia:    boolean
  tamanhoFonte:     number
  reduzirMovimento: boolean
  reguaLeitura:     boolean
  ttsVelocidade:    number
}

const PADRAO: EstadoAcessibilidade = {
  darkMode:         false,
  altoContraste:    false,
  filtroVisual:     'nenhum',
  fonteDislexia:    false,
  tamanhoFonte:     16,
  reduzirMovimento: false,
  reguaLeitura:     false,
  ttsVelocidade:    1.0,
}

function lerStorage(): EstadoAcessibilidade {
  try {
    const s = localStorage.getItem('acessibilidade')
    if (s) return { ...PADRAO, ...JSON.parse(s) }
  } catch { /* silencioso */ }
  return PADRAO
}

function aplicarClasses(estado: EstadoAcessibilidade) {
  const html = document.documentElement
  html.classList.toggle('dark-mode',         estado.darkMode)
  html.classList.toggle('alto-contraste',    estado.altoContraste)
  html.classList.toggle('fonte-dislexia',    estado.fonteDislexia)
  html.classList.toggle('reduzir-movimento', estado.reduzirMovimento)
  ;(['protanopia', 'deuteranopia', 'tritanopia', 'acromatopsia'] as FiltroVisual[]).forEach(f =>
    html.classList.remove(`filtro-${f}`)
  )
  if (estado.filtroVisual !== 'nenhum') html.classList.add(`filtro-${estado.filtroVisual}`)
  html.style.setProperty('--fonte-base', `${estado.tamanhoFonte}px`)
}

interface ContextType {
  estado: EstadoAcessibilidade
  atualizar: <K extends keyof EstadoAcessibilidade>(chave: K, valor: EstadoAcessibilidade[K]) => void
  alternar: (chave: keyof Pick<EstadoAcessibilidade, 'darkMode' | 'altoContraste' | 'fonteDislexia' | 'reduzirMovimento' | 'reguaLeitura'>) => void
}

const Ctx = createContext<ContextType | null>(null)

export function AcessibilidadeProvider({ children }: { children: React.ReactNode }) {
  // Always start with PADRAO so SSR and first client render match (no hydration mismatch)
  const [estado, setEstado] = useState<EstadoAcessibilidade>(PADRAO)

  // After mount, overwrite with persisted prefs + system defaults
  useEffect(() => {
    const s = lerStorage()
    const temSalvo = Boolean(localStorage.getItem('acessibilidade'))
    setEstado({
      ...s,
      darkMode:         temSalvo ? s.darkMode         : window.matchMedia('(prefers-color-scheme: dark)').matches,
      reduzirMovimento: temSalvo ? s.reduzirMovimento : window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })
  }, [])

  // Aplica CSS e persiste sempre que o estado mudar
  useEffect(() => {
    aplicarClasses(estado)
    localStorage.setItem('acessibilidade', JSON.stringify(estado))
  }, [estado])

  const atualizar = useCallback(<K extends keyof EstadoAcessibilidade>(
    chave: K,
    valor: EstadoAcessibilidade[K],
  ) => {
    setEstado(prev => ({ ...prev, [chave]: valor }))
  }, [])

  const alternar = useCallback((
    chave: keyof Pick<EstadoAcessibilidade, 'darkMode' | 'altoContraste' | 'fonteDislexia' | 'reduzirMovimento' | 'reguaLeitura'>
  ) => {
    setEstado(prev => ({ ...prev, [chave]: !prev[chave] }))
  }, [])

  return <Ctx.Provider value={{ estado, atualizar, alternar }}>{children}</Ctx.Provider>
}

export function useAcessibilidade() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAcessibilidade deve ser usado dentro de AcessibilidadeProvider')
  return ctx
}
