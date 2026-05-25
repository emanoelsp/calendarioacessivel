interface SecaoDemoTutorialProps {
  demoTitle?: string
  tutorialTitle?: string
  demo: React.ReactNode
  tutorial: React.ReactNode
}

export function SecaoDemoTutorial({
  demoTitle = 'Demonstração ao vivo',
  tutorialTitle = 'Tutorial passo a passo',
  demo,
  tutorial,
}: SecaoDemoTutorialProps) {
  return (
    <div className="space-y-10">
      {/* Demo */}
      <section aria-labelledby="demo-heading">
        <h2
          id="demo-heading"
          className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2"
        >
          <span className="w-2 h-6 bg-blue-500 rounded-full inline-block" aria-hidden="true" />
          {demoTitle}
        </h2>
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm">
          {demo}
        </div>
      </section>

      {/* Divisor */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-slate-200 dark:border-slate-700" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-slate-50 dark:bg-slate-900 px-4 text-sm text-slate-500 font-medium uppercase tracking-wider">
            Tutorial
          </span>
        </div>
      </div>

      {/* Tutorial */}
      <section aria-labelledby="tutorial-heading">
        <h2
          id="tutorial-heading"
          className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2"
        >
          <span className="w-2 h-6 bg-emerald-500 rounded-full inline-block" aria-hidden="true" />
          {tutorialTitle}
        </h2>
        <div className="space-y-3">
          {tutorial}
        </div>
      </section>
    </div>
  )
}
