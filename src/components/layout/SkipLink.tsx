export function SkipLink() {
  return (
    <a
      href="#conteudo-principal"
      className="
        sr-only
        focus:not-sr-only
        focus:fixed focus:top-4 focus:left-4
        focus:z-[9999]
        focus:bg-blue-600 focus:text-white
        focus:px-5 focus:py-3 focus:rounded-lg
        focus:font-semibold focus:shadow-xl
        focus:outline-2 focus:outline-offset-2 focus:outline-white
      "
    >
      Ir para o conteúdo principal
    </a>
  )
}
