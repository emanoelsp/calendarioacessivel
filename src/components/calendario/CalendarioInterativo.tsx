'use client'
import { useCallback, useMemo, useRef } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin  from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction'
import type { EventClickArg, EventChangeArg, EventInput } from '@fullcalendar/core'
import type { Evento } from '@/types/evento'
import { CATEGORIAS } from '@/types/evento'

interface CalendarioInterativoProps {
  eventos: Evento[]
  onDateClick?: (dataStr: string, diaInteiro: boolean) => void
  onEventoClick?: (evento: Evento) => void
  onEventoMoved?: (id: string, inicio: string, fim: string | undefined) => void
  carregando?: boolean
}

export function CalendarioInterativo({
  eventos,
  onDateClick,
  onEventoClick,
  onEventoMoved,
  carregando = false,
}: CalendarioInterativoProps) {
  const calRef = useRef<FullCalendar>(null)

  const eventInputs = useMemo<EventInput[]>(() =>
    eventos.map(e => ({
      id:            e.id,
      title:         e.titulo,
      start:         e.inicio,
      end:           e.fim,
      allDay:        e.diaInteiro,
      backgroundColor: e.cor || CATEGORIAS[e.categoria]?.cor || '#3B82F6',
      borderColor:   'transparent',
      extendedProps: {
        descricao: e.descricao,
        local:     e.local,
        categoria: e.categoria,
        original:  e,
      },
    })),
  [eventos])

  const handleDateClick = useCallback((info: DateClickArg) => {
    onDateClick?.(info.dateStr, info.allDay)
  }, [onDateClick])

  const handleEventClick = useCallback((info: EventClickArg) => {
    const original = info.event.extendedProps.original as Evento
    onEventoClick?.(original)
  }, [onEventoClick])

  const handleEventChange = useCallback((info: EventChangeArg) => {
    onEventoMoved?.(
      info.event.id,
      info.event.startStr,
      info.event.endStr || undefined,
    )
  }, [onEventoMoved])

  return (
    <div className="relative">
      {/* Loading overlay */}
      {carregando && (
        <div
          className="absolute inset-0 bg-white/70 dark:bg-slate-900/70 z-10 flex items-center justify-center rounded-xl"
          role="status"
          aria-label="Carregando eventos"
        >
          <div className="flex flex-col items-center gap-2 text-slate-600 dark:text-slate-300">
            <span className="text-3xl animate-spin" aria-hidden="true">⏳</span>
            <span className="text-sm font-medium">Carregando eventos…</span>
          </div>
        </div>
      )}

      {/* Legenda de categorias */}
      <div className="flex flex-wrap gap-3 mb-3" role="list" aria-label="Legenda de categorias">
        {Object.entries(CATEGORIAS).map(([key, cat]) => (
          <div key={key} role="listitem" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <span
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: cat.cor }}
              aria-hidden="true"
            />
            <span aria-hidden="true">{cat.icone}</span>
            <span>{cat.label}</span>
          </div>
        ))}
      </div>

      <div className="fc-wrapper dark:fc-dark">
        <FullCalendar
          ref={calRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          locale="pt-br"
          height="auto"
          headerToolbar={{
            left:   'prev,next today',
            center: 'title',
            right:  'dayGridMonth,timeGridWeek,timeGridDay',
          }}
          buttonText={{
            today: 'Hoje',
            month: 'Mês',
            week:  'Semana',
            day:   'Dia',
          }}
          selectable={true}
          editable={true}
          events={eventInputs}
          dateClick={handleDateClick}
          eventClick={handleEventClick}
          eventChange={handleEventChange}
          eventContent={(arg) => ({
            html: `
              <span style="margin-right:3px;font-size:12px" aria-hidden="true">
                ${CATEGORIAS[arg.event.extendedProps.categoria as Evento['categoria']]?.icone ?? '📌'}
              </span>
              <span style="font-size:12px;font-weight:600">${arg.event.title}</span>
              ${arg.event.extendedProps.local
                ? `<span class="sr-only">, local: ${arg.event.extendedProps.local}</span>`
                : ''}
            `,
          })}
          nowIndicator={true}
          navLinks={true}
          dayMaxEvents={3}
        />
      </div>
    </div>
  )
}
