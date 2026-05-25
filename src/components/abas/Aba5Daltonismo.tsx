'use client'
import { useAcessibilidade, type FiltroVisual } from '@/hooks/useAcessibilidade'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'

const FILTROS: { valor: FiltroVisual; label: string; desc: string }[] = [
  { valor: 'nenhum',       label: 'Visão normal',   desc: 'Sem filtro aplicado' },
  { valor: 'protanopia',   label: 'Protanopia',     desc: 'Ausência de cones vermelhos' },
  { valor: 'deuteranopia', label: 'Deuteranopia',   desc: 'Ausência de cones verdes (mais comum)' },
  { valor: 'tritanopia',   label: 'Tritanopia',     desc: 'Ausência de cones azuis' },
  { valor: 'acromatopsia', label: 'Acromatopsia',   desc: 'Visão totalmente em escala de cinza' },
]

const EVENTOS_DEMO = [
  { titulo: 'Reunião',        cor: '#3B82F6', icone: '📅', cat: 'Reunião'   },
  { titulo: 'Prazo entrega',  cor: '#EF4444', icone: '⏰', cat: 'Prazo'     },
  { titulo: 'Academia',       cor: '#10B981', icone: '👤', cat: 'Pessoal'   },
  { titulo: 'Treinamento',    cor: '#8B5CF6', icone: '📌', cat: 'Outro'     },
]

export function Aba5Daltonismo() {
  const { estado, atualizar } = useAcessibilidade()

  return (
    <SecaoDemoTutorial
      demoTitle="Daltonismo e percepção visual"
      tutorialTitle="Implementar acessibilidade visual por cor"
      demo={
        <div className="space-y-5">
          {/* Seletor de filtro */}
          <fieldset className="border border-slate-200 dark:border-slate-700 rounded-xl p-4">
            <legend className="text-sm font-semibold text-slate-700 dark:text-slate-300 px-2">
              Simular tipo de visão
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-2">
              {FILTROS.map(f => (
                <label key={f.valor} className="flex items-start gap-3 cursor-pointer p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <input
                    type="radio"
                    name="filtro-visual"
                    value={f.valor}
                    checked={estado.filtroVisual === f.valor}
                    onChange={() => atualizar('filtroVisual', f.valor)}
                    className="mt-0.5 accent-blue-600"
                  />
                  <div>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{f.label}</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">{f.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Eventos com redundância visual */}
          <div>
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
              Eventos com ícone + texto + cor (distinção sem depender exclusivamente da cor)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {EVENTOS_DEMO.map(e => (
                <div
                  key={e.titulo}
                  className="rounded-xl p-3 text-white text-sm font-medium shadow-sm flex flex-col gap-1"
                  style={{ backgroundColor: e.cor }}
                  role="listitem"
                >
                  <span aria-hidden="true" className="text-xl">{e.icone}</span>
                  <span>{e.titulo}</span>
                  <span className="text-xs opacity-80 font-normal">{e.cat}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Altere o filtro acima e veja como os eventos ainda são distinguíveis mesmo sem as cores originais — graças ao ícone e rótulo textual.
            </p>
          </div>

          {/* Legenda */}
          <div
            role="list"
            aria-label="Legenda de categorias"
            className="flex flex-wrap gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800"
          >
            {EVENTOS_DEMO.map(e => (
              <div key={e.titulo} role="listitem" className="flex items-center gap-2 text-sm">
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: e.cor }} aria-hidden="true" />
                <span aria-hidden="true">{e.icone}</span>
                <span className="text-slate-700 dark:text-slate-300">{e.cat}</span>
              </div>
            ))}
          </div>
        </div>
      }
      tutorial={
        <>
          <PassoTutorial numero={1} titulo="WCAG 1.4.1 — Independência de cor" defaultAberto>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Informações críticas não devem depender <strong>exclusivamente</strong> da cor. Sempre adicione redundância visual:
            </p>
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
              <table className="min-w-full text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    {['❌ Errado', '✅ Correto'].map(h => <th key={h} className="px-4 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 dark:border-slate-700">
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">Borda vermelha = erro</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">Ícone ⚠️ + borda vermelha + texto de erro</td>
                  </tr>
                  <tr className="border-t border-slate-100 dark:border-slate-700">
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">Evento azul = reunião</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">Ícone 📅 + &quot;Reunião&quot; + cor azul</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Filtros SVG para simulação de daltonismo">
            <BlocoCode
              linguagem="tsx"
              arquivo="src/components/acessibilidade/FiltrosDaltonismo.tsx"
              codigo={`// SVG invisível inserido no <body> com matrizes de cor
export function FiltrosDaltonismo() {
  return (
    <svg aria-hidden="true" style={{ position:'absolute', width:0, height:0 }}>
      <defs>
        <filter id="filtro-protanopia">
          <feColorMatrix type="matrix" values="
            0.567 0.433 0     0 0
            0.558 0.442 0     0 0
            0     0.242 0.758 0 0
            0     0     0     1 0" />
        </filter>
        <filter id="filtro-deuteranopia">
          <feColorMatrix type="matrix" values="
            0.625 0.375 0   0 0
            0.7   0.3   0   0 0
            0     0.3   0.7 0 0
            0     0     0   1 0" />
        </filter>
        <filter id="filtro-tritanopia">
          <feColorMatrix type="matrix" values="
            0.95  0.05  0     0 0
            0     0.433 0.567 0 0
            0     0.475 0.525 0 0
            0     0     0     1 0" />
        </filter>
      </defs>
    </svg>
  )
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Aplicar filtros via classe CSS no html">
            <BlocoCode
              linguagem="css"
              arquivo="src/app/globals.css (trecho)"
              codigo={`html.filtro-protanopia   { filter: url('#filtro-protanopia');   }
html.filtro-deuteranopia { filter: url('#filtro-deuteranopia'); }
html.filtro-tritanopia   { filter: url('#filtro-tritanopia');   }
html.filtro-acromatopsia { filter: grayscale(100%);              }`}
            />
            <BlocoCode
              linguagem="ts"
              codigo={`// Adicionar/remover classe ao ativar o filtro
const FILTROS = ['protanopia', 'deuteranopia', 'tritanopia', 'acromatopsia']
FILTROS.forEach(f => document.documentElement.classList.remove(\`filtro-\${f}\`))
if (filtroSelecionado !== 'nenhum') {
  document.documentElement.classList.add(\`filtro-\${filtroSelecionado}\`)
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="Evento com redundância visual no FullCalendar">
            <BlocoCode
              linguagem="tsx"
              codigo={`// eventContent: renderiza ícone + título + rótulo para leitores de tela
eventContent={(arg) => ({
  html: \`
    <span aria-hidden="true" style="font-size:12px;margin-right:3px">
      \${CATEGORIAS[arg.event.extendedProps.categoria].icone}
    </span>
    <span style="font-size:12px;font-weight:600">
      \${arg.event.title}
    </span>
    <span class="sr-only">
      , categoria: \${CATEGORIAS[arg.event.extendedProps.categoria].label}
    </span>
  \`,
})}`}
            />
          </PassoTutorial>
        </>
      }
    />
  )
}
