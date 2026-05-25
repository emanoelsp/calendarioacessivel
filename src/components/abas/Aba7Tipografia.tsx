'use client'
import { useAcessibilidade } from '@/hooks/useAcessibilidade'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'

const TEXTO_DEMO = `A acessibilidade digital garante que pessoas com diferentes habilidades possam usar a web de forma independente. A dislexia afeta aproximadamente 15% da população global, tornando a leitura desafiadora quando o texto usa fontes com serifas complexas ou espaçamento inadequado.`

export function Aba7Tipografia() {
  const { estado, alternar, atualizar } = useAcessibilidade()

  return (
    <SecaoDemoTutorial
      demoTitle="Tipografia, dislexia e espaçamento"
      tutorialTitle="Implementar tipografia acessível"
      demo={
        <div className="space-y-5">
          {/* Controles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
            {/* Toggle dislexia */}
            <div>
              <label htmlFor="toggle-dislexia-demo" className="flex items-center justify-between cursor-pointer">
                <div>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Fonte OpenDyslexic</span>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Facilita leitura para dislexia</p>
                </div>
                <button
                  id="toggle-dislexia-demo"
                  role="switch"
                  aria-checked={estado.fonteDislexia}
                  onClick={() => alternar('fonteDislexia')}
                  className={`relative w-11 h-6 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${estado.fonteDislexia ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${estado.fonteDislexia ? 'translate-x-5' : ''}`} aria-hidden="true" />
                  <span className="sr-only">{estado.fonteDislexia ? 'ativado' : 'desativado'}</span>
                </button>
              </label>
            </div>

            {/* Tamanho fonte */}
            <div>
              <label htmlFor="fonte-size-demo" className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>Tamanho do texto</span>
                <span className="font-mono text-blue-600 dark:text-blue-400">{estado.tamanhoFonte}px</span>
              </label>
              <input
                id="fonte-size-demo"
                type="range"
                min={12} max={24} step={2}
                value={estado.tamanhoFonte}
                onChange={e => atualizar('tamanhoFonte', Number(e.target.value))}
                aria-valuemin={12} aria-valuemax={24}
                aria-valuenow={estado.tamanhoFonte}
                aria-valuetext={`${estado.tamanhoFonte} pixels`}
                className="w-full accent-blue-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-0.5"><span>12px</span><span>24px</span></div>
            </div>
          </div>

          {/* Preview de texto */}
          <div className="space-y-4 p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Prévia do texto
            </h3>

            <div style={{ fontSize: `${estado.tamanhoFonte}px`, lineHeight: 1.6, letterSpacing: '0.015em' }}
              className={estado.fonteDislexia ? 'font-dyslexic' : 'font-sans'}>
              <p>{TEXTO_DEMO}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              {[
                { label: 'line-height',     valor: '1.6' },
                { label: 'letter-spacing',  valor: '0.015em' },
                { label: 'font-size',       valor: `${estado.tamanhoFonte}px` },
              ].map(m => (
                <div key={m.label} className="bg-slate-50 dark:bg-slate-700 rounded-lg p-2">
                  <span className="text-slate-500 dark:text-slate-400 block">{m.label}</span>
                  <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">{m.valor}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Comparação de fontes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
              <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">Fonte padrão (Inter/Sans-serif)</div>
              <p className="font-sans text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                O calendário ajuda a organizar eventos de forma visual e intuitiva.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
              <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">OpenDyslexic</div>
              <p className="font-dyslexic text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                O calendário ajuda a organizar eventos de forma visual e intuitiva.
              </p>
            </div>
          </div>
        </div>
      }
      tutorial={
        <>
          <PassoTutorial numero={1} titulo="Carregar a fonte OpenDyslexic via CDN" defaultAberto>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Adicione o link da fonte no layout principal:
            </p>
            <BlocoCode
              linguagem="tsx"
              arquivo="src/app/layout.tsx (trecho)"
              codigo={`// Opção 1: Via link no head
<link
  rel="stylesheet"
  href="https://fonts.cdnfonts.com/css/opendyslexic"
/>

// Opção 2: Import CSS local (após baixar os arquivos)
// @import url('/fonts/OpenDyslexic.css');`}
            />
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Registrar a fonte no Tailwind CSS v4">
            <BlocoCode
              linguagem="css"
              arquivo="src/app/globals.css"
              codigo={`@import "tailwindcss";

/* Registrar a fonte como variante utilitária */
@theme {
  --font-dyslexic: 'OpenDyslexic', sans-serif;
}

/* Classe aplicada quando fonteDislexia = true */
html.fonte-dislexia body,
html.fonte-dislexia h1,
html.fonte-dislexia h2,
html.fonte-dislexia p {
  font-family: 'OpenDyslexic', sans-serif;
  line-height: 1.8;
  letter-spacing: 0.05em;
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Unidades relativas — WCAG 1.4.4">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Nunca use <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">px</code> fixo para tamanhos de fonte. Use <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">rem</code> ou <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">em</code>:
            </p>
            <BlocoCode
              linguagem="css"
              codigo={`/* ❌ Errado: px travados, não redimensionam com o navegador */
body { font-size: 16px; }
h1   { font-size: 32px; }

/* ✅ Correto: rem baseado no root (1rem = 16px padrão) */
body { font-size: 1rem; }      /* 16px */
h1   { font-size: 2rem; }      /* 32px */
small{ font-size: 0.875rem; }  /* 14px */

/* CSS Custom Property com escala fluida */
:root {
  --fonte-base: clamp(1rem, 2vw, 1.125rem);
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="Espaçamentos mínimos — WCAG 1.4.12">
            <BlocoCode
              linguagem="css"
              codigo={`/* Critério 1.4.12 — Espaçamento de texto:
   - line-height   ≥ 1.5× o tamanho da fonte
   - letter-spacing ≥ 0.12× o tamanho da fonte
   - word-spacing  ≥ 0.16× o tamanho da fonte
   - Espaço entre parágrafos ≥ 2× o tamanho da fonte
*/
body {
  line-height: 1.6;          /* ≥ 1.5 ✓ */
  letter-spacing: 0.015em;   /* ≥ 0.012 ✓ */
  word-spacing: 0.2em;       /* ≥ 0.016 ✓ */
}
p + p {
  margin-top: 2em;           /* ≥ 2× fonte ✓ */
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={5} titulo="Controle de tamanho de fonte pelo usuário">
            <BlocoCode
              linguagem="tsx"
              codigo={`// Slider que atualiza CSS Custom Property --fonte-base
<input
  type="range"
  min={12}
  max={24}
  step={2}
  value={tamanhoFonte}
  onChange={(e) => {
    const px = Number(e.target.value)
    setTamanhoFonte(px)
    document.documentElement.style.setProperty('--fonte-base', \`\${px}px\`)
    localStorage.setItem('tamanhoFonte', String(px))
  }}
  // Atributos ARIA para leitores de tela
  aria-valuemin={12}
  aria-valuemax={24}
  aria-valuenow={tamanhoFonte}
  aria-valuetext={\`\${tamanhoFonte} pixels\`}
/>`}
            />
          </PassoTutorial>
        </>
      }
    />
  )
}
