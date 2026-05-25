import { db } from '@/lib/firebase'
import {
  collection, addDoc, updateDoc, deleteDoc,
  doc, getDocs, serverTimestamp, Timestamp,
} from 'firebase/firestore'
import type { Evento, EventoFormData } from '@/types/evento'

const col = collection(db, 'eventos')

function tsToIso(ts: Timestamp | undefined | null): string | undefined {
  return ts ? ts.toDate().toISOString() : undefined
}

export async function listarEventos(): Promise<Evento[]> {
  const snap = await getDocs(col)
  return snap.docs.map(d => {
    const data = d.data()
    return {
      id:           d.id,
      titulo:       data.titulo as string,
      inicio:       tsToIso(data.inicio as Timestamp)!,
      fim:          tsToIso(data.fim as Timestamp | null),
      diaInteiro:   Boolean(data.diaInteiro),
      cor:          data.cor as string,
      descricao:    data.descricao as string | undefined,
      local:        data.local as string | undefined,
      categoria:    data.categoria as Evento['categoria'],
      criadoEm:     tsToIso(data.criadoEm as Timestamp),
      atualizadoEm: tsToIso(data.atualizadoEm as Timestamp),
    }
  })
}

export async function criarEvento(dados: EventoFormData): Promise<string> {
  const ref = await addDoc(col, {
    ...dados,
    inicio:       new Date(dados.inicio),
    fim:          dados.fim ? new Date(dados.fim) : null,
    criadoEm:     serverTimestamp(),
    atualizadoEm: serverTimestamp(),
  })
  return ref.id
}

export async function atualizarEvento(id: string, dados: Partial<EventoFormData>): Promise<void> {
  const payload: Record<string, unknown> = { ...dados, atualizadoEm: serverTimestamp() }
  if (dados.inicio) payload.inicio = new Date(dados.inicio)
  if (dados.fim)    payload.fim    = new Date(dados.fim)
  await updateDoc(doc(db, 'eventos', id), payload)
}

export async function removerEvento(id: string): Promise<void> {
  await deleteDoc(doc(db, 'eventos', id))
}
