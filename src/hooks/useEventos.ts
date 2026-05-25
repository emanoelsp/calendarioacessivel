'use client'
import { useState, useEffect, useCallback } from 'react'
import { listarEventos, criarEvento, atualizarEvento, removerEvento } from '@/services/eventosService'
import type { Evento, EventoFormData } from '@/types/evento'

export function useEventos() {
  const [eventos,    setEventos]    = useState<Evento[]>([])
  const [carregando, setCarregando] = useState(true)   // inicia como true — já está carregando
  const [erro,       setErro]       = useState<string | null>(null)

  const recarregar = useCallback(async () => {
    setErro(null)
    try {
      const lista = await listarEventos()
      setEventos(lista)
    } catch (e) {
      setErro('Erro ao carregar eventos. Verifique as credenciais do Firebase.')
      console.error(e)
    } finally {
      setCarregando(false)
    }
  }, [])

  // Carregamento inicial — async function dentro do effect evita setState síncrono
  useEffect(() => {
    let cancelado = false
    async function carregar() {
      try {
        const lista = await listarEventos()
        if (!cancelado) setEventos(lista)
      } catch (e) {
        if (!cancelado) setErro('Erro ao carregar eventos. Verifique as credenciais do Firebase.')
        console.error(e)
      } finally {
        if (!cancelado) setCarregando(false)
      }
    }
    carregar()
    return () => { cancelado = true }
  }, [])

  const criar     = useCallback(async (d: EventoFormData)              => { await criarEvento(d);        recarregar() }, [recarregar])
  const atualizar = useCallback(async (id: string, d: Partial<EventoFormData>) => { await atualizarEvento(id, d);  recarregar() }, [recarregar])
  const remover   = useCallback(async (id: string)                     => { await removerEvento(id);     recarregar() }, [recarregar])

  return { eventos, carregando, erro, criar, atualizar, remover, recarregar }
}
