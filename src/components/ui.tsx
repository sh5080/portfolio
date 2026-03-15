import type { ReactNode } from 'react'
import type { LinkedPoint } from '../content/types'

const textLink = 'font-medium text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue'

function renderPoint(p: string | LinkedPoint): ReactNode {
  if (typeof p === 'string') return p
  const i = p.text.indexOf(p.linkText)
  if (i < 0) return p.text
  return (
    <>
      {p.text.slice(0, i)}
      <a href={p.href} target="_blank" rel="noopener noreferrer" className={textLink}>
        {p.linkText}
      </a>
      {p.text.slice(i + p.linkText.length)}
    </>
  )
}

export function Bullets({ items, tone = 'ink' }: { items: (string | LinkedPoint)[]; tone?: 'ink' | 'mute' }) {
  return (
    <ul className="m-0 grid list-none gap-2.5 p-0">
      {items.map((t) => (
        <li
          key={typeof t === 'string' ? t : t.text}
          className={`relative pl-4 before:absolute before:left-0 before:top-[0.72em] before:size-[5px] before:rounded-full before:bg-faint ${
            tone === 'mute' ? 'text-mute' : ''
          }`}
        >
          {renderPoint(t)}
        </li>
      ))}
    </ul>
  )
}

export function Chips({ items, onWash }: { items: string[]; onWash?: boolean }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
      {items.map((t) => (
        <li key={t} className={`rounded-full px-2.5 py-1 text-[13px] leading-none text-mute ${onWash ? 'bg-paper' : 'bg-wash'}`}>
          {t}
        </li>
      ))}
    </ul>
  )
}

export function SectionHead({ id, title, lead }: { id: string; title: string; lead?: ReactNode }) {
  return (
    <header className="mb-10 max-w-[720px] sm:mb-14">
      <h2 id={`${id}-title`} className="m-0 text-[clamp(28px,4vw,40px)] font-bold leading-[1.2] tracking-[-0.03em]">
        {title}
      </h2>
      {lead && <p className="mt-4 mb-0 text-[17px] text-mute">{lead}</p>}
    </header>
  )
}

export function LinkButton({
  href,
  children,
  primary,
  inverted,
}: {
  href: string
  children: ReactNode
  primary?: boolean
  inverted?: boolean
}) {
  const external = href.startsWith('http')
  const base =
    'inline-flex min-h-11 items-center gap-1.5 rounded-xl px-4 text-[15px] font-semibold no-underline transition active:translate-y-px'
  const look = inverted
    ? primary
      ? 'bg-white text-[#14110f] hover:bg-white/90'
      : 'border border-white/35 text-white hover:bg-white/10'
    : primary
      ? 'bg-blue text-paper hover:opacity-90'
      : 'border border-rule text-ink hover:border-faint hover:bg-wash'
  return (
    <a
      href={href}
      className={`${base} ${look}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external && <span aria-hidden className="text-[13px] opacity-60">↗</span>}
    </a>
  )
}
