// Petits composants d'interface réutilisables.

/** Bouton principal / secondaire / fantôme. */
export function Button({ variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold ' +
    'transition-all duration-150 active:scale-[.98] disabled:opacity-40 disabled:cursor-not-allowed select-none'
  const variants = {
    primary: 'bg-accent text-ink hover:brightness-110 shadow-lg shadow-accent/20',
    secondary: 'bg-panel2 text-zinc-100 border border-line hover:border-accent/50',
    ghost: 'text-zinc-300 hover:text-white hover:bg-panel2',
  }
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}

/** Carte de surface. */
export function Card({ className = '', children }) {
  return <div className={`card p-5 sm:p-6 ${className}`}>{children}</div>
}

/** Étiquette / pastille. */
export function Pill({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${className}`}>
      {children}
    </span>
  )
}

/** Barre de progression. */
export function ProgressBar({ value, max }) {
  const pct = max ? Math.round((value / max) * 100) : 0
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-panel2">
      <div
        className="h-full rounded-full bg-accent transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

/**
 * Rangée de caractères accentués pour aider la saisie (sans clavier espagnol).
 * `onInsert(char)` insère le caractère ; le composant parent gère le focus.
 */
export function AccentKeys({ onInsert }) {
  const chars = ['á', 'é', 'í', 'ó', 'ú', 'ñ', '¿', '¡']
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {chars.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onInsert(c)}
          className="rounded-lg border border-line bg-panel2 px-2.5 py-1 text-sm text-zinc-300 hover:border-accent/50 hover:text-white"
        >
          {c}
        </button>
      ))}
    </div>
  )
}
