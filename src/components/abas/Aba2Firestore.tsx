'use client'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import { useEventos } from '@/hooks/useEventos'
import { criarSwal } from '@/lib/swalConfig'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'
import { CATEGORIAS } from '@/types/evento'
import type { Evento, EventoFormData } from '@/types/evento'

const CalendarioInterativo = dynamic(
  () => import('@/components/calendario/CalendarioInterativo').then(m => ({ default: m.CalendarioInterativo })),
  { ssr: false, loading: () => <div className="h-96 animate-pulse bg-slate-100 dark:bg-slate-800 rounded-xl" /> }
)

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? ''

function erroFirebase(e: unknown): string {
  if (e instanceof Error) {
    // Firebase errors have a `code` property
    const code = (e as Error & { code?: string }).code ?? ''
    if (code === 'permission-denied') return 'PERMISSION_DENIED — Regras do Firestore estão bloqueando a escrita. Abra Firebase Console → Firestore → Regras e libere o acesso.'
    if (code === 'not-found') return 'NOT_FOUND — Banco Firestore não existe. Crie em Firebase Console → Firestore Database.'
    if (code === 'unavailable') return 'UNAVAILABLE — Sem conexão com o servidor do Firestore.'
    return `${code ? `[${code}] ` : ''}${e.message}`
  }
  return String(e)
}

function DemoFirestore() {
  const { eventos, carregando, erro, criar, atualizar, remover, recarregar } = useEventos()
  const [testando, setTestando] = useState(false)

  async function testarConexao() {
    const Swal = await criarSwal()
    setTestando(true)
    Swal.fire({ title: 'Testando Firestore...', text: 'Tentando criar e ler um documento de teste.', didOpen: () => Swal.showLoading(), allowOutsideClick: false })

    try {
      const { addDoc, deleteDoc, collection, doc } = await import('firebase/firestore')
      const { db } = await import('@/lib/firebase')
      const col = collection(db, 'eventos')

      // Tenta escrever
      const ref = await addDoc(col, {
        titulo: '_teste_diagnostico_',
        inicio: new Date(),
        diaInteiro: true,
        cor: '#3B82F6',
        categoria: 'outro',
        criadoEm: new Date(),
      })

      // Se chegou aqui, a escrita funcionou — limpa o documento de teste
      await deleteDoc(doc(db, 'eventos', ref.id))

      await Swal.fire({
        icon: 'success',
        title: 'Firestore funcionando!',
        html: `
          <p style="font-size:14px">Escrita e leitura confirmadas no projeto <strong>${projectId}</strong>.</p>
          <p style="font-size:12px;color:#6b7280;margin-top:8px">Agora clique em uma data no calendário para criar eventos reais.</p>
        `,
      })
    } catch (e) {
      await Swal.fire({
        icon: 'error',
        title: 'Falha no Firestore',
        html: `<pre style="text-align:left;font-size:11px;background:#f3f4f6;padding:12px;border-radius:8px;overflow:auto;white-space:pre-wrap">${erroFirebase(e)}</pre>`,
        confirmButtonText: 'Entendido',
      })
    } finally {
      setTestando(false)
    }
  }

  async function handleDateClick(dataStr: string, diaInteiro: boolean) {
    const Swal = await criarSwal()
    const { value } = await Swal.fire({
      title: 'Novo evento',
      html: `
        <label for="sw-titulo" style="display:block;text-align:left;font-weight:600;margin-bottom:4px">Título *</label>
        <input id="sw-titulo" class="swal2-input" placeholder="Nome do evento" style="margin:0 0 12px" />

        <label for="sw-cat" style="display:block;text-align:left;font-weight:600;margin-bottom:4px">Categoria</label>
        <select id="sw-cat" class="swal2-input" style="margin:0 0 12px">
          ${Object.entries(CATEGORIAS).map(([k, v]) => `<option value="${k}">${v.icone} ${v.label}</option>`).join('')}
        </select>

        <label for="sw-desc" style="display:block;text-align:left;font-weight:600;margin-bottom:4px">Descrição</label>
        <input id="sw-desc" class="swal2-input" placeholder="Opcional" style="margin:0" />
      `,
      showCancelButton: true,
      confirmButtonText: 'Salvar no Firestore',
      cancelButtonText: 'Cancelar',
      focusConfirm: false,
      preConfirm: () => {
        const titulo = (document.getElementById('sw-titulo') as HTMLInputElement).value.trim()
        if (!titulo) { Swal.showValidationMessage('O título é obrigatório'); return false }
        return {
          titulo,
          categoria: (document.getElementById('sw-cat') as HTMLSelectElement).value as Evento['categoria'],
          descricao: (document.getElementById('sw-desc') as HTMLInputElement).value,
        }
      },
    })

    if (!value) return

    const dados: EventoFormData = {
      titulo:    value.titulo,
      inicio:    diaInteiro ? dataStr : `${dataStr}T00:00:00`,
      diaInteiro,
      cor:       CATEGORIAS[value.categoria as Evento['categoria']].cor,
      categoria: value.categoria as Evento['categoria'],
      descricao: value.descricao || undefined,
    }

    try {
      await criar(dados)
      await Swal.fire({
        icon: 'success',
        title: 'Salvo no Firestore!',
        html: `<small style="color:#6b7280">Projeto: <strong>${projectId}</strong><br>Coleção: <strong>eventos</strong></small>`,
        timer: 3000,
        showConfirmButton: false,
      })
    } catch (e) {
      await Swal.fire({
        icon: 'error',
        title: 'Erro ao salvar',
        html: `<pre style="text-align:left;font-size:11px;background:#f3f4f6;padding:12px;border-radius:8px;overflow:auto;white-space:pre-wrap">${erroFirebase(e)}</pre>`,
        confirmButtonText: 'Entendido',
      })
    }
  }

  async function handleEventoClick(evento: Evento) {
    const Swal = await criarSwal()
    const { isDenied, isDismissed, dismiss } = await Swal.fire({
      title: `${CATEGORIAS[evento.categoria]?.icone ?? ''} ${evento.titulo}`,
      html: `
        <div style="text-align:left;font-size:14px">
          <p><strong>ID Firestore:</strong> <code style="font-size:11px;background:#f3f4f6;padding:2px 4px;border-radius:4px">${evento.id}</code></p>
          <p><strong>Data:</strong> ${new Date(evento.inicio).toLocaleString('pt-BR')}</p>
          ${evento.descricao ? `<p><strong>Descrição:</strong> ${evento.descricao}</p>` : ''}
        </div>
      `,
      showCancelButton: true,
      showDenyButton: true,
      confirmButtonText: 'Fechar',
      cancelButtonText: 'Editar',
      denyButtonText: 'Remover',
    })

    if (isDismissed && dismiss === 'cancel') {
      const { value: novoTitulo } = await Swal.fire({
        title: 'Editar título',
        input: 'text',
        inputValue: evento.titulo,
        inputLabel: 'Título',
        showCancelButton: true,
        confirmButtonText: 'Salvar',
      })
      if (novoTitulo) {
        try {
          await atualizar(evento.id, { titulo: novoTitulo })
          await Swal.fire({ icon: 'success', title: 'Atualizado!', timer: 2000, showConfirmButton: false })
        } catch (e) {
          await Swal.fire({ icon: 'error', title: 'Erro ao atualizar', text: erroFirebase(e) })
        }
      }
    } else if (isDenied) {
      const { isConfirmed } = await Swal.fire({
        title: 'Remover evento?',
        text: `"${evento.titulo}" será removido permanentemente do Firestore.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sim, remover',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#ef4444',
        focusCancel: true,
      })
      if (isConfirmed) {
        try {
          await remover(evento.id)
          await Swal.fire({ icon: 'success', title: 'Removido!', timer: 2000, showConfirmButton: false })
        } catch (e) {
          await Swal.fire({ icon: 'error', title: 'Erro ao remover', text: erroFirebase(e) })
        }
      }
    }
  }

  async function handleEventoMoved(id: string, inicio: string, fim: string | undefined) {
    try {
      await atualizar(id, { inicio, fim })
    } catch (e) {
      console.error('Erro ao mover evento:', e)
    }
  }

  return (
    <div className="space-y-4">
      {/* Status Firebase */}
      <div className={`flex items-start gap-3 p-4 rounded-xl border ${
        erro
          ? 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'
          : projectId
            ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800'
            : 'bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800'
      }`}>
        <span className="text-2xl flex-shrink-0" aria-hidden="true">
          {erro ? '❌' : projectId ? '🔥' : '⚠️'}
        </span>
        <div className="flex-1 min-w-0">
          <p className={`font-semibold text-sm ${
            erro ? 'text-red-800 dark:text-red-200' : projectId ? 'text-emerald-800 dark:text-emerald-200' : 'text-amber-800 dark:text-amber-200'
          }`}>
            {erro
              ? 'Erro de conexão com Firestore'
              : projectId
                ? `Firebase conectado — ${projectId}`
                : 'Firebase não configurado'}
          </p>
          <p className={`text-xs mt-0.5 ${
            erro ? 'text-red-700 dark:text-red-300' : projectId ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'
          }`}>
            {erro ?? (projectId
              ? `Coleção: eventos • ${carregando ? 'Carregando…' : `${eventos.length} evento(s) carregado(s)`}`
              : 'Adicione as variáveis NEXT_PUBLIC_FIREBASE_* no .env.local')}
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={testarConexao}
            disabled={testando || !projectId}
            aria-label="Testar conexão com Firestore"
            className="text-xs px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
          >
            {testando ? '⏳' : '🔍'} Diagnosticar
          </button>
          <button
            onClick={() => recarregar()}
            aria-label="Recarregar eventos do Firestore"
            className="text-xs px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
          >
            ↺ Recarregar
          </button>
        </div>
      </div>

      {/* Alerta de regras se houve erro de leitura */}
      {erro && (
        <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200">
          <strong>Provável causa:</strong> Regras do Firestore bloqueando acesso. No{' '}
          <strong>Firebase Console → Firestore Database → Regras</strong>, verifique se está assim:
          <code className="block mt-2 bg-amber-100 dark:bg-amber-900 p-2 rounded font-mono">
            {'allow read, write: if true;'}
          </code>
          <p className="mt-1">Ou clique em <strong>Diagnosticar</strong> acima para ver o erro exato.</p>
        </div>
      )}

      <p className="text-xs text-slate-500 dark:text-slate-400">
        Clique em uma data para criar • Clique em evento para editar/remover • Arraste para mover — tudo persiste no Firestore
      </p>

      <CalendarioInterativo
        eventos={eventos}
        carregando={carregando}
        onDateClick={handleDateClick}
        onEventoClick={handleEventoClick}
        onEventoMoved={handleEventoMoved}
      />
    </div>
  )
}

export function Aba2Firestore() {
  return (
    <SecaoDemoTutorial
      demoTitle="Calendário com persistência real no Firestore"
      tutorialTitle="Como conectar o calendário ao Firestore"
      demo={<DemoFirestore />}
      tutorial={
        <>
          <PassoTutorial numero={1} titulo="Criar projeto no Firebase Console" defaultAberto>
            <ol className="text-sm text-slate-600 dark:text-slate-300 space-y-2 list-decimal list-inside">
              <li>Acesse <strong>console.firebase.google.com</strong></li>
              <li>Clique em <strong>&quot;Adicionar projeto&quot;</strong></li>
              <li>Em <strong>Firestore Database</strong>, crie o banco em modo <strong>teste</strong></li>
              <li>Em <strong>Configurações do projeto → Seus apps</strong>, copie o objeto de configuração web</li>
            </ol>
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Configurar variáveis de ambiente">
            <BlocoCode
              linguagem="bash"
              arquivo=".env.local"
              codigo={`NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu-projeto
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123`}
            />
            <p className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 p-3 rounded-lg mt-2">
              ⚠️ Reinicie o servidor (<code>npm run dev</code>) após alterar o <code>.env.local</code>.
            </p>
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Regras de segurança do Firestore (passo mais importante)">
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
              A causa mais comum de eventos não salvarem são as regras do Firestore. No Firebase Console vá em{' '}
              <strong>Firestore Database → Regras</strong> e publique:
            </p>
            <BlocoCode
              linguagem="js"
              arquivo="Firestore → Regras"
              codigo={`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /eventos/{eventoId} {
      allow read, write: if true;
    }
  }
}`}
            />
            <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950 p-3 rounded-lg mt-2">
              🔴 O modo teste expira em 30 dias. Se criou o projeto há mais de 30 dias, as regras já venceram — republique.
            </p>
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="Configurar o Firebase SDK">
            <BlocoCode
              linguagem="ts"
              arquivo="src/lib/firebase.ts"
              codigo={`import { initializeApp, getApps } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
export const db = getFirestore(app)`}
            />
          </PassoTutorial>

          <PassoTutorial numero={5} titulo="Service de CRUD — eventosService.ts">
            <BlocoCode
              linguagem="ts"
              arquivo="src/services/eventosService.ts"
              codigo={`import { db } from '@/lib/firebase'
import {
  collection, addDoc, updateDoc, deleteDoc,
  doc, getDocs, serverTimestamp, Timestamp,
} from 'firebase/firestore'

const col = collection(db, 'eventos')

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

export async function listarEventos(): Promise<Evento[]> {
  const snap = await getDocs(col)
  return snap.docs.map(d => {
    const data = d.data()
    const tsToIso = (ts: Timestamp | null) => ts?.toDate().toISOString()
    return {
      id:         d.id,
      titulo:     data.titulo,
      inicio:     tsToIso(data.inicio as Timestamp)!,
      fim:        tsToIso(data.fim as Timestamp | null) ?? undefined,
      diaInteiro: data.diaInteiro,
      cor:        data.cor,
      categoria:  data.categoria,
    }
  })
}

export async function atualizarEvento(id: string, dados: Partial<EventoFormData>) {
  const payload: Record<string, unknown> = { ...dados, atualizadoEm: serverTimestamp() }
  if (dados.inicio) payload.inicio = new Date(dados.inicio)
  if (dados.fim)    payload.fim    = new Date(dados.fim)
  await updateDoc(doc(db, 'eventos', id), payload)
}

export async function removerEvento(id: string) {
  await deleteDoc(doc(db, 'eventos', id))
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={6} titulo="Hook useEventos — estado reativo">
            <BlocoCode
              linguagem="ts"
              arquivo="src/hooks/useEventos.ts"
              codigo={`'use client'
import { useState, useEffect, useCallback } from 'react'
import { listarEventos, criarEvento, atualizarEvento, removerEvento } from '@/services/eventosService'

export function useEventos() {
  const [eventos,    setEventos]    = useState<Evento[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro,       setErro]       = useState<string | null>(null)

  const recarregar = useCallback(async () => {
    setErro(null)
    try {
      const lista = await listarEventos()
      setEventos(lista)
    } catch (e) {
      setErro('Erro ao carregar eventos. Verifique as regras do Firestore.')
      console.error(e)
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    let cancelado = false
    async function carregar() {
      try {
        const lista = await listarEventos()
        if (!cancelado) setEventos(lista)
      } catch (e) {
        if (!cancelado) setErro('Erro ao carregar eventos.')
        console.error(e)
      } finally {
        if (!cancelado) setCarregando(false)
      }
    }
    carregar()
    return () => { cancelado = true }
  }, [])

  const criar     = useCallback(async (d: EventoFormData) => { await criarEvento(d); recarregar() }, [recarregar])
  const atualizar = useCallback(async (id: string, d: Partial<EventoFormData>) => { await atualizarEvento(id, d); recarregar() }, [recarregar])
  const remover   = useCallback(async (id: string) => { await removerEvento(id); recarregar() }, [recarregar])

  return { eventos, carregando, erro, criar, atualizar, remover, recarregar }
}`}
            />
          </PassoTutorial>
        </>
      }
    />
  )
}
