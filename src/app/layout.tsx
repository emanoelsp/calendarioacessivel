import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Providers } from './providers'
import { SkipLink } from '@/components/layout/SkipLink'
import { Header } from '@/components/layout/Header'
import { FiltrosDaltonismo } from '@/components/acessibilidade/FiltrosDaltonismo'
import { VLibras } from '@/components/acessibilidade/VLibras'

export const metadata: Metadata = {
  title: 'Calendário Acessível — React Full Calendar + Firebase + WCAG 2.1',
  description: 'Sistema de calendário interativo construído com Next.js, FullCalendar e Firebase, com implementação progressiva de acessibilidade digital (WCAG 2.1/2.2).',
  keywords: ['calendário', 'acessibilidade', 'WCAG', 'React', 'Firebase', 'FullCalendar'],
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8F9FA' },
    { media: '(prefers-color-scheme: dark)',  color: '#0F172A' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="h-full" suppressHydrationWarning>
      <head>
        {/* Inline script runs before React hydrates — prevents dark/contrast/motion flash */}
        <script dangerouslySetInnerHTML={{ __html: `
try {
  var raw = localStorage.getItem('acessibilidade');
  var p = raw ? JSON.parse(raw) : null;
  var cl = document.documentElement.classList;
  var dark = p ? p.darkMode : window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (dark) cl.add('dark-mode');
  if (p) {
    if (p.altoContraste)    cl.add('alto-contraste');
    if (p.fonteDislexia)    cl.add('fonte-dislexia');
    if (p.reduzirMovimento) cl.add('reduzir-movimento');
    if (p.filtroVisual && p.filtroVisual !== 'nenhum') cl.add('filtro-' + p.filtroVisual);
    if (p.tamanhoFonte)     document.documentElement.style.setProperty('--fonte-base', p.tamanhoFonte + 'px');
  }
} catch(e) {}
        `}} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--cor-fundo)] text-[var(--cor-texto)] antialiased">
        <Providers>
          {/* SVG invisível com matrizes de cor para filtros de daltonismo */}
          <FiltrosDaltonismo />

          {/* Skip link — primeiro elemento focável por teclado */}
          <SkipLink />

          {/* Header com toggle dark e painel de acessibilidade */}
          <Header />

          {/* Conteúdo principal */}
          <main
            id="conteudo-principal"
            tabIndex={-1}
            className="flex-1 focus:outline-none"
          >
            {children}
          </main>

          {/* Widget de Libras — carregado client-side */}
          <VLibras />
        </Providers>
      </body>
    </html>
  )
}
