'use client'
import { useState, useEffect } from 'react'

export function useReducedMotion() {
  const [reduzir, setReduzir] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    const salvo = localStorage.getItem('reduziuMovimento')
    if (salvo !== null) return salvo === 'true'
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const html = document.documentElement
    if (reduzir) {
      html.classList.add('reduzir-movimento')
    } else {
      html.classList.remove('reduzir-movimento')
    }
    localStorage.setItem('reduziuMovimento', String(reduzir))
  }, [reduzir])

  return { reduzir, alternar: () => setReduzir(r => !r), definir: setReduzir }
}
