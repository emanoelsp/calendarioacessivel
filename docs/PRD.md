# PRD — Calendário Acessível

## Tipo de projeto

Sistema Web com foco em Acessibilidade Digital

---

## Objetivo

Construir um sistema de calendário interativo com React Full Calendar, persistência no Firestore e confirmações via SweetAlert, estruturado como um guia de aprendizado progressivo em abas. Cada aba ensina e demonstra uma camada do sistema — da interface ao banco de dados — e depois evolui para implementar, de forma incremental, os recursos de acessibilidade digital preconizados pelo WCAG 2.1/2.2 (W3C).

---

## Público-alvo

- Desenvolvedores aprendendo a construir calendários acessíveis com React
- Equipes que precisam de um sistema de agendamento inclusivo
- Usuários finais com necessidades de acessibilidade (daltonismo, epilepsia, baixa visão, dislexia, TDAH, surdez, distúrbios vestibulares)

---

## Problema que resolve

A maioria dos sistemas de calendário ignora requisitos de acessibilidade, excluindo parcela significativa da população. Este projeto resolve isso de forma educativa e prática: cada módulo entrega funcionalidade real enquanto ensina as boas práticas de acessibilidade embutidas no próprio código.

---

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 14 + TypeScript |
| Calendário | `@fullcalendar/react` + plugins day-grid, time-grid, interaction |
| Estilo | Tailwind CSS + CSS Variables |
| Banco de dados | Firebase Firestore |
| Confirmações | SweetAlert2 |
| Fonte acessível | OpenDyslexic (via @fontsource) |
| Acessibilidade de Libras | VLibras (widget Governo Federal) |
| TTS | Web Speech API (nativa do browser) |
| Testes | Jest + Testing Library + Cypress |
| Deploy | Vercel |

---

## Estrutura de Abas do Sistema

```
Aba 1  → Como usar o React Full Calendar
Aba 2  → Persistência no Firestore (CRUD de eventos)
Aba 3  → SweetAlert2 — confirmações e feedback
Aba 4  → Acessibilidade: Semântica HTML e WAI-ARIA
Aba 5  → Acessibilidade: Daltonismo e Percepção Visual
Aba 6  → Acessibilidade: Alto Contraste e Fotofobia
Aba 7  → Acessibilidade: Tipografia, Dislexia e Espaçamento
Aba 8  → Acessibilidade: Epilepsia e Redução de Movimento
Aba 9  → Acessibilidade: Navegação por Teclado e Foco
Aba 10 → Acessibilidade: Leitura, TTS e VLibras
```

---

## ABA 1 — React Full Calendar: Uso e Configuração

### Objetivo da aba
Ensinar como instalar, configurar e usar o `@fullcalendar/react` para exibir um calendário com visualizações de mês, semana e dia, e habilitar a criação de eventos via clique.

### Instalação

```bash
npm install @fullcalendar/react @fullcalendar/daygrid @fullcalendar/timegrid @fullcalendar/interaction
```

### Configuração base

```tsx
// components/CalendarioBase.tsx
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

export default function CalendarioBase() {
  return (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      locale="pt-br"
      headerToolbar={{
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay',
      }}
      selectable={true}
      editable={true}
      events={[]}
    />
  )
}
```

### Propriedades fundamentais explicadas

| Propriedade | Tipo | Descrição |
|-------------|------|-----------|
| `plugins` | `PluginDef[]` | Ativa os modos de visualização |
| `initialView` | `string` | Vista inicial: `dayGridMonth`, `timeGridWeek`, `timeGridDay` |
| `locale` | `string` | Localização do calendário (ex: `pt-br`) |
| `selectable` | `boolean` | Permite selecionar intervalos de datas/horários |
| `editable` | `boolean` | Habilita arrastar e redimensionar eventos |
| `events` | `EventInput[]` | Array de eventos ou URL de feed JSON |
| `dateClick` | `callback` | Dispara ao clicar em uma data |
| `select` | `callback` | Dispara ao selecionar um intervalo |
| `eventClick` | `callback` | Dispara ao clicar em um evento |
| `eventChange` | `callback` | Dispara ao mover ou redimensionar um evento |
| `eventRemove` | `callback` | Dispara ao remover um evento |

### Estrutura de um EventInput

```ts
interface EventInput {
  id: string          // identificador único
  title: string       // título visível no calendário
  start: string       // ISO 8601: "2026-05-25T10:00:00"
  end?: string        // fim do evento (opcional)
  allDay?: boolean    // evento de dia inteiro
  color?: string      // cor de fundo do evento
  extendedProps?: {   // dados extras livres
    descricao?: string
    local?: string
    criadoPor?: string
  }
}
```

### Criação de evento via clique (dateClick)

```tsx
dateClick={(info) => {
  // info.dateStr: "2026-05-25"
  // info.date: objeto Date
  // info.allDay: boolean
  abrirFormularioNovoEvento(info.dateStr)
}}
```

### Criação de evento via seleção de intervalo (select)

```tsx
select={(info) => {
  // info.startStr: início da seleção
  // info.endStr: fim da seleção
  // info.allDay: boolean
  abrirFormularioNovoEvento(info.startStr, info.endStr)
}}
```

### Editar evento via drag-and-drop (eventChange)

```tsx
eventChange={(info) => {
  // info.event.id: id do evento modificado
  // info.event.startStr: novo início
  // info.event.endStr: novo fim
  atualizarEventoNoBanco(info.event.id, {
    start: info.event.startStr,
    end: info.event.endStr,
  })
}}
```

### Clicar em evento para ver detalhes (eventClick)

```tsx
eventClick={(info) => {
  // info.event.id
  // info.event.title
  // info.event.extendedProps
  abrirDetalheEvento(info.event.id)
}}
```

### Requisitos funcionais da Aba 1

- RF101: Exibir calendário com views mês, semana e dia
- RF102: Navegar entre datas com prev/next/today
- RF103: Clicar em data vazia abre formulário de criação
- RF104: Clicar em evento abre modal de detalhes/edição
- RF105: Arrastar evento atualiza data/hora
- RF106: Redimensionar evento atualiza duração

---

## ABA 2 — Persistência no Firestore

### Objetivo da aba
Ensinar a conectar o calendário ao Firestore para que eventos sejam salvos, editados e removidos com persistência real.

### Configuração Firebase

```ts
// lib/firebase.ts
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
```

### Estrutura da coleção no Firestore

```
firestore/
└── eventos/
    └── {eventoId}/
        ├── titulo: string
        ├── inicio: Timestamp
        ├── fim: Timestamp | null
        ├── diaInteiro: boolean
        ├── cor: string
        ├── descricao: string
        ├── local: string
        ├── criadoEm: Timestamp
        └── atualizadoEm: Timestamp
```

### Service: CRUD de eventos

```ts
// services/eventosService.ts
import { db } from '@/lib/firebase'
import {
  collection, addDoc, updateDoc, deleteDoc,
  doc, getDocs, serverTimestamp, Timestamp
} from 'firebase/firestore'

const col = collection(db, 'eventos')

export async function criarEvento(dados: EventoDados) {
  return addDoc(col, {
    ...dados,
    criadoEm: serverTimestamp(),
    atualizadoEm: serverTimestamp(),
  })
}

export async function atualizarEvento(id: string, dados: Partial<EventoDados>) {
  return updateDoc(doc(db, 'eventos', id), {
    ...dados,
    atualizadoEm: serverTimestamp(),
  })
}

export async function removerEvento(id: string) {
  return deleteDoc(doc(db, 'eventos', id))
}

export async function listarEventos(): Promise<EventInput[]> {
  const snap = await getDocs(col)
  return snap.docs.map(d => {
    const data = d.data()
    return {
      id: d.id,
      title: data.titulo,
      start: (data.inicio as Timestamp).toDate().toISOString(),
      end: data.fim ? (data.fim as Timestamp).toDate().toISOString() : undefined,
      allDay: data.diaInteiro,
      color: data.cor,
      extendedProps: {
        descricao: data.descricao,
        local: data.local,
      },
    }
  })
}
```

### Hook para carregar eventos no Full Calendar

```ts
// hooks/useEventos.ts
import { useEffect, useState } from 'react'
import { listarEventos } from '@/services/eventosService'
import type { EventInput } from '@fullcalendar/core'

export function useEventos() {
  const [eventos, setEventos] = useState<EventInput[]>([])
  const [carregando, setCarregando] = useState(true)

  const recarregar = async () => {
    setCarregando(true)
    const lista = await listarEventos()
    setEventos(lista)
    setCarregando(false)
  }

  useEffect(() => { recarregar() }, [])

  return { eventos, carregando, recarregar }
}
```

### Regras de segurança Firestore recomendadas

```js
// firestore.rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /eventos/{eventoId} {
      allow read: if request.auth != null;
      allow create, update: if request.auth != null
        && request.resource.data.titulo is string
        && request.resource.data.titulo.size() > 0
        && request.resource.data.titulo.size() <= 200;
      allow delete: if request.auth != null;
    }
  }
}
```

### Requisitos funcionais da Aba 2

- RF201: Carregar eventos do Firestore ao iniciar o calendário
- RF202: Criar evento e persistir no Firestore
- RF203: Editar evento (título, datas, cor, descrição) e atualizar no Firestore
- RF204: Remover evento e deletar do Firestore
- RF205: Drag-and-drop atualiza as datas no Firestore em tempo real
- RF206: Indicar carregamento enquanto busca dados

---

## ABA 3 — SweetAlert2: Confirmações e Feedback

### Objetivo da aba
Ensinar a usar o SweetAlert2 para confirmar ações destrutivas, mostrar formulários em modal e exibir feedback de sucesso/erro, com atenção especial às adaptações de acessibilidade nativas da biblioteca.

### Instalação

```bash
npm install sweetalert2
```

### Confirmação de exclusão

```ts
import Swal from 'sweetalert2'

async function confirmarExclusao(eventoId: string, titulo: string) {
  const resultado = await Swal.fire({
    title: 'Remover evento?',
    text: `O evento "${titulo}" será removido permanentemente.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sim, remover',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    // Acessibilidade: foco automático no botão cancelar (ação segura)
    focusCancel: true,
    // Acessibilidade: papel semântico de dialog
    customClass: {
      container: 'swal-container',
      popup: 'swal-popup',
    },
  })

  if (resultado.isConfirmed) {
    await removerEvento(eventoId)
    Swal.fire({
      title: 'Removido!',
      text: 'O evento foi removido com sucesso.',
      icon: 'success',
      timer: 2000,
      showConfirmButton: false,
    })
  }
}
```

### Formulário inline com SweetAlert (criar/editar evento)

```ts
async function abrirFormularioEvento(dadosIniciais?: EventoDados) {
  const { value: formValues } = await Swal.fire({
    title: dadosIniciais ? 'Editar evento' : 'Novo evento',
    html: `
      <label for="swal-titulo" class="swal2-label">Título *</label>
      <input id="swal-titulo" class="swal2-input" 
             value="${dadosIniciais?.titulo ?? ''}"
             aria-required="true" maxlength="200" />

      <label for="swal-descricao" class="swal2-label">Descrição</label>
      <textarea id="swal-descricao" class="swal2-textarea"
                aria-label="Descrição do evento"
      >${dadosIniciais?.descricao ?? ''}</textarea>

      <label for="swal-local" class="swal2-label">Local</label>
      <input id="swal-local" class="swal2-input"
             value="${dadosIniciais?.local ?? ''}" />
    `,
    focusConfirm: false,
    confirmButtonText: dadosIniciais ? 'Salvar' : 'Criar',
    cancelButtonText: 'Cancelar',
    showCancelButton: true,
    preConfirm: () => {
      const titulo = (document.getElementById('swal-titulo') as HTMLInputElement).value
      if (!titulo.trim()) {
        Swal.showValidationMessage('O título é obrigatório.')
        return false
      }
      return {
        titulo,
        descricao: (document.getElementById('swal-descricao') as HTMLTextAreaElement).value,
        local: (document.getElementById('swal-local') as HTMLInputElement).value,
      }
    },
  })

  if (formValues) {
    dadosIniciais
      ? await atualizarEvento(dadosIniciais.id, formValues)
      : await criarEvento(formValues)
  }
}
```

### Adaptação para epilepsia: reduzir animações do SweetAlert

O SweetAlert2 possui animações de entrada e saída. Para usuários com epilepsia fotossensível ou distúrbios vestibulares, essas animações devem ser desativadas:

```css
/* styles/globals.css */

/* Respeita preferência do sistema operacional */
@media (prefers-reduced-motion: reduce) {
  .swal2-show,
  .swal2-hide,
  .swal2-popup.swal2-show,
  .swal2-popup.swal2-hide {
    animation: none !important;
    transition: none !important;
  }
}
```

```ts
// utils/swalConfig.ts — configuração global com animações condicionais
import Swal from 'sweetalert2'

const prefersReducedMotion =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const SwalAcessivel = Swal.mixin({
  showClass: {
    popup: prefersReducedMotion ? '' : 'swal2-show',
    backdrop: prefersReducedMotion ? '' : 'swal2-backdrop-show',
  },
  hideClass: {
    popup: prefersReducedMotion ? '' : 'swal2-hide',
    backdrop: prefersReducedMotion ? '' : 'swal2-backdrop-hide',
  },
  // Garante que o modal seja acessível por leitura de tela
  allowOutsideClick: false,
  returnFocus: true, // retorna foco ao elemento que abriu o modal
})
```

### Uso do SwalAcessivel em substituição ao Swal padrão

```ts
// Em vez de: Swal.fire(...)
// Use:       SwalAcessivel.fire(...)
await SwalAcessivel.fire({
  title: 'Remover evento?',
  // ...
})
```

### Requisitos funcionais da Aba 3

- RF301: Confirmar exclusão com SweetAlert antes de remover
- RF302: Formulário de criação/edição dentro de modal SweetAlert
- RF303: Mostrar feedback de sucesso após criar, editar ou remover
- RF304: Mostrar feedback de erro em caso de falha no Firestore
- RF305: Animações do SweetAlert desativadas quando `prefers-reduced-motion: reduce`
- RF306: Foco retorna ao elemento acionador após fechar o modal

---

## ABA 4 — Acessibilidade: Semântica HTML e WAI-ARIA

### Objetivo da aba
Implementar a base semântica correta que torna todo o sistema operável por tecnologias assistivas (leitores de tela, navegação por teclado).

### Estrutura semântica do layout

```tsx
// app/layout.tsx
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {/* Skip link: aparece ao receber foco por teclado */}
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4
                     focus:z-50 focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2
                     focus:rounded focus:outline-none"
        >
          Ir para o conteúdo principal
        </a>

        <header role="banner">
          <nav aria-label="Navegação principal">
            {/* menu aqui */}
          </nav>
        </header>

        <main id="conteudo-principal" tabIndex={-1}>
          {children}
        </main>

        <footer role="contentinfo">
          {/* rodapé */}
        </footer>
      </body>
    </html>
  )
}
```

### ARIA em componentes dinâmicos

```tsx
// Abas de navegação
<div role="tablist" aria-label="Módulos do sistema">
  {abas.map((aba, i) => (
    <button
      key={aba.id}
      role="tab"
      aria-selected={abaAtiva === i}
      aria-controls={`painel-${aba.id}`}
      id={`aba-${aba.id}`}
      tabIndex={abaAtiva === i ? 0 : -1}
    >
      {aba.titulo}
    </button>
  ))}
</div>

{abas.map((aba, i) => (
  <div
    key={aba.id}
    role="tabpanel"
    id={`painel-${aba.id}`}
    aria-labelledby={`aba-${aba.id}`}
    hidden={abaAtiva !== i}
    tabIndex={0}
  >
    {aba.conteudo}
  </div>
))}
```

### Live region para notificações

```tsx
// components/RegiaoViva.tsx — anuncia atualizações para leitores de tela
export function RegiaoViva({ mensagem }: { mensagem: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    >
      {mensagem}
    </div>
  )
}
```

### Requisitos funcionais da Aba 4

- RF401: Estrutura com `<header>`, `<main>`, `<nav>`, `<footer>` semânticos
- RF402: Skip link visível ao receber foco por teclado
- RF403: Abas com `role="tablist"`, `role="tab"`, `role="tabpanel"` corretos
- RF404: Modais com `role="dialog"` e `aria-modal="true"`
- RF405: Live region `aria-live="polite"` para feedback de ações
- RF406: Imagens decorativas com `alt=""`; imagens informativas com `alt` descritivo
- RF407: Erros de formulário identificados em texto, com `aria-describedby`

---

## ABA 5 — Acessibilidade: Daltonismo e Percepção Visual

### Objetivo da aba
Garantir que o calendário seja compreensível para usuários com diferentes tipos de discromatopsia, eliminando dependência exclusiva de cor para transmitir informação.

### Princípio: Independência de Cor (WCAG 1.4.1)

Eventos diferenciados apenas por cor tornam-se idênticos para usuários com protanopia ou deuteranopia. A solução é acrescentar redundância visual.

```tsx
// Evento com ícone + padrão textual, não só cor
const categorias = {
  reuniao: { cor: '#4A90E2', icone: '📅', label: 'Reunião', padrao: 'diagonal' },
  prazo: { cor: '#E74C3C', icone: '⏰', label: 'Prazo', padrao: 'pontilhado' },
  pessoal: { cor: '#2ECC71', icone: '👤', label: 'Pessoal', padrao: 'solido' },
}

// No eventContent do FullCalendar
eventContent={(arg) => ({
  html: `
    <span aria-hidden="true">${categorias[arg.event.extendedProps.categoria]?.icone}</span>
    <span>${arg.event.title}</span>
    <span class="sr-only">(${categorias[arg.event.extendedProps.categoria]?.label})</span>
  `,
})}
```

### Filtros de simulação de daltonismo (CSS SVG)

```css
/* styles/filtros-daltonismo.css */

/* Ativado via classe no <html> pelo seletor de acessibilidade */
html.filtro-protanopia {
  filter: url('#protanopia-filter');
}
html.filtro-deuteranopia {
  filter: url('#deuteranopia-filter');
}
html.filtro-tritanopia {
  filter: url('#tritanopia-filter');
}
html.filtro-acromatopsia {
  filter: grayscale(100%);
}
```

```tsx
// SVG com matrizes de cor (inserir no <body> uma vez)
export function FiltrosDaltonismo() {
  return (
    <svg aria-hidden="true" focusable="false" style={{ position: 'absolute', width: 0, height: 0 }}>
      <defs>
        <filter id="protanopia-filter">
          <feColorMatrix type="matrix" values="
            0.567, 0.433, 0,     0, 0
            0.558, 0.442, 0,     0, 0
            0,     0.242, 0.758, 0, 0
            0,     0,     0,     1, 0" />
        </filter>
        <filter id="deuteranopia-filter">
          <feColorMatrix type="matrix" values="
            0.625, 0.375, 0,   0, 0
            0.7,   0.3,   0,   0, 0
            0,     0.3,   0.7, 0, 0
            0,     0,     0,   1, 0" />
        </filter>
        <filter id="tritanopia-filter">
          <feColorMatrix type="matrix" values="
            0.95, 0.05,  0,     0, 0
            0,    0.433, 0.567, 0, 0
            0,    0.475, 0.525, 0, 0
            0,    0,     0,     1, 0" />
        </filter>
      </defs>
    </svg>
  )
}
```

### Requisitos funcionais da Aba 5

- RF501: Eventos com ícone e label textual além da cor
- RF502: Legenda visual do calendário com ícone + texto + cor
- RF503: Seletor de simulação de daltonismo (protanopia, deuteranopia, tritanopia, acromatopsia)
- RF504: Filtros SVG aplicados via classe no `<html>` sem recarregar a página
- RF505: Validação de formulários sem depender exclusivamente de bordas coloridas

---

## ABA 6 — Acessibilidade: Alto Contraste e Fotofobia

### Objetivo da aba
Implementar modo escuro, modo de alto contraste e ajustes para usuários com fotossensibilidade, respeitando as preferências do sistema operacional.

### CSS Variables como base do sistema de temas

```css
/* styles/tokens.css */
:root {
  --cor-fundo: #F8F9FA;        /* Off-white — evita branco puro para fotofobia */
  --cor-texto: #212529;
  --cor-primaria: #0066CC;
  --cor-borda: #DEE2E6;
  --cor-foco: #FF6600;         /* Alto contraste para indicador de foco */
  --sombra-foco: 0 0 0 3px var(--cor-foco);
}

/* Dark mode automático (preferência do SO) */
@media (prefers-color-scheme: dark) {
  :root {
    --cor-fundo: #1A1A2E;
    --cor-texto: #E8E8E8;
    --cor-primaria: #4DA6FF;
    --cor-borda: #374151;
  }
}

/* Alto contraste — ativado por classe */
html.alto-contraste {
  --cor-fundo: #000000;
  --cor-texto: #FFFFFF;
  --cor-primaria: #FFFF00;
  --cor-borda: #FFFFFF;
  --cor-foco: #FFFF00;
}

/* Toggle manual de dark mode */
html.dark-mode {
  --cor-fundo: #1A1A2E;
  --cor-texto: #E8E8E8;
  --cor-primaria: #4DA6FF;
  --cor-borda: #374151;
}
```

### Verificação de contraste (WCAG 1.4.3 e 1.4.6)

- Nível AA: razão mínima 4.5:1 para texto normal, 3:1 para texto grande (≥18pt ou ≥14pt negrito)
- Nível AAA: razão mínima 7:1 para texto normal
- Ferramenta de verificação: https://webaim.org/resources/contrastchecker/

### Controle de brilho e prevenção de convulsões (WCAG 2.3.1)

```css
/* Proibir elementos que piscam mais de 3x/segundo */
/* Validar via PEAT (Photosensitive Epilepsy Analysis Tool) */

/* Transições seguras: usar opacity e transform, nunca blink */
.notificacao-animada {
  animation: fadeIn 0.3s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .notificacao-animada {
    animation: none;
  }
}
```

### Requisitos funcionais da Aba 6

- RF601: Dark mode automático via `prefers-color-scheme` + toggle manual
- RF602: Modo Alto Contraste (preto/branco/amarelo) ativável na interface
- RF603: Fundo padrão off-white (`#F8F9FA`) em vez de branco puro
- RF604: Razão de contraste ≥ 4.5:1 (AA) em todos os textos e componentes interativos
- RF605: Nenhum elemento pisca mais de 3 vezes por segundo (WCAG 2.3.1)
- RF606: Transições de no máximo 200ms; nenhuma animação de loop infinito

---

## ABA 7 — Acessibilidade: Tipografia, Dislexia e Espaçamento

### Objetivo da aba
Implementar tipografia acessível com unidades relativas, espaçamentos adequados e opção de fonte para dislexia, em conformidade com WCAG 1.4.12.

### Escala tipográfica com unidades relativas

```css
/* styles/tipografia.css */
:root {
  --fonte-base: clamp(1rem, 2.5vw, 1.125rem); /* 16px–18px fluido */
  --altura-linha: 1.6;
  --espaco-letra: 0.015em;
  --espaco-paragrafo: 2em;
}

body {
  font-size: var(--fonte-base);
  line-height: var(--altura-linha);
  letter-spacing: var(--espaco-letra);
  font-family: 'Inter', system-ui, sans-serif;
}

/* Modo dislexia */
html.fonte-dislexia {
  font-family: 'OpenDyslexic', sans-serif;
  --altura-linha: 1.8;
  --espaco-letra: 0.05em;
}
```

### Instalar OpenDyslexic

```bash
npm install @fontsource/open-dyslexic
```

```ts
// app/layout.tsx
import '@fontsource/open-dyslexic'
```

### Controles de tipografia expostos ao usuário

```tsx
// components/ControlesAcessibilidade.tsx
export function ControlesAcessibilidade() {
  return (
    <aside aria-label="Controles de acessibilidade">
      <button
        onClick={() => document.documentElement.classList.toggle('fonte-dislexia')}
        aria-pressed={/* estado atual */}
      >
        Fonte para dislexia
      </button>

      <label htmlFor="tamanho-fonte">Tamanho do texto</label>
      <input
        id="tamanho-fonte"
        type="range"
        min={14}
        max={24}
        step={2}
        defaultValue={16}
        onChange={(e) => {
          document.documentElement.style.setProperty(
            '--fonte-base', `${e.target.value}px`
          )
        }}
        aria-valuemin={14}
        aria-valuemax={24}
        aria-valuenow={16}
        aria-valuetext="16 pixels"
      />
    </aside>
  )
}
```

### Requisitos funcionais da Aba 7

- RF701: Todas as fontes em `rem` ou `em`; nenhuma em `px` fixo
- RF702: Página não quebra com zoom de 200% do navegador (WCAG 1.4.4)
- RF703: `line-height` ≥ 1.5 no corpo do texto
- RF704: Toggle de fonte OpenDyslexic acessível na barra de ferramentas
- RF705: Controle deslizante de tamanho de fonte (14px–24px)
- RF706: Espaçamento entre parágrafos ≥ 2× o tamanho da fonte (WCAG 1.4.12)

---

## ABA 8 — Acessibilidade: Epilepsia e Redução de Movimento

### Objetivo da aba
Implementar a media query `prefers-reduced-motion` de forma abrangente em todos os componentes, incluindo o Full Calendar, SweetAlert2 e animações customizadas.

### Estratégia global de redução de movimento

```css
/* styles/reduced-motion.css */

/* Aplicação global — desativa TUDO quando o usuário preferir */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Redução de movimento no Full Calendar

O Full Calendar usa transições CSS internas. Para desativá-las:

```css
@media (prefers-reduced-motion: reduce) {
  /* Animações de navegação entre meses */
  .fc-view-harness {
    transition: none !important;
  }
  /* Hover de eventos */
  .fc-event {
    transition: none !important;
  }
  /* Tooltip de evento */
  .fc-popover {
    animation: none !important;
  }
}
```

### Toggle manual de redução de movimento

Nem todos os usuários têm a preferência configurada no SO. Oferecer o controle dentro da aplicação:

```tsx
// hooks/useReducedMotion.ts
import { useState, useEffect } from 'react'

export function useReducedMotion() {
  const [reduzir, setReduzir] = useState(() => {
    if (typeof window === 'undefined') return false
    // Checar localStorage primeiro (preferência salva pelo usuário)
    const salvo = localStorage.getItem('reduziuMovimento')
    if (salvo !== null) return salvo === 'true'
    // Fallback para preferência do SO
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (reduzir) {
      document.documentElement.classList.add('reduzir-movimento')
    } else {
      document.documentElement.classList.remove('reduzir-movimento')
    }
    localStorage.setItem('reduziuMovimento', String(reduzir))
  }, [reduzir])

  return { reduzir, alternar: () => setReduzir(r => !r) }
}
```

```css
html.reduzir-movimento *,
html.reduzir-movimento *::before,
html.reduzir-movimento *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
```

### SweetAlert2 com movimento reduzido (revisão completa)

```ts
// utils/swalConfig.ts
import Swal from 'sweetalert2'

function getPreferenceReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  const local = localStorage.getItem('reduziuMovimento')
  if (local !== null) return local === 'true'
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function criarSwalAcessivel() {
  const semMovimento = getPreferenceReducedMotion()
  return Swal.mixin({
    showClass: { popup: semMovimento ? '' : 'swal2-show' },
    hideClass: { popup: semMovimento ? '' : 'swal2-hide' },
    returnFocus: true,
    allowOutsideClick: false,
  })
}
```

### Critérios WCAG cobertos

| Critério | Nível | Descrição |
|----------|-------|-----------|
| 2.3.1 | A | Nenhum elemento pisca > 3x/segundo |
| 2.3.3 | AAA | Animação de interação pode ser desativada |
| 2.2.2 | A | Conteúdo em movimento pode ser pausado |

### Requisitos funcionais da Aba 8

- RF801: `prefers-reduced-motion` respeita preferência do SO globalmente
- RF802: Toggle manual de redução de movimento salvo no localStorage
- RF803: SweetAlert2 sem animações quando redução de movimento ativa
- RF804: Full Calendar sem transições de navegação quando redução ativa
- RF805: Nenhuma animação de loop infinito em estado padrão
- RF806: Carrosséis ou auto-plays com controle de pausar/parar (WCAG 2.2.2)

---

## ABA 9 — Acessibilidade: Navegação por Teclado e Foco

### Objetivo da aba
Garantir que 100% das funcionalidades do calendário sejam acessíveis sem mouse, com indicadores de foco claros e gestão correta do focus trap em modais.

### Indicador de foco visível (WCAG 2.4.7 e 2.4.11)

```css
/* styles/foco.css */

/* Remover outline padrão APENAS se substituir por alternativa melhor */
:focus {
  outline: none;
}

/* Foco visível somente via teclado (não mouse) */
:focus-visible {
  outline: 3px solid var(--cor-foco, #FF6600);
  outline-offset: 2px;
  border-radius: 3px;
  box-shadow: var(--sombra-foco);
}
```

### Ordem de tabulação lógica

```tsx
// Botões de ação do calendário
<div role="toolbar" aria-label="Ações do calendário">
  <button type="button" tabIndex={0}>Novo evento</button>
  <button type="button" tabIndex={0}>Filtrar</button>
  <button type="button" tabIndex={0}>Configurações</button>
</div>
```

### Focus trap em modais

```tsx
// hooks/useFocusTrap.ts
import { useEffect, useRef } from 'react'

export function useFocusTrap(ativo: boolean) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ativo || !containerRef.current) return

    const seletor = [
      'a[href]', 'button:not([disabled])', 'input:not([disabled])',
      'select:not([disabled])', 'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])'
    ].join(', ')

    const focaveis = Array.from(containerRef.current.querySelectorAll<HTMLElement>(seletor))
    const primeiro = focaveis[0]
    const ultimo = focaveis[focaveis.length - 1]

    primeiro?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === primeiro) {
          e.preventDefault()
          ultimo?.focus()
        }
      } else {
        if (document.activeElement === ultimo) {
          e.preventDefault()
          primeiro?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [ativo])

  return containerRef
}
```

### Atalhos de teclado do calendário

```tsx
// Registrar atalhos globais
useEffect(() => {
  const handler = (e: KeyboardEvent) => {
    // Ignorar quando foco está em inputs
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) return

    if (e.key === 'n' && !e.ctrlKey) abrirNovoEvento()          // N = novo evento
    if (e.key === 't') navegarParaHoje()                         // T = hoje
    if (e.key === 'ArrowLeft' && e.altKey) navegarAnterior()     // Alt+← = anterior
    if (e.key === 'ArrowRight' && e.altKey) navegarProximo()     // Alt+→ = próximo
    if (e.key === 'm' && !e.ctrlKey) mudarVisualizacao('month')  // M = mês
    if (e.key === 'w' && !e.ctrlKey) mudarVisualizacao('week')   // W = semana
    if (e.key === 'd' && !e.ctrlKey) mudarVisualizacao('day')    // D = dia
  }
  window.addEventListener('keydown', handler)
  return () => window.removeEventListener('keydown', handler)
}, [])
```

### Requisitos funcionais da Aba 9

- RF901: Todos os elementos interativos acessíveis via Tab na ordem lógica do DOM
- RF902: Indicador `:focus-visible` com contraste ≥ 3:1 em relação ao fundo
- RF903: Focus trap ativo em todos os modais e dialogs
- RF904: Tecla Escape fecha modais e retorna foco ao acionador
- RF905: Atalhos de teclado documentados em help inline (`?`)
- RF906: Skip link funcional (Tab na página em branco = primeiro elemento)

---

## ABA 10 — Acessibilidade: Leitura, TTS e VLibras

### Objetivo da aba
Implementar leitura em voz alta (TTS) via Web Speech API e integrar o widget VLibras para tradução em Língua Brasileira de Sinais.

### Text-to-Speech com Web Speech API

```ts
// services/ttsService.ts

class TTSService {
  private sintese = window.speechSynthesis
  private utterance: SpeechSynthesisUtterance | null = null

  ler(texto: string, opcoes?: { velocidade?: number; volume?: number }) {
    this.parar()
    this.utterance = new SpeechSynthesisUtterance(texto)
    this.utterance.lang = 'pt-BR'
    this.utterance.rate = opcoes?.velocidade ?? 1.0   // 0.5 a 2.0
    this.utterance.volume = opcoes?.volume ?? 1.0     // 0 a 1
    this.sintese.speak(this.utterance)
  }

  pausar() { this.sintese.pause() }
  retomar() { this.sintese.resume() }
  parar()   { this.sintese.cancel() }

  get falando() { return this.sintese.speaking }
  get pausado() { return this.sintese.paused }
}

export const tts = new TTSService()
```

```tsx
// Botão de leitura em eventos do calendário
<button
  type="button"
  aria-label={`Ler evento: ${evento.titulo}`}
  onClick={() => tts.ler(
    `Evento: ${evento.titulo}. Data: ${formatarData(evento.inicio)}. ${evento.descricao ?? ''}`
  )}
>
  <span aria-hidden="true">🔊</span>
</button>
```

### Régua de leitura (máscara de foco)

```tsx
// components/ReguaLeitura.tsx
import { useEffect, useState } from 'react'

export function ReguaLeitura({ ativa }: { ativa: boolean }) {
  const [y, setY] = useState(0)

  useEffect(() => {
    if (!ativa) return
    const handler = (e: MouseEvent) => setY(e.clientY)
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [ativa])

  if (!ativa) return null

  return (
    <>
      {/* Máscara acima da régua */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          height: `${y - 20}px`,
          background: 'rgba(0,0,0,0.5)',
          pointerEvents: 'none', zIndex: 9998,
        }}
      />
      {/* Máscara abaixo da régua */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', top: `${y + 20}px`, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          pointerEvents: 'none', zIndex: 9998,
        }}
      />
    </>
  )
}
```

### Integração VLibras

```tsx
// components/VLibras.tsx
'use client'
import { useEffect } from 'react'

export function VLibras() {
  useEffect(() => {
    // Adiciona o script do VLibras uma única vez
    if (document.querySelector('[vw]')) return

    const div = document.createElement('div')
    div.setAttribute('vw', '')
    div.innerHTML = '<div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>'
    document.body.appendChild(div)

    const script = document.createElement('script')
    script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js'
    script.onload = () => {
      // @ts-ignore
      new window.VLibras.Widget('https://vlibras.gov.br/app')
    }
    document.body.appendChild(script)
  }, [])

  return null
}
```

### Requisitos funcionais da Aba 10

- RF1001: Botão de TTS em cada evento do calendário
- RF1002: Controles de TTS: play, pausa, parar, velocidade, volume
- RF1003: TTS lê o texto selecionado na página ao pressionar atalho (Alt+R)
- RF1004: Régua de leitura ativável na barra de acessibilidade
- RF1005: Widget VLibras integrado e funcional
- RF1006: VLibras captura conteúdo dinâmico dos eventos

---

## Painel de Acessibilidade

Barra flutuante ou painel lateral que consolida todos os controles:

```
┌─────────────────────────────────────────┐
│  ♿ Acessibilidade                    ✕ │
├─────────────────────────────────────────┤
│  Visão                                  │
│  [ ] Alto contraste                     │
│  [ ] Modo escuro                        │
│  Daltonismo: [Nenhum ▼]                 │
│                                         │
│  Texto                                  │
│  Tamanho: [──●──────] 16px             │
│  [ ] Fonte para dislexia               │
│                                         │
│  Movimento                              │
│  [ ] Reduzir animações                 │
│                                         │
│  Leitura                                │
│  [ ] Régua de leitura                  │
│  Velocidade TTS: [──●──] 1.0x          │
│                                         │
│  [ ] Ativar VLibras                    │
└─────────────────────────────────────────┘
```

---

## Requisitos Não Funcionais Globais

- RNF01: Conformidade WCAG 2.1 nível AA em todas as abas
- RNF02: Compatibilidade com leitores de tela NVDA (Windows) e VoiceOver (macOS/iOS)
- RNF03: Pontuação ≥ 90 no Lighthouse Accessibility em todas as rotas
- RNF04: Preferências de acessibilidade persistidas no localStorage
- RNF05: Nenhuma dependência exclusiva de cor para transmitir informação (WCAG 1.4.1)
- RNF06: Formulários com labels explícitos e tratamento de erros em texto (WCAG 3.3)
- RNF07: Todos os componentes interativos com área de toque ≥ 44×44px (WCAG 2.5.5)
- RNF08: Sem conteúdo piscante > 3 Hz (WCAG 2.3.1)
- RNF09: Build sem erros de TypeScript; testes de acessibilidade automatizados com axe-core
- RNF10: Performance: LCP < 2.5s, CLS < 0.1 (Core Web Vitals)

---

## Critérios de Aceite por Aba

| Aba | Critério principal |
|-----|-------------------|
| 1 | Calendário funcional com criar/editar/remover via UI |
| 2 | Eventos persistem no Firestore e recarregam corretamente |
| 3 | SweetAlert confirma exclusões; animações off com `prefers-reduced-motion` |
| 4 | axe-core sem violações críticas; skip link funcional |
| 5 | Eventos distinguíveis sem cor; filtros de daltonismo aplicam-se à página inteira |
| 6 | Contraste ≥ 4.5:1 em todos os elementos; dark mode automático e manual |
| 7 | Zoom 200% sem quebra de layout; fonte OpenDyslexic alternável |
| 8 | Nenhuma animação ativa com `prefers-reduced-motion: reduce` |
| 9 | Fluxo completo de criação de evento sem uso de mouse |
| 10 | TTS lê eventos selecionados; VLibras responde ao conteúdo dinâmico |

---

## Referências Normativas

- WCAG 2.1: https://www.w3.org/TR/WCAG21/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WAI-ARIA 1.2: https://www.w3.org/TR/wai-aria-1.2/
- APCA Contrast: https://www.myndex.com/APCA/
- VLibras: https://vlibras.gov.br/
- FullCalendar Docs: https://fullcalendar.io/docs
- SweetAlert2 Docs: https://sweetalert2.github.io/
