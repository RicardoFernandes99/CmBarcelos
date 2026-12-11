import {
  Bus,
  CalendarDays,
  FileText,
  Home,
  LayoutGrid,
  Megaphone,
  MessageSquareHeart,
  MessagesSquare,
  Newspaper,
  Phone,
  Search,
  Utensils,
  Waves,
  X,
} from 'lucide-react'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const MenuCtx = createContext<{ open: boolean; setOpen: (v: boolean) => void }>(null!)
export const useMenu = () => useContext(MenuCtx)

export function MenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return <MenuCtx.Provider value={{ open, setOpen }}>{children}</MenuCtx.Provider>
}

type Item = { to: string; label: string; icon: typeof Home; end?: boolean }
const sections: { title?: string; items: Item[] }[] = [
  {
    items: [
      { to: '/', label: 'Início', icon: Home, end: true },
      { to: '/servicos', label: 'Todos os serviços', icon: LayoutGrid },
      { to: '/pesquisa', label: 'Pesquisar', icon: Search },
    ],
  },
  {
    title: 'Serviços',
    items: [
      { to: '/atendimento', label: 'Atendimento online', icon: MessagesSquare },
      { to: '/minha-rua', label: 'A Minha Rua', icon: Megaphone },
      { to: '/tuba', label: 'Autocarros TUBA', icon: Bus },
      { to: '/ementas', label: 'Ementas escolares', icon: Utensils },
      { to: '/piscinas', label: 'Piscinas', icon: Waves },
    ],
  },
  {
    title: 'Informação',
    items: [
      { to: '/noticias', label: 'Notícias', icon: Newspaper },
      { to: '/agenda', label: 'Agenda', icon: CalendarDays },
      { to: '/contactos', label: 'Contactos', icon: Phone },
      { to: '/opiniao', label: 'Reclamações e sugestões', icon: MessageSquareHeart },
      { to: '/mais', label: 'Os meus pedidos e mais', icon: FileText },
    ],
  },
]

export function SideMenu() {
  const { open, setOpen } = useMenu()
  const loc = useLocation()

  useEffect(() => setOpen(false), [loc.pathname, loc.search, setOpen])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])

  return (
    <div className={`absolute inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-[#0b2a33]/45 transition-opacity duration-300 ease-[var(--ease-out)] ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <nav
        aria-label="Menu principal"
        inert={!open}
        className={`absolute inset-y-0 left-0 flex w-[84%] max-w-[330px] flex-col bg-white shadow-[8px_0_32px_-12px_rgb(0_0_0/0.3)] transition-transform duration-[380ms] ease-[var(--ease-drawer)] ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between bg-brand px-5 pb-5 pt-6">
          <img src="./img/logo-branco.png" alt="Município de Barcelos" className="h-12" />
          <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="press grid size-11 place-items-center rounded-full text-white hover:bg-white/10">
            <X className="size-6" />
          </button>
        </div>
        <div className="scroll-area flex-1 overflow-y-auto py-3">
          {sections.map((s, i) => (
            <div key={i} className={i > 0 ? 'mt-3 border-t border-line pt-3' : ''}>
              {s.title && <p className="px-6 pb-1 pt-1 text-[12.5px] font-bold text-ink-faint">{s.title}</p>}
              {s.items.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `mx-3 flex min-h-12 items-center gap-3.5 rounded-xl px-3 text-[15.5px] transition-colors duration-150 ${
                      isActive ? 'bg-brand-tint font-bold text-brand-deep' : 'text-ink hover:bg-brand-wash'
                    }`
                  }
                >
                  <Icon className="size-5 text-brand" strokeWidth={2} />
                  {label}
                </NavLink>
              ))}
            </div>
          ))}
        </div>
        <p className="border-t border-line px-6 py-4 text-[12px] leading-snug text-ink-faint">Protótipo académico · IEU 2026/27 · IPVC</p>
      </nav>
    </div>
  )
}
