import { ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Menu, type LucideIcon } from 'lucide-react'
import { useMenu } from './SideMenu'
import { createContext, useContext, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'

/* ---------- Estado da sessão (só em memória, sem BD) ---------- */

export type Submission = { id: string; kind: string; title: string; date: string; ref: string }

const SessionCtx = createContext<{
  submissions: Submission[]
  add: (s: Omit<Submission, 'id' | 'date' | 'ref'>) => Submission
}>(null!)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const add = (s: Omit<Submission, 'id' | 'date' | 'ref'>) => {
    const item: Submission = {
      ...s,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      ref: `CMB-${new Date().getFullYear()}-${String(Math.floor(10000 + Math.random() * 89999))}`,
    }
    setSubmissions((p) => [item, ...p])
    return item
  }
  return <SessionCtx.Provider value={{ submissions, add }}>{children}</SessionCtx.Provider>
}
export const useSession = () => useContext(SessionCtx)

/* ---------- Cabeçalho de ecrã ---------- */

export function MenuButton({ light = false }: { light?: boolean }) {
  const { setOpen } = useMenu()
  return (
    <button
      onClick={() => setOpen(true)}
      aria-label="Abrir menu"
      className={`press grid size-11 shrink-0 place-items-center rounded-full ${light ? 'text-white hover:bg-white/10' : 'text-brand hover:bg-brand-tint'}`}
    >
      <Menu className="size-6" strokeWidth={2.1} />
    </button>
  )
}

/** back=true: ecrã de detalhe (voltar à esquerda, menu à direita). back=false: ecrã principal (menu + logótipo). */
export function ScreenHeader({ title, back = true, action }: { title?: string; back?: boolean; action?: ReactNode }) {
  const nav = useNavigate()
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-1 border-b border-line bg-white/92 px-2 backdrop-blur-md">
      {back ? (
        <button
          onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))}
          className="press grid size-11 shrink-0 place-items-center rounded-full text-brand hover:bg-brand-tint"
          aria-label="Voltar"
        >
          <ChevronLeft className="size-6" strokeWidth={2.2} />
        </button>
      ) : (
        <MenuButton />
      )}
      {back ? (
        <h1 className="min-w-0 flex-1 truncate text-[17px] font-bold">{title}</h1>
      ) : (
        <Link to="/" className="flex flex-1 flex-col leading-none text-brand" aria-label="Município de Barcelos, início">
          <span className="font-display text-[20px] tracking-[0.12em]">BARCELOS</span>
          <span className="mt-0.5 pl-[0.15em] text-[9.5px] font-bold tracking-[0.3em]">MUNICÍPIO</span>
        </Link>
      )}
      {action}
      {back && <MenuButton />}
    </header>
  )
}

/** Título dos ecrãs principais: mesmas medidas em todos para não haver saltos entre páginas. */
export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="px-5 pb-3 pt-5">
      <h1 className="font-display text-[26px] leading-tight text-brand-deep">{title}</h1>
      {subtitle && <p className="mt-1 text-[14px] text-ink-soft">{subtitle}</p>}
    </div>
  )
}

/* ---------- Listas ---------- */

export function Group({ title, children, className = '' }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      {title && <h2 className="mb-2 px-5 text-[13px] font-bold text-ink-soft">{title}</h2>}
      <div className="mx-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">{children}</div>
    </section>
  )
}

type RowProps = {
  icon?: LucideIcon
  title: string
  subtitle?: string
  to?: string
  href?: string
  onClick?: () => void
  trailing?: ReactNode
}

export function Row({ icon: Icon, title, subtitle, to, href, onClick, trailing }: RowProps) {
  const inner = (
    <>
      {Icon && (
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-wash text-brand">
          <Icon className="size-5" strokeWidth={1.9} />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold leading-snug">{title}</span>
        {subtitle && <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-soft">{subtitle}</span>}
      </span>
      {trailing ?? (href ? <ExternalLink className="size-4 shrink-0 text-ink-faint" /> : <ChevronRight className="size-5 shrink-0 text-ink-faint" />)}
    </>
  )
  const cls = 'press flex w-full items-center gap-3 px-4 py-3 text-left active:bg-brand-wash min-h-[60px]'
  if (to) return <Link to={to} className={cls}>{inner}</Link>
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {inner}
      </a>
    )
  return (
    <button onClick={onClick} className={cls}>
      {inner}
    </button>
  )
}

/* ---------- Botões e campos ---------- */

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }) {
  const v =
    variant === 'primary'
      ? 'bg-brand text-white hover:bg-brand-mid disabled:bg-ink-faint/40'
      : 'bg-brand-tint text-brand-deep hover:bg-brand-tint/70'
  return (
    <button
      {...rest}
      className={`press inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-bold disabled:cursor-not-allowed ${v} ${className}`}
    >
      {children}
    </button>
  )
}

export function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[14px] font-bold">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="mt-1.5 block text-[13px] font-bold text-[#b42318]">
          {error}
        </span>
      ) : (
        hint && <span className="mt-1.5 block text-[13px] text-ink-faint">{hint}</span>
      )}
    </label>
  )
}

export const inputCls = (err?: string) =>
  `w-full rounded-xl border bg-surface px-3.5 py-3 text-[15px] outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink-faint focus:border-brand focus:shadow-[0_0_0_3px_var(--color-brand-tint)] ${
    err ? 'border-[#b42318]' : 'border-line'
  }`

/** Select com seta própria, alinhada ao padding dos campos (a seta nativa fica colada à margem). */
export function Select({ className = '', ...rest }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...rest} className={`${inputCls()} appearance-none pr-11 ${className}`} />
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-ink-faint" />
    </div>
  )
}

export function Chip({ active, children, onClick }: { active?: boolean; children: ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`press h-9 shrink-0 rounded-full border px-3.5 text-[14px] font-bold transition-colors duration-150 ${
        active ? 'border-brand bg-brand text-white' : 'border-line bg-surface text-ink-soft'
      }`}
    >
      {children}
    </button>
  )
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string }[]
}) {
  const idx = options.findIndex((o) => o.value === value)
  return (
    <div className="relative mx-4 grid rounded-xl bg-[#eef2f3] p-1" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      <span
        className="absolute inset-y-1 left-1 rounded-lg bg-surface shadow-[0_1px_3px_rgb(20_38_44/0.12)] transition-transform duration-250 ease-[var(--ease-out)]"
        style={{ width: `calc((100% - 8px) / ${options.length})`, transform: `translateX(${idx * 100}%)` }}
      />
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`relative z-10 h-9 rounded-lg text-[14px] font-bold transition-colors duration-200 ${
            o.value === value ? 'text-brand-deep' : 'text-ink-soft'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Badge({ children, tone = 'brand' }: { children: ReactNode; tone?: 'brand' | 'ok' | 'muted' }) {
  const t = {
    brand: 'bg-brand-tint text-brand-deep',
    ok: 'bg-[#e4f2e1] text-[#2f6a2a]',
    muted: 'bg-[#eef1f2] text-ink-soft',
  }[tone]
  return <span className={`inline-flex h-6 items-center rounded-md px-2 text-[12.5px] font-bold ${t}`}>{children}</span>
}
