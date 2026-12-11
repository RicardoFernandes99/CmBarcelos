import { Home as HomeIcon, LayoutGrid, Newspaper, Search as SearchIcon, Menu } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from 'sonner'
import { SessionProvider } from './ui'
import Home from './screens/Home'
import Search from './screens/Search'
import Services from './screens/Services'
import NewsList from './screens/NewsList'
import NewsDetail from './screens/NewsDetail'
import Contacts from './screens/Contacts'
import Menus from './screens/Menus'
import Tuba from './screens/Tuba'
import Pools from './screens/Pools'
import Atendimento from './screens/Atendimento'
import MinhaRua from './screens/MinhaRua'
import Agenda from './screens/Agenda'
import EventDetail from './screens/EventDetail'
import Feedback from './screens/Feedback'
import More from './screens/More'

const tabs = [
  { to: '/', label: 'Início', icon: HomeIcon, end: true },
  { to: '/servicos', label: 'Serviços', icon: LayoutGrid },
  { to: '/pesquisa', label: 'Pesquisa', icon: SearchIcon },
  { to: '/noticias', label: 'Notícias', icon: Newspaper },
  { to: '/mais', label: 'Mais', icon: Menu },
]

function TabBar() {
  return (
    <nav className="z-30 grid shrink-0 grid-cols-5 border-t border-line bg-surface/95 pb-[max(env(safe-area-inset-bottom),6px)] backdrop-blur-md">
      {tabs.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `press flex flex-col items-center gap-0.5 pt-2 pb-1 text-[11.5px] font-bold transition-colors duration-150 ${
              isActive ? 'text-brand' : 'text-ink-faint'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span className={`grid h-7 w-14 place-items-center rounded-full transition-colors duration-200 ${isActive ? 'bg-brand-tint' : ''}`}>
                <Icon className="size-[21px]" strokeWidth={isActive ? 2.3 : 1.9} />
              </span>
              {label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

function Screens() {
  const loc = useLocation()
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [loc.pathname])

  return (
    <div ref={scroller} id="scroller" className="scroll-area relative flex-1 overflow-y-auto overscroll-contain bg-paper">
      <div key={loc.pathname} className="screen-enter min-h-full pb-8">
        <Routes location={loc}>
          <Route path="/" element={<Home />} />
          <Route path="/servicos" element={<Services />} />
          <Route path="/pesquisa" element={<Search />} />
          <Route path="/noticias" element={<NewsList />} />
          <Route path="/noticias/:id" element={<NewsDetail />} />
          <Route path="/contactos" element={<Contacts />} />
          <Route path="/ementas" element={<Menus />} />
          <Route path="/tuba" element={<Tuba />} />
          <Route path="/piscinas" element={<Pools />} />
          <Route path="/atendimento" element={<Atendimento />} />
          <Route path="/minha-rua" element={<MinhaRua />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/agenda/:id" element={<EventDetail />} />
          <Route path="/opiniao" element={<Feedback />} />
          <Route path="/mais" element={<More />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="hidden h-11 shrink-0 items-center justify-between bg-paper px-7 text-[14px] font-bold sm:flex" aria-hidden>
      <span className="tabular">9:41</span>
      <span className="absolute left-1/2 top-2.5 h-7 w-28 -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-1.5">
        <svg width="18" height="11" viewBox="0 0 18 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="6" rx="1" /><rect x="10" y="2.5" width="3" height="8.5" rx="1" /><rect x="15" y="0" width="3" height="11" rx="1" /></svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="16" height="8" rx="1.8" fill="currentColor" /><rect x="23" y="4" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".4" /></svg>
      </span>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <SessionProvider>
        <div className="flex h-full items-center justify-center sm:p-6">
          <aside className="mr-14 hidden max-w-72 lg:block">
            <img src="./img/logo.jpg" alt="Município de Barcelos" className="mb-6 w-28 mix-blend-multiply" />
            <h1 className="font-display text-3xl leading-tight text-brand-deep">App Município de Barcelos</h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              Protótipo académico de uma app móvel para a Câmara Municipal de Barcelos. Os dados são de demonstração e nada é enviado.
            </p>
            <p className="mt-4 text-[13px] text-ink-faint">IEU 2026/27 · Mestrado em Engenharia Informática · IPVC</p>
          </aside>
          <div
            id="phone"
            className="relative flex h-full w-full flex-col overflow-hidden bg-paper [transform:translateZ(0)] sm:h-[844px] sm:max-h-[calc(100vh-48px)] sm:w-[390px] sm:rounded-[48px] sm:border-[10px] sm:border-[#111] sm:shadow-[0_30px_80px_-20px_rgb(4_66_80/0.45)]"
          >
            <StatusBar />
            <Screens />
            <TabBar />
            <Toaster
              position="top-center"
              offset={56}
              toastOptions={{
                style: { fontFamily: 'var(--font-sans)', fontSize: 14, borderRadius: 14 },
              }}
            />
          </div>
        </div>
      </SessionProvider>
    </HashRouter>
  )
}
