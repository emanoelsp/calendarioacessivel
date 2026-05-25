'use client'
import { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'
import type { Evento } from '@/types/evento'
import { CATEGORIAS } from '@/types/evento'
import { criarSwal } from '@/lib/swalConfig'

const CalendarioInterativo = dynamic(
  () => import('@/components/calendario/CalendarioInterativo').then(m => ({ default: m.CalendarioInterativo })),
  { ssr: false, loading: () => <div className="h-96 animate-pulse bg-slate-100 rounded-xl" /> }
)

function gerarId() {
  return Math.random().toString(36).slice(2, 9)
}

function criarEventosDemoIniciais(): Evento[] {
  const hoje = new Date().toISOString().split('T')[0]
  const doisDias = new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0]
  return [
    {
      id: 'demo1', titulo: 'Reunião de equipe',
      inicio: `${hoje}T09:00:00`, fim: `${hoje}T10:00:00`,
      diaInteiro: false, cor: '#3B82F6', categoria: 'reuniao', descricao: 'Reunião semanal de alinhamento',
    },
    {
      id: 'demo2', titulo: 'Entrega do projeto',
      inicio: doisDias,
      diaInteiro: true, cor: '#EF4444', categoria: 'prazo',
    },
  ]
}

export function Aba1FullCalendar() {
  const [eventos, setEventos] = useState<Evento[]>(criarEventosDemoIniciais)

  const handleDateClick = useCallback(async (dataStr: string, diaInteiro: boolean) => {
    const Swal = await criarSwal()
    const { value } = await Swal.fire({
      title: 'Novo evento',
      html: `
        <label for="sw-titulo" style="display:block;text-align:left;font-weight:600;margin-bottom:4px">Título *</label>
        <input id="sw-titulo" class="swal2-input" placeholder="Nome do evento" style="margin:0 0 12px" />

        <label for="sw-cat" style="display:block;text-align:left;font-weight:600;margin-bottom:4px">Categoria</label>
        <select id="sw-cat" class="swal2-input" style="margin:0">
          ${Object.entries(CATEGORIAS).map(([k, v]) => `<option value="${k}">${v.icone} ${v.label}</option>`).join('')}
        </select>
      `,
      showCancelButton: true,
      confirmButtonText: 'Criar',
      cancelButtonText: 'Cancelar',
      focusConfirm: false,
      preConfirm: () => {
        const titulo = (document.getElementById('sw-titulo') as HTMLInputElement).value.trim()
        const categoria = (document.getElementById('sw-cat') as HTMLSelectElement).value as Evento['categoria']
        if (!titulo) { Swal.showValidationMessage('O título é obrigatório'); return false }
        return { titulo, categoria }
      },
    })
    if (value) {
      const novoEvento: Evento = {
        id: gerarId(),
        titulo: value.titulo,
        inicio: diaInteiro ? dataStr : dataStr,
        diaInteiro,
        cor: CATEGORIAS[value.categoria as Evento['categoria']].cor,
        categoria: value.categoria,
      }
      setEventos(prev => [...prev, novoEvento])
    }
  }, [])

  const handleEventoClick = useCallback(async (evento: Evento) => {
    const Swal = await criarSwal()
    const { isDenied, isDismissed, dismiss } = await Swal.fire({
      title: `${CATEGORIAS[evento.categoria]?.icone ?? ''} ${evento.titulo}`,
      html: `
        <div style="text-align:left">
          <p><strong>Data:</strong> ${new Date(evento.inicio).toLocaleString('pt-BR')}</p>
          ${evento.local ? `<p><strong>Local:</strong> ${evento.local}</p>` : ''}
          ${evento.descricao ? `<p><strong>Descrição:</strong> ${evento.descricao}</p>` : ''}
        </div>
      `,
      showCancelButton: true,
      showDenyButton: true,
      confirmButtonText: 'Fechar',
      denyButtonText: 'Remover',
      cancelButtonText: 'Editar',
      focusCancel: false,
    })
    if (isDismissed && dismiss === 'cancel') {
      // Editar
      const { value: novoTitulo } = await Swal.fire({
        title: 'Editar evento',
        input: 'text',
        inputValue: evento.titulo,
        inputLabel: 'Título',
        showCancelButton: true,
        confirmButtonText: 'Salvar',
      })
      if (novoTitulo) {
        setEventos(prev => prev.map(e => e.id === evento.id ? { ...e, titulo: novoTitulo } : e))
      }
    } else if (isDenied) {
      // Remover (denyButton)
      const { isConfirmed: confirmou } = await Swal.fire({
        title: 'Remover evento?',
        text: `"${evento.titulo}" será removido permanentemente.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sim, remover',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#ef4444',
        focusCancel: true,
      })
      if (confirmou) {
        setEventos(prev => prev.filter(e => e.id !== evento.id))
      }
    }
  }, [])

  const handleEventoMoved = useCallback((id: string, inicio: string, fim: string | undefined) => {
    setEventos(prev => prev.map(e => e.id === id ? { ...e, inicio, fim } : e))
  }, [])

  return (
    <SecaoDemoTutorial
      demoTitle="Calendário interativo (estado local)"
      tutorialTitle="Como usar o React Full Calendar"
      demo={
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            Clique em qualquer data para criar um evento • Clique em um evento para ver detalhes • Arraste para mover
          </p>
          <CalendarioInterativo
            eventos={eventos}
            onDateClick={handleDateClick}
            onEventoClick={handleEventoClick}
            onEventoMoved={handleEventoMoved}
          />
        </div>
      }
      tutorial={
        <>
          <PassoTutorial numero={1} titulo="Instalar as dependências" defaultAberto>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No terminal, instale os pacotes do FullCalendar:
            </p>
            <BlocoCode
              linguagem="bash"
              codigo={`npm install @fullcalendar/react @fullcalendar/core \\
  @fullcalendar/daygrid @fullcalendar/timegrid @fullcalendar/interaction`}
            />
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Criar os tipos TypeScript">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Defina a interface do evento para tipagem forte em todo o projeto:
            </p>
            <BlocoCode
              linguagem="ts"
              arquivo="src/types/evento.ts"
              codigo={`export interface Evento {
  id: string
  titulo: string
  inicio: string        // ISO 8601: "2026-05-25T10:00:00"
  fim?: string
  diaInteiro: boolean
  cor: string
  descricao?: string
  local?: string
  categoria: 'reuniao' | 'prazo' | 'pessoal' | 'outro'
}

export const CATEGORIAS = {
  reuniao:  { label: 'Reunião',  icone: '📅', cor: '#3B82F6' },
  prazo:    { label: 'Prazo',    icone: '⏰', cor: '#EF4444' },
  pessoal:  { label: 'Pessoal', icone: '👤', cor: '#10B981' },
  outro:    { label: 'Outro',    icone: '📌', cor: '#8B5CF6' },
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Criar o componente CalendarioInterativo">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Crie o componente que encapsula o FullCalendar. Note o <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">{`'use client'`}</code> no topo — FullCalendar acessa o DOM e não funciona no lado do servidor.
            </p>
            <BlocoCode
              linguagem="tsx"
              arquivo="src/components/calendario/CalendarioInterativo.tsx"
              codigo={`'use client'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin  from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import type { EventInput } from '@fullcalendar/core'
import type { Evento } from '@/types/evento'

interface Props {
  eventos: Evento[]
  onDateClick?: (dataStr: string, diaInteiro: boolean) => void
  onEventoClick?: (evento: Evento) => void
  onEventoMoved?: (id: string, inicio: string, fim?: string) => void
}

export function CalendarioInterativo({ eventos, onDateClick, onEventoClick, onEventoMoved }: Props) {
  const eventInputs: EventInput[] = eventos.map(e => ({
    id:    e.id,
    title: e.titulo,
    start: e.inicio,
    end:   e.fim,
    allDay: e.diaInteiro,
    backgroundColor: e.cor,
  }))

  return (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      locale="pt-br"
      height="auto"
      headerToolbar={{
        left:   'prev,next today',
        center: 'title',
        right:  'dayGridMonth,timeGridWeek,timeGridDay',
      }}
      selectable
      editable
      events={eventInputs}
      dateClick={(info) => onDateClick?.(info.dateStr, info.allDay)}
      eventClick={(info) => {
        const original = info.event.extendedProps.original as Evento
        onEventoClick?.(original)
      }}
      eventChange={(info) => {
        onEventoMoved?.(info.event.id, info.event.startStr, info.event.endStr || undefined)
      }}
    />
  )
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="Usar com dynamic import (SSR seguro)">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Em páginas Next.js, importe o calendário com <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">dynamic</code> e <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">ssr: false</code> para evitar erros de hydration:
            </p>
            <BlocoCode
              linguagem="tsx"
              arquivo="src/app/page.tsx (trecho)"
              codigo={`import dynamic from 'next/dynamic'

const CalendarioInterativo = dynamic(
  () => import('@/components/calendario/CalendarioInterativo')
         .then(m => ({ default: m.CalendarioInterativo })),
  { ssr: false, loading: () => <div className="h-96 animate-pulse bg-slate-100 rounded-xl" /> }
)`}
            />
          </PassoTutorial>

          <PassoTutorial numero={5} titulo="Gerenciar eventos com useState">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Para a versão local (sem banco de dados), use <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">useState</code> para armazenar e atualizar os eventos:
            </p>
            <BlocoCode
              linguagem="tsx"
              codigo={`const [eventos, setEventos] = useState<Evento[]>([])

// Criar
function criar(dados: Omit<Evento, 'id'>) {
  const novo: Evento = { ...dados, id: crypto.randomUUID() }
  setEventos(prev => [...prev, novo])
}

// Atualizar (ex: drag-and-drop)
function mover(id: string, inicio: string, fim?: string) {
  setEventos(prev => prev.map(e => e.id === id ? { ...e, inicio, fim } : e))
}

// Remover
function remover(id: string) {
  setEventos(prev => prev.filter(e => e.id !== id))
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={6} titulo="Propriedades principais do FullCalendar">
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
              <table className="min-w-full text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    {['Propriedade', 'Tipo', 'Descrição'].map(h => (
                      <th key={h} className="px-4 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {[
                    ['plugins', 'PluginDef[]', 'Ativa views: dayGrid, timeGrid, interaction'],
                    ['initialView', 'string', 'Vista inicial: dayGridMonth, timeGridWeek, timeGridDay'],
                    ['locale', 'string', 'Localização: "pt-br"'],
                    ['selectable', 'boolean', 'Permite seleção de intervalos'],
                    ['editable', 'boolean', 'Habilita drag & drop e resize'],
                    ['events', 'EventInput[]', 'Array de eventos a exibir'],
                    ['dateClick', 'callback', 'Clique em data vazia'],
                    ['eventClick', 'callback', 'Clique em evento existente'],
                    ['eventChange', 'callback', 'Evento movido ou redimensionado'],
                  ].map(([p, t, d]) => (
                    <tr key={p} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="px-4 py-2 font-mono text-blue-600 dark:text-blue-400">{p}</td>
                      <td className="px-4 py-2 text-slate-500 dark:text-slate-400">{t}</td>
                      <td className="px-4 py-2 text-slate-600 dark:text-slate-300">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </PassoTutorial>
        </>
      }
    />
  )
}
