'use client'
import { useState } from 'react'
import { useTTS } from '@/hooks/useTTS'
import { useAcessibilidade } from '@/hooks/useAcessibilidade'
import { ReguaLeitura } from '@/components/acessibilidade/ReguaLeitura'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'

const TEXTOS = [
  { id: 'evento1', titulo: 'Reunião de equipe', conteudo: 'Reunião de equipe na quinta-feira às 9 horas. Local: Sala de Conferências A. Pauta: alinhamento do sprint e revisão de metas.' },
  { id: 'evento2', titulo: 'Entrega do projeto', conteudo: 'Prazo de entrega do projeto na sexta-feira às 18 horas. Não esquecer de enviar o relatório final para o gestor.' },
  { id: 'evento3', titulo: 'Aniversário da Maria', conteudo: 'Aniversário da Maria no domingo. Presente sugerido: livro de acessibilidade digital.' },
]

export function Aba10TTS() {
  const { falando, pausado, suportado, ler, pausar, retomar, parar } = useTTS()
  const { estado, atualizar, alternar } = useAcessibilidade()
  const [textoAtivo, setTextoAtivo] = useState<string | null>(null)

  function lerTexto(id: string, texto: string) {
    if (falando && textoAtivo === id) {
      if (pausado) { retomar() } else { pausar() }
    } else {
      setTextoAtivo(id)
      ler(texto, estado.ttsVelocidade)
    }
  }

  return (
    <>
      <ReguaLeitura ativa={estado.reguaLeitura} />
      <SecaoDemoTutorial
        demoTitle="Leitura em voz alta (TTS) e régua de leitura"
        tutorialTitle="Implementar Text-to-Speech e VLibras"
        demo={
          <div className="space-y-5">
            {/* Aviso se não suportado */}
            {!suportado && (
              <div role="alert" className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 text-sm text-amber-800 dark:text-amber-200">
                ⚠️ Web Speech API não suportada neste navegador. Use Chrome, Edge ou Safari.
              </div>
            )}

            {/* Controles TTS globais */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Controles de voz</h3>
              <div className="flex flex-wrap gap-2">
                {falando && (
                  <>
                    <button
                      onClick={() => pausado ? retomar() : pausar()}
                      aria-label={pausado ? 'Retomar leitura' : 'Pausar leitura'}
                      className="px-3 py-1.5 text-xs rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
                    >
                      {pausado ? '▶️ Retomar' : '⏸️ Pausar'}
                    </button>
                    <button
                      onClick={() => { parar(); setTextoAtivo(null) }}
                      aria-label="Parar leitura"
                      className="px-3 py-1.5 text-xs rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
                    >
                      ⏹️ Parar
                    </button>
                  </>
                )}
                <span className={`text-xs px-3 py-1.5 rounded-lg ${falando ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`} role="status">
                  {falando ? (pausado ? '⏸️ Pausado' : '🔊 Lendo…') : '🔇 Parado'}
                </span>
              </div>

              {/* Velocidade */}
              <div>
                <label htmlFor="tts-vel-demo" className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mb-1">
                  <span>Velocidade da voz</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">{estado.ttsVelocidade.toFixed(1)}×</span>
                </label>
                <input
                  id="tts-vel-demo"
                  type="range"
                  min={0.5} max={2.0} step={0.25}
                  value={estado.ttsVelocidade}
                  onChange={e => atualizar('ttsVelocidade', Number(e.target.value))}
                  className="w-full accent-blue-600"
                  aria-valuemin={0.5} aria-valuemax={2.0}
                  aria-valuenow={estado.ttsVelocidade}
                  aria-valuetext={`${estado.ttsVelocidade.toFixed(1)} vezes`}
                />
              </div>
            </div>

            {/* Eventos com botão de leitura */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Eventos — clique em 🔊 para ouvir:</h3>
              {TEXTOS.map(t => (
                <div
                  key={t.id}
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-colors ${
                    textoAtivo === t.id && falando
                      ? 'border-blue-400 bg-blue-50 dark:bg-blue-950'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                  }`}
                >
                  <button
                    onClick={() => lerTexto(t.id, t.conteudo)}
                    aria-label={`${textoAtivo === t.id && falando && !pausado ? 'Pausar' : 'Ler'} evento: ${t.titulo}`}
                    disabled={!suportado}
                    className="flex-shrink-0 p-2 rounded-lg bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800 text-blue-700 dark:text-blue-300 transition-colors disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
                  >
                    {textoAtivo === t.id && falando && !pausado ? '⏸️' : '🔊'}
                  </button>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">{t.titulo}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{t.conteudo}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Régua de leitura */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div>
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Régua de leitura</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Escurece o restante da tela para focar na linha atual</p>
              </div>
              <button
                role="switch"
                aria-checked={estado.reguaLeitura}
                onClick={() => alternar('reguaLeitura')}
                className={`relative w-11 h-6 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${estado.reguaLeitura ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${estado.reguaLeitura ? 'translate-x-5' : ''}`} aria-hidden="true" />
                <span className="sr-only">{estado.reguaLeitura ? 'ativado' : 'desativado'}</span>
              </button>
            </div>

            {/* VLibras info */}
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-800 dark:text-emerald-200 space-y-2">
              <p className="font-semibold">🤟 VLibras (Língua Brasileira de Sinais)</p>
              <p>O widget do VLibras está integrado neste sistema. Procure o botão azul com o símbolo de acessibilidade no canto da tela para ativar a tradução em LIBRAS.</p>
              <p className="text-xs opacity-75">Widget fornecido pelo Governo Federal Brasileiro — gratuito para uso em sites públicos.</p>
            </div>
          </div>
        }
        tutorial={
          <>
            <PassoTutorial numero={1} titulo="Web Speech API — TTS nativo do navegador" defaultAberto>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                A Web Speech API é nativa em Chrome, Edge e Safari — sem necessidade de bibliotecas externas:
              </p>
              <BlocoCode
                linguagem="ts"
                arquivo="src/hooks/useTTS.ts"
                codigo={`'use client'
import { useState, useCallback } from 'react'

export function useTTS() {
  const [falando, setFalando] = useState(false)
  const [pausado, setPausado] = useState(false)

  const ler = useCallback((texto: string, velocidade = 1.0) => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()  // cancela leitura anterior

    const u = new SpeechSynthesisUtterance(texto)
    u.lang   = 'pt-BR'               // português brasileiro
    u.rate   = velocidade            // 0.5 a 2.0

    u.onstart = () => setFalando(true)
    u.onend   = () => { setFalando(false); setPausado(false) }
    u.onpause = () => setPausado(true)
    u.onresume = () => setPausado(false)

    window.speechSynthesis.speak(u)
  }, [])

  const pausar  = () => window.speechSynthesis?.pause()
  const retomar = () => window.speechSynthesis?.resume()
  const parar   = () => window.speechSynthesis?.cancel()

  return { falando, pausado, ler, pausar, retomar, parar }
}`}
              />
            </PassoTutorial>

            <PassoTutorial numero={2} titulo="Botão de TTS em eventos do calendário">
              <BlocoCode
                linguagem="tsx"
                codigo={`// Adicionar botão de leitura em cada evento
function EventoCard({ evento, velocidade }: { evento: Evento; velocidade: number }) {
  const { ler } = useTTS()

  const textoParaLer = [
    \`Evento: \${evento.titulo}\`,
    \`Data: \${new Date(evento.inicio).toLocaleString('pt-BR')}\`,
    evento.local      ? \`Local: \${evento.local}\`      : '',
    evento.descricao  ? \`Descrição: \${evento.descricao}\` : '',
  ].filter(Boolean).join('. ')

  return (
    <div>
      <h3>{evento.titulo}</h3>
      <button
        onClick={() => ler(textoParaLer, velocidade)}
        aria-label={\`Ler evento em voz alta: \${evento.titulo}\`}
      >
        <span aria-hidden="true">🔊</span>
      </button>
    </div>
  )
}`}
              />
            </PassoTutorial>

            <PassoTutorial numero={3} titulo="Régua de leitura">
              <BlocoCode
                linguagem="tsx"
                arquivo="src/components/acessibilidade/ReguaLeitura.tsx"
                codigo={`'use client'
import { useEffect, useState } from 'react'

export function ReguaLeitura({ ativa }: { ativa: boolean }) {
  const [y, setY] = useState(0)

  useEffect(() => {
    if (!ativa) return
    const fn = (e: MouseEvent) => setY(e.clientY)
    window.addEventListener('mousemove', fn)
    return () => window.removeEventListener('mousemove', fn)
  }, [ativa])

  if (!ativa) return null

  const h = 28  // metade da altura da régua

  return (
    <>
      {/* Sombra acima */}
      <div aria-hidden="true" style={{
        position:'fixed', top:0, left:0, right:0,
        height: Math.max(0, y - h),
        background:'rgba(0,0,0,0.5)', pointerEvents:'none', zIndex:9990,
      }} />
      {/* Sombra abaixo */}
      <div aria-hidden="true" style={{
        position:'fixed', top: y + h, left:0, right:0, bottom:0,
        background:'rgba(0,0,0,0.5)', pointerEvents:'none', zIndex:9990,
      }} />
    </>
  )
}`}
              />
            </PassoTutorial>

            <PassoTutorial numero={4} titulo="Integrar o widget VLibras">
              <BlocoCode
                linguagem="tsx"
                arquivo="src/components/acessibilidade/VLibras.tsx"
                codigo={`'use client'
import { useEffect } from 'react'

export function VLibras() {
  useEffect(() => {
    if (document.querySelector('[vw]')) return  // evita duplicar

    const wrapper = document.createElement('div')
    wrapper.setAttribute('vw', '')
    wrapper.innerHTML = \`
      <div vw-access-button class="active"></div>
      <div vw-plugin-wrapper>
        <div class="vw-plugin-top-wrapper"></div>
      </div>
    \`
    document.body.appendChild(wrapper)

    const script = document.createElement('script')
    script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js'
    script.onload = () => {
      // @ts-expect-error VLibras global
      new window.VLibras.Widget('https://vlibras.gov.br/app')
    }
    document.body.appendChild(script)
  }, [])

  return null  // não renderiza nada — o widget se insere no DOM
}`}
              />
            </PassoTutorial>

            <PassoTutorial numero={5} titulo="Atalho de teclado para TTS (Alt+R)">
              <BlocoCode
                linguagem="tsx"
                codigo={`// Ler texto selecionado ao pressionar Alt+R
useEffect(() => {
  const handler = (e: KeyboardEvent) => {
    if (e.altKey && e.key === 'r') {
      const selecionado = window.getSelection()?.toString().trim()
      if (selecionado) {
        ler(selecionado, velocidade)
      }
    }
    if (e.altKey && e.key === 'p') {
      falando ? (pausado ? retomar() : pausar()) : null
    }
    if (e.altKey && e.key === 's') {
      parar()
    }
  }
  window.addEventListener('keydown', handler)
  return () => window.removeEventListener('keydown', handler)
}, [falando, pausado, velocidade])`}
              />
            </PassoTutorial>
          </>
        }
      />
    </>
  )
}
