'use client'
import { useAcessibilidade } from '@/hooks/useAcessibilidade'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'

const PARES = [
  { fundo: '#FFFFFF', texto: '#767676', razao: '4.48:1', nivel: 'AA ✓', ok: true },
  { fundo: '#FFFFFF', texto: '#595959', razao: '7.0:1',  nivel: 'AAA ✓', ok: true },
  { fundo: '#FFFFFF', texto: '#AAAAAA', razao: '2.32:1', nivel: 'Falha ✗', ok: false },
  { fundo: '#000000', texto: '#FFFF00', razao: '19.6:1', nivel: 'AAA ✓', ok: true },
]

export function Aba6Contraste() {
  const { estado, alternar } = useAcessibilidade()

  return (
    <SecaoDemoTutorial
      demoTitle="Contraste, dark mode e fotofobia"
      tutorialTitle="Implementar temas e contraste corretos"
      demo={
        <div className="space-y-5">
          {/* Controles */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => alternar('darkMode')}
              aria-pressed={estado.darkMode}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-slate-300 dark:border-slate-600 hover:border-blue-400 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <span aria-hidden="true">{estado.darkMode ? '☀️' : '🌙'}</span>
              {estado.darkMode ? 'Modo Claro' : 'Modo Escuro'}
            </button>
            <button
              onClick={() => alternar('altoContraste')}
              aria-pressed={estado.altoContraste}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-slate-300 dark:border-slate-600 hover:border-blue-400 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <span aria-hidden="true">◑</span>
              Alto Contraste {estado.altoContraste ? '(ON)' : '(OFF)'}
            </button>
          </div>

          {/* Exemplos de contraste */}
          <div>
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
              Razões de contraste (WCAG 1.4.3 — mínimo 4.5:1 para texto)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PARES.map(p => (
                <div
                  key={p.texto + p.fundo}
                  className="rounded-xl p-4 border-2"
                  style={{ backgroundColor: p.fundo, borderColor: p.ok ? '#22c55e' : '#ef4444' }}
                >
                  <p style={{ color: p.texto }} className="font-medium text-sm">
                    Texto de exemplo nesta cor
                  </p>
                  <p style={{ color: p.texto }} className="text-xs mt-1 opacity-80">
                    Fundo: {p.fundo} / Texto: {p.texto}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${p.ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {p.razao}
                    </span>
                    <span className={`text-xs ${p.ok ? 'text-green-700' : 'text-red-600'}`}>
                      {p.nivel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info fotofobia */}
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-4 text-sm text-blue-800 dark:text-blue-200">
            <strong>Fotofobia:</strong> O fundo padrão deste sistema usa{' '}
            <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">#F8F9FA</code> (off-white)
            em vez de <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">#FFFFFF</code> (branco puro),
            reduzindo a fadiga ocular para usuários com alta sensibilidade à luz.
          </div>
        </div>
      }
      tutorial={
        <>
          <PassoTutorial numero={1} titulo="CSS Custom Properties para temas" defaultAberto>
            <BlocoCode
              linguagem="css"
              arquivo="src/app/globals.css"
              codigo={`:root {
  --cor-fundo:     #F8F9FA;   /* off-white — evita branco puro (fotofobia) */
  --cor-texto:     #212529;
  --cor-primaria:  #0066CC;
  --cor-borda:     #DEE2E6;
  --cor-foco:      #FF6600;   /* laranja — contraste em fundo claro e escuro */
}

/* Dark mode automático (preferência do SO) */
@media (prefers-color-scheme: dark) {
  :root {
    --cor-fundo:    #0F172A;
    --cor-texto:    #E2E8F0;
    --cor-primaria: #60A5FA;
    --cor-borda:    #334155;
  }
}

/* Dark mode manual via classe */
html.dark-mode {
  --cor-fundo:    #0F172A;
  --cor-texto:    #E2E8F0;
  --cor-primaria: #60A5FA;
  --cor-borda:    #334155;
}

/* Alto contraste */
html.alto-contraste {
  --cor-fundo:    #000000;
  --cor-texto:    #FFFFFF;
  --cor-primaria: #FFFF00;
  --cor-borda:    #FFFFFF;
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Cálculo de razão de contraste (WCAG 1.4.3)">
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
              <table className="min-w-full text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    {['Tipo de conteúdo', 'Nível AA (mínimo)', 'Nível AAA (ideal)'].map(h =>
                      <th key={h} className="px-4 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{h}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {[
                    ['Texto normal (< 18pt)',       '4.5:1', '7:1'],
                    ['Texto grande (≥ 18pt ou negrito ≥ 14pt)', '3:1', '4.5:1'],
                    ['Componentes interativos',     '3:1', '—'],
                    ['Imagens de texto',            '4.5:1', '7:1'],
                  ].map(row => (
                    <tr key={row[0]} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      {row.map((cell, i) => <td key={i} className="px-4 py-2 text-slate-600 dark:text-slate-300">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Toggle de dark mode em React">
            <BlocoCode
              linguagem="tsx"
              codigo={`// Hook que sincroniza o estado com a classe no <html>
function useDarkMode() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const salvo = localStorage.getItem('darkMode')
    return salvo !== null
      ? salvo === 'true'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark-mode', dark)
    localStorage.setItem('darkMode', String(dark))
  }, [dark])

  return { dark, toggle: () => setDark(d => !d) }
}

// No componente
const { dark, toggle } = useDarkMode()
<button onClick={toggle} aria-pressed={dark}>
  {dark ? 'Modo Claro' : 'Modo Escuro'}
</button>`}
            />
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="Prevenção de convulsões — WCAG 2.3.1">
            <BlocoCode
              linguagem="css"
              codigo={`/* ✅ Seguro: animação suave com opacity e transform */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ❌ Proibido: piscar mais de 3x/segundo */
/* animation: piscar 0.2s step-end infinite; */

/* Regra: nunca use animation-iteration-count: infinite
   em elementos que piscam ou mudam de cor bruscamente */`}
            />
          </PassoTutorial>
        </>
      }
    />
  )
}
