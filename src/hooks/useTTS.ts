'use client'
import { useState, useRef, useCallback } from 'react'

export function useTTS() {
  const [falando,   setFalando]   = useState(false)
  const [pausado,   setPausado]   = useState(false)
  const suportado = typeof window !== 'undefined' && 'speechSynthesis' in window
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  const ler = useCallback((texto: string, velocidade = 1.0, volume = 1.0) => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()

    const u = new SpeechSynthesisUtterance(texto)
    u.lang   = 'pt-BR'
    u.rate   = velocidade
    u.volume = volume

    u.onstart  = () => { setFalando(true);  setPausado(false) }
    u.onend    = () => { setFalando(false); setPausado(false) }
    u.onpause  = () => setPausado(true)
    u.onresume = () => setPausado(false)

    utteranceRef.current = u
    window.speechSynthesis.speak(u)
  }, [])

  const pausar  = useCallback(() => { window.speechSynthesis?.pause();  setPausado(true)  }, [])
  const retomar = useCallback(() => { window.speechSynthesis?.resume(); setPausado(false) }, [])
  const parar   = useCallback(() => {
    window.speechSynthesis?.cancel()
    setFalando(false)
    setPausado(false)
  }, [])

  return { falando, pausado, suportado, ler, pausar, retomar, parar }
}
