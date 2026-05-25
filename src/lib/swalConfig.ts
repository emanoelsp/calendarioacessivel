// Mixin global com animações condicionadas à preferência do sistema/usuário

export function getPreferenceReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  const salvo = localStorage.getItem('reduziuMovimento')
  if (salvo !== null) return salvo === 'true'
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export async function criarSwal() {
  const Swal = (await import('sweetalert2')).default
  const semMovimento = getPreferenceReducedMotion()

  return Swal.mixin({
    showClass:   { popup: semMovimento ? '' : 'swal2-show',   backdrop: semMovimento ? '' : 'swal2-backdrop-show' },
    hideClass:   { popup: semMovimento ? '' : 'swal2-hide',   backdrop: semMovimento ? '' : 'swal2-backdrop-hide' },
    returnFocus: true,
    customClass: {
      popup:             'swal-popup-acessivel',
      confirmButton:     'swal-btn-confirmar',
      cancelButton:      'swal-btn-cancelar',
    },
  })
}
