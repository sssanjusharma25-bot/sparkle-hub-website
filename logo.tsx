import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn('size-10', className)}>
      <rect width="40" height="40" rx="10" className="fill-primary" />
      <path
        d="M20 7c1.2 6.6 4.4 9.8 11 11-6.6 1.2-9.8 4.4-11 11-1.2-6.6-4.4-9.8-11-11 6.6-1.2 9.8-4.4 11-11Z"
        className="fill-accent"
      />
      <path d="M29.5 26c.5 2.4 1.6 3.5 4 4-2.4.5-3.5 1.6-4 4-.5-2.4-1.6-3.5-4-4 2.4-.5 3.5-1.6 4-4Z" className="fill-primary-foreground" />
    </svg>
  )
}

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn('flex items-center gap-3', className)} aria-label="Sparkle Hub Services Ltd — home">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-tight',
            inverted ? 'text-primary-foreground' : 'text-primary',
          )}
        >
          Sparkle Hub
        </span>
        <span
          className={cn(
            'mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em]',
            inverted ? 'text-accent' : 'text-muted-foreground',
          )}
        >
          Services Ltd
        </span>
      </span>
    </Link>
  )
}
