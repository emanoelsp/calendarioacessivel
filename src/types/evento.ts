export interface Evento {
  id: string
  titulo: string
  inicio: string        // ISO 8601
  fim?: string          // ISO 8601
  diaInteiro: boolean
  cor: string
  descricao?: string
  local?: string
  categoria: CategoriaEvento
  criadoEm?: string
  atualizadoEm?: string
}

export type CategoriaEvento = 'reuniao' | 'prazo' | 'pessoal' | 'outro'

export interface EventoFormData {
  titulo: string
  inicio: string
  fim?: string
  diaInteiro: boolean
  cor: string
  descricao?: string
  local?: string
  categoria: CategoriaEvento
}

export const CATEGORIAS: Record<
  CategoriaEvento,
  { label: string; icone: string; cor: string }
> = {
  reuniao:  { label: 'Reunião',  icone: '📅', cor: '#3B82F6' },
  prazo:    { label: 'Prazo',    icone: '⏰', cor: '#EF4444' },
  pessoal:  { label: 'Pessoal', icone: '👤', cor: '#10B981' },
  outro:    { label: 'Outro',    icone: '📌', cor: '#8B5CF6' },
}
