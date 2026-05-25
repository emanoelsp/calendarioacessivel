'use client'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'

export function Aba2Firestore() {
  const configurado = !!(
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== ''
  )

  return (
    <SecaoDemoTutorial
      demoTitle="Integração com Firestore"
      tutorialTitle="Como conectar o calendário ao Firestore"
      demo={
        <div className="space-y-4">
          {/* Status */}
          <div
            role="status"
            className={`flex items-center gap-3 p-4 rounded-lg ${
              configurado
                ? 'bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800'
                : 'bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800'
            }`}
          >
            <span className="text-2xl" aria-hidden="true">
              {configurado ? '✅' : '⚠️'}
            </span>
            <div>
              <p className={`font-semibold text-sm ${configurado ? 'text-emerald-800 dark:text-emerald-200' : 'text-amber-800 dark:text-amber-200'}`}>
                {configurado ? 'Firebase configurado!' : 'Firebase não configurado'}
              </p>
              <p className={`text-xs mt-0.5 ${configurado ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
                {configurado
                  ? `Projeto: ${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}`
                  : 'Siga o tutorial abaixo para configurar o .env.local com suas credenciais do Firebase.'}
              </p>
            </div>
          </div>

          {/* Diagrama de arquitetura */}
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-5">
            <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-4">
              Fluxo de dados: Calendário ↔ Firestore
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
              {[
                { label: 'Usuário clica', icon: '🖱️', cor: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' },
                { label: '→', icon: '', cor: 'text-slate-400' },
                { label: 'CalendarioInterativo', icon: '📅', cor: 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300' },
                { label: '→', icon: '', cor: 'text-slate-400' },
                { label: 'eventosService', icon: '⚙️', cor: 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300' },
                { label: '→', icon: '', cor: 'text-slate-400' },
                { label: 'Firestore', icon: '🔥', cor: 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300' },
              ].map((item, i) => (
                item.label === '→'
                  ? <span key={i} className="text-slate-400 text-xl">→</span>
                  : (
                    <span key={i} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg ${item.cor}`}>
                      <span aria-hidden="true">{item.icon}</span>
                      {item.label}
                    </span>
                  )
              ))}
            </div>
          </div>

          {/* Estrutura Firestore */}
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-5">
            <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-3">
              Estrutura da coleção no Firestore
            </h3>
            <BlocoCode
              linguagem="json"
              codigo={`firestore/
└── eventos/
    └── {eventoId}/
        ├── titulo: "Reunião de equipe"
        ├── inicio: Timestamp(2026-05-25T09:00:00)
        ├── fim: Timestamp(2026-05-25T10:00:00)
        ├── diaInteiro: false
        ├── cor: "#3B82F6"
        ├── categoria: "reuniao"
        ├── descricao: "Reunião semanal"
        ├── local: "Sala A"
        ├── criadoEm: Timestamp(...)
        └── atualizadoEm: Timestamp(...)`}
            />
          </div>
        </div>
      }
      tutorial={
        <>
          <PassoTutorial numero={1} titulo="Criar projeto no Firebase Console" defaultAberto>
            <ol className="text-sm text-slate-600 dark:text-slate-300 space-y-2 list-decimal list-inside">
              <li>Acesse <strong>console.firebase.google.com</strong></li>
              <li>Clique em <strong>&quot;Adicionar projeto&quot;</strong></li>
              <li>Dê um nome (ex: <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">calendario-acessivel</code>)</li>
              <li>Em <strong>&quot;Firestore Database&quot;</strong>, crie um banco no modo <strong>teste</strong></li>
              <li>Em <strong>&quot;Configurações do projeto&quot;</strong>, copie as credenciais do app web</li>
            </ol>
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Configurar variáveis de ambiente">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Crie o arquivo <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">.env.local</code> na raiz do projeto:
            </p>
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
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Instalar e configurar o Firebase SDK">
            <BlocoCode linguagem="bash" codigo="npm install firebase" />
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

// Evita reinicializar em hot-reload do Next.js
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
export const db = getFirestore(app)`}
            />
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="Criar o service de CRUD">
            <BlocoCode
              linguagem="ts"
              arquivo="src/services/eventosService.ts"
              codigo={`import { db } from '@/lib/firebase'
import {
  collection, addDoc, updateDoc, deleteDoc,
  doc, getDocs, serverTimestamp, Timestamp,
} from 'firebase/firestore'
import type { Evento, EventoFormData } from '@/types/evento'

const col = collection(db, 'eventos')

export async function listarEventos(): Promise<Evento[]> {
  const snap = await getDocs(col)
  return snap.docs.map(d => {
    const data = d.data()
    const tsToIso = (ts: Timestamp | null) => ts?.toDate().toISOString()
    return {
      id: d.id,
      titulo:     data.titulo,
      inicio:     tsToIso(data.inicio)!,
      fim:        tsToIso(data.fim) ?? undefined,
      diaInteiro: data.diaInteiro,
      cor:        data.cor,
      categoria:  data.categoria,
      descricao:  data.descricao,
      local:      data.local,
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

export async function atualizarEvento(id: string, dados: Partial<EventoFormData>) {
  await updateDoc(doc(db, 'eventos', id), {
    ...dados,
    ...(dados.inicio && { inicio: new Date(dados.inicio) }),
    ...(dados.fim    && { fim:    new Date(dados.fim)    }),
    atualizadoEm: serverTimestamp(),
  })
}

export async function removerEvento(id: string) {
  await deleteDoc(doc(db, 'eventos', id))
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={5} titulo="Criar o hook useEventos">
            <BlocoCode
              linguagem="ts"
              arquivo="src/hooks/useEventos.ts"
              codigo={`'use client'
import { useState, useEffect, useCallback } from 'react'
import { listarEventos, criarEvento, atualizarEvento, removerEvento } from '@/services/eventosService'
import type { Evento, EventoFormData } from '@/types/evento'

export function useEventos() {
  const [eventos, setEventos]       = useState<Evento[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro]             = useState<string | null>(null)

  const recarregar = useCallback(async () => {
    setCarregando(true)
    try {
      setEventos(await listarEventos())
    } catch (e) {
      setErro('Erro ao carregar. Verifique as credenciais Firebase.')
      console.error(e)
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => { recarregar() }, [recarregar])

  const criar    = async (d: EventoFormData)          => { await criarEvento(d);       recarregar() }
  const atualizar = async (id: string, d: Partial<EventoFormData>) => { await atualizarEvento(id, d); recarregar() }
  const remover  = async (id: string)                 => { await removerEvento(id);    recarregar() }

  return { eventos, carregando, erro, criar, atualizar, remover, recarregar }
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={6} titulo="Regras de segurança no Firestore">
            <BlocoCode
              linguagem="js"
              arquivo="firestore.rules"
              codigo={`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /eventos/{eventoId} {
      // Em produção, troque por: if request.auth != null;
      allow read, write: if true;  // somente para desenvolvimento!

      // Valida campos obrigatórios na criação
      allow create: if request.resource.data.titulo is string
        && request.resource.data.titulo.size() > 0
        && request.resource.data.titulo.size() <= 200;
    }
  }
}`}
            />
            <p className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 p-3 rounded-lg">
              ⚠️ As regras acima são para <strong>desenvolvimento</strong>. Em produção, adicione autenticação Firebase Auth antes de publicar.
            </p>
          </PassoTutorial>
        </>
      }
    />
  )
}
