'use client'
import { AcessibilidadeProvider } from '@/contexts/AcessibilidadeContext'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AcessibilidadeProvider>
      {children}
    </AcessibilidadeProvider>
  )
}
