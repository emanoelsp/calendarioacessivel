'use client'
import { useEffect, useState } from 'react'

interface ReguaLeituraProps {
  ativa: boolean
  altura?: number
}

export function ReguaLeitura({ ativa, altura = 28 }: ReguaLeituraProps) {
  const [y, setY] = useState(0)

  useEffect(() => {
    if (!ativa) return
    const handler = (e: MouseEvent) => setY(e.clientY)
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [ativa])

  if (!ativa) return null

  return (
    <>
      {/* Sombra acima */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          height: Math.max(0, y - altura),
          background: 'rgba(0,0,0,0.45)',
          pointerEvents: 'none',
          zIndex: 9990,
          transition: 'height 0.05s linear',
        }}
      />
      {/* Linha de leitura */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: y - altura,
          left: 0, right: 0,
          height: altura * 2,
          background: 'rgba(255, 255, 150, 0.08)',
          border: '2px solid rgba(255,255,100,0.3)',
          pointerEvents: 'none',
          zIndex: 9990,
        }}
      />
      {/* Sombra abaixo */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: y + altura, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.45)',
          pointerEvents: 'none',
          zIndex: 9990,
          transition: 'top 0.05s linear',
        }}
      />
    </>
  )
}
