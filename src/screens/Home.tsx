import { ArrowRight, Bus, CalendarDays, MapPin, MessagesSquare, Phone, Search, Utensils, Waves, Megaphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contacts, events, formatDate, news } from '../data'
import { MenuButton, useSession } from '../ui'

const quick = [
  { to: '/atendimento', label: 'Atendimento online', icon: MessagesSquare },
  { to: '/minha-rua', label: 'A Minha Rua', icon: Megaphone },
  { to: '/tuba', label: 'Autocarros TUBA', icon: Bus },
  { to: '/ementas', label: 'Ementas escolares', icon: Utensils },
  { to: '/piscinas', label: 'Piscinas', icon: Waves },
  { to: '/agenda', label: 'Agenda', icon: CalendarDays },
]

function greeting() {
  const h = new Date().getHours()
  return h < 13 ? 'Bom dia' : h < 20 ? 'Boa tarde' : 'Boa noite'
}

export default function Home() {
  const { submissions } = useSession()
  const next = events[0]
  const today = new Date().toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div>
      <section className="no-enter relative bg-brand px-5 pb-16 pt-3 text-white">
        <div className="-mx-3 flex items-center gap-1">
          <MenuButton light />
          <img src="./img/logo-branco.png" alt="Município de Barcelos" className="mr-auto h-12 w-auto" />
          <Link to="/contactos" className="press grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label="Contactos">
            <Phone className="size-5" />
          </Link>
        </div>
        <p className="mt-5 text-[14px] text-white/70 first-letter:uppercase">{today}</p>
        <h1 className="font-display text-[30px] leading-tight">{greeting()}, Barcelos.</h1>
      </section>

      <div className="relative z-10 -mt-7 px-4">
        <Link
          to="/pesquisa"
          className="press flex h-14 items-center gap-3 rounded-2xl border border-line bg-surface px-4 text-[15px] text-ink-faint shadow-[0_8px_24px_-12px_rgb(4_66_80/0.35)]"
        >
          <Search className="size-5 text-brand" strokeWidth={2.2} />
          Pesquisar serviços, notícias…
        </Link>
      </div>

      {submissions.length > 0 && (
        <Link to="/mais" className="press mx-4 mt-4 flex items-center gap-3 rounded-2xl bg-brand-tint px-4 py-3 text-[14px] text-brand-deep">
          <span className="font-bold">{submissions.length} pedido{submissions.length > 1 ? 's' : ''} em análise</span>
          <span className="ml-auto text-[13px]">Ver</span>
          <ArrowRight className="size-4" />
        </Link>
      )}

      <section className="mt-7">
        <div className="flex items-baseline justify-between px-5">
          <h2 className="text-[17px] font-bold">O que precisa hoje?</h2>
          <Link to="/servicos" className="text-[14px] font-bold text-brand">
            Todos os serviços
          </Link>
        </div>
        <div className="stagger mt-3 grid grid-cols-3 gap-2 px-4">
          {quick.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className="press flex flex-col items-start gap-3 rounded-2xl bg-surface p-3 pb-3.5 ring-1 ring-line">
              <Icon className="size-6 text-brand" strokeWidth={1.9} />
              <span className="text-[13.5px] font-bold leading-tight">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="px-5 text-[17px] font-bold">Próximo na agenda</h2>
        <Link to={`/agenda/${next.id}`} className="press mx-4 mt-3 flex gap-4 rounded-2xl bg-surface p-3 ring-1 ring-line">
          <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-accent/10 py-2 text-accent">
            <span className="text-[12px] font-bold uppercase">{formatDate(next.date, { month: 'short' }).replace('.', '')}</span>
            <span className="tabular font-display text-[28px] leading-none">{formatDate(next.date, { day: 'numeric' })}</span>
          </div>
          <div className="min-w-0 py-1">
            <p className="font-bold leading-snug">{next.title}</p>
            <p className="mt-1 flex items-center gap-1 text-[13.5px] text-ink-soft">
              <MapPin className="size-3.5" /> {next.place} · {next.time}
            </p>
          </div>
        </Link>
      </section>

      <section className="mt-8">
        <div className="flex items-baseline justify-between px-5">
          <h2 className="text-[17px] font-bold">Notícias</h2>
          <Link to="/noticias" className="text-[14px] font-bold text-brand">
            Ver todas
          </Link>
        </div>
        <div className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1">
          {news.slice(0, 5).map((n) => (
            <Link key={n.id} to={`/noticias/${n.id}`} className="press w-[260px] shrink-0 snap-start overflow-hidden rounded-2xl bg-surface ring-1 ring-line">
              <img src={n.image} alt="" className="aspect-[16/10] w-full object-cover" loading="lazy" />
              <div className="p-3">
                <p className="text-[12.5px] font-bold text-brand">
                  {n.category} · {formatDate(n.date)}
                </p>
                <p className="mt-1 line-clamp-2 text-[15px] font-bold leading-snug">{n.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-4 mt-8 rounded-2xl bg-surface p-4 ring-1 ring-line">
        <p className="text-[13px] font-bold text-ink-soft">Câmara Municipal</p>
        <p className="mt-1 text-[15px] font-bold">{contacts.hours}</p>
        <p className="mt-0.5 text-[13.5px] text-ink-soft">{contacts.address}</p>
        <div className="mt-3 flex gap-2">
          <a href={`tel:${contacts.phone.replace(/\s/g, '')}`} className="press flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-brand text-[14px] font-bold text-white">
            <Phone className="size-4" /> Ligar
          </a>
          <Link to="/contactos" className="press flex h-11 flex-1 items-center justify-center rounded-xl bg-brand-tint text-[14px] font-bold text-brand-deep">
            Mais contactos
          </Link>
        </div>
      </section>
    </div>
  )
}
