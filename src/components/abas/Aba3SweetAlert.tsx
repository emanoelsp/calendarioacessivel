'use client'
import { SecaoDemoTutorial } from '@/components/ui/SecaoDemoTutorial'
import { PassoTutorial } from '@/components/ui/PassoTutorial'
import { BlocoCode } from '@/components/ui/BlocoCode'
import { criarSwal } from '@/lib/swalConfig'

export function Aba3SweetAlert() {
  async function demoConfirmar() {
    const Swal = await criarSwal()
    const { isConfirmed } = await Swal.fire({
      title: 'Remover evento?',
      text: '"Reunião de equipe" será removido permanentemente.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, remover',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#ef4444',
      focusCancel: true,
    })
    await Swal.fire({
      icon: isConfirmed ? 'success' : 'info',
      title: isConfirmed ? 'Removido!' : 'Cancelado',
      text: isConfirmed ? 'Evento removido com sucesso.' : 'Nenhuma alteração foi feita.',
      timer: 2000,
      showConfirmButton: false,
    })
  }

  async function demoFormulario() {
    const Swal = await criarSwal()
    const { value } = await Swal.fire({
      title: 'Novo evento',
      html: `
        <label for="sw-demo-titulo" style="display:block;text-align:left;font-weight:600;margin-bottom:4px">Título *</label>
        <input id="sw-demo-titulo" class="swal2-input" placeholder="Ex: Reunião de equipe" style="margin:0 0 12px" />
        <label for="sw-demo-desc" style="display:block;text-align:left;font-weight:600;margin-bottom:4px">Descrição</label>
        <textarea id="sw-demo-desc" class="swal2-textarea" placeholder="Detalhes opcionais" style="margin:0"></textarea>
      `,
      showCancelButton: true,
      confirmButtonText: 'Criar evento',
      cancelButtonText: 'Cancelar',
      focusConfirm: false,
      preConfirm: () => {
        const titulo = (document.getElementById('sw-demo-titulo') as HTMLInputElement).value.trim()
        if (!titulo) { Swal.showValidationMessage('O título é obrigatório'); return false }
        return { titulo, descricao: (document.getElementById('sw-demo-desc') as HTMLTextAreaElement).value }
      },
    })
    if (value) {
      await Swal.fire({ icon: 'success', title: 'Evento criado!', text: `"${value.titulo}" foi adicionado.`, timer: 2000, showConfirmButton: false })
    }
  }

  async function demoToast() {
    const Swal = await criarSwal()
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    })
    await Toast.fire({ icon: 'success', title: 'Evento salvo com sucesso!' })
  }

  async function demoSemAnimacao() {
    const Swal = (await import('sweetalert2')).default
    const SemAnimacao = Swal.mixin({
      showClass: { popup: '' },
      hideClass: { popup: '' },
    })
    await SemAnimacao.fire({
      title: 'Sem animação',
      text: 'Este modal apareceu instantaneamente (sem transição). Ideal para usuários com epilepsia fotossensível.',
      icon: 'info',
      confirmButtonText: 'Entendido',
    })
  }

  const botoes = [
    { label: '⚠️ Confirmação de exclusão', desc: 'Dialog com foco no botão cancelar (ação segura)', fn: demoConfirmar },
    { label: '📝 Formulário em modal',       desc: 'Input com validação inline no SweetAlert',          fn: demoFormulario },
    { label: '✅ Toast de sucesso',           desc: 'Notificação discreta no canto superior direito',    fn: demoToast },
    { label: '⚡ Modal sem animação',         desc: 'Aparece instantaneamente — seguro para epilepsia',  fn: demoSemAnimacao },
  ]

  return (
    <SecaoDemoTutorial
      demoTitle="SweetAlert2 em ação"
      tutorialTitle="Como usar o SweetAlert2 com acessibilidade"
      demo={
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
            Clique nos botões para ver cada tipo de alerta:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {botoes.map(b => (
              <button
                key={b.label}
                onClick={b.fn}
                className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950 transition-all group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <div className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-300 text-sm">
                  {b.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{b.desc}</div>
              </button>
            ))}
          </div>
        </div>
      }
      tutorial={
        <>
          <PassoTutorial numero={1} titulo="Instalar o SweetAlert2" defaultAberto>
            <BlocoCode linguagem="bash" codigo="npm install sweetalert2" />
          </PassoTutorial>

          <PassoTutorial numero={2} titulo="Criar o mixin acessível (swalConfig)">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Crie uma função que retorna um mixin do Swal com animações condicionadas à preferência do usuário:
            </p>
            <BlocoCode
              linguagem="ts"
              arquivo="src/lib/swalConfig.ts"
              codigo={`export function getPreferenceReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  const salvo = localStorage.getItem('reduziuMovimento')
  if (salvo !== null) return salvo === 'true'
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export async function criarSwal() {
  const Swal = (await import('sweetalert2')).default
  const semMovimento = getPreferenceReducedMotion()

  return Swal.mixin({
    // Se o usuário prefere redução de movimento: sem classes de animação
    showClass: { popup: semMovimento ? '' : 'swal2-show' },
    hideClass: { popup: semMovimento ? '' : 'swal2-hide' },
    returnFocus: true,  // retorna foco ao elemento que abriu o modal
  })
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={3} titulo="Confirmação de exclusão (focusCancel)">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Sempre use <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">focusCancel: true</code> em ações destrutivas — o foco inicial deve estar na ação segura:
            </p>
            <BlocoCode
              linguagem="tsx"
              codigo={`async function confirmarExclusao(titulo: string) {
  const Swal = await criarSwal()      // usa o mixin acessível
  const { isConfirmed } = await Swal.fire({
    title: 'Remover evento?',
    text: \`"\${titulo}" será removido permanentemente.\`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sim, remover',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#ef4444',
    focusCancel: true,                // ← foco na ação SEGURA
  })
  if (isConfirmed) {
    await removerEvento(id)
    await Swal.fire({ icon: 'success', title: 'Removido!', timer: 2000, showConfirmButton: false })
  }
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={4} titulo="Formulário com validação inline">
            <BlocoCode
              linguagem="tsx"
              codigo={`const { value } = await Swal.fire({
  title: 'Novo evento',
  html: \`
    <label for="titulo">Título *</label>
    <input id="titulo" class="swal2-input" />
  \`,
  showCancelButton: true,
  confirmButtonText: 'Salvar',
  focusConfirm: false,          // permite focar nos inputs antes de confirmar
  preConfirm: () => {
    const titulo = (document.getElementById('titulo') as HTMLInputElement).value
    if (!titulo.trim()) {
      Swal.showValidationMessage('O título é obrigatório')   // mensagem de erro acessível
      return false
    }
    return { titulo }
  },
})
if (value) {
  console.log('Título:', value.titulo)
}`}
            />
          </PassoTutorial>

          <PassoTutorial numero={5} titulo="Reduzir animações para epilepsia (WCAG 2.3.1)">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Três camadas de proteção contra animações:
            </p>
            <BlocoCode
              linguagem="css"
              arquivo="src/app/globals.css (trecho)"
              codigo={`/* 1. CSS global — respeita SO */
@media (prefers-reduced-motion: reduce) {
  .swal2-show, .swal2-hide {
    animation: none !important;
    transition: none !important;
  }
}

/* 2. Classe manual aplicada no <html> */
html.reduzir-movimento .swal2-show,
html.reduzir-movimento .swal2-hide {
  animation: none !important;
  transition: none !important;
}`}
            />
            <BlocoCode
              linguagem="ts"
              codigo={`// 3. JavaScript — remove classes de animação do mixin
const semMovimento = getPreferenceReducedMotion()
const Swal = (await import('sweetalert2')).default

const SwalSafe = Swal.mixin({
  showClass: { popup: semMovimento ? '' : 'swal2-show' },
  hideClass: { popup: semMovimento ? '' : 'swal2-hide' },
})`}
            />
          </PassoTutorial>
        </>
      }
    />
  )
}
