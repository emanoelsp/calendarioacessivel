'use client'
import { useEffect, useRef } from 'react'

const SELETOR_FOCAVEIS = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

export function useFocusTrap(ativo: boolean) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ativo || !containerRef.current) return

    const container = containerRef.current
    const focaveis = Array.from(container.querySelectorAll<HTMLElement>(SELETOR_FOCAVEIS))
    const primeiro = focaveis[0]
    const ultimo   = focaveis[focaveis.length - 1]

    primeiro?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        container.dispatchEvent(new CustomEvent('fechar-trap'))
        return
      }
      if (e.key !== 'Tab') return

      if (e.shiftKey) {
        if (document.activeElement === primeiro) {
          e.preventDefault()
          ultimo?.focus()
        }
      } else {
        if (document.activeElement === ultimo) {
          e.preventDefault()
          primeiro?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [ativo])

  return containerRef
}
