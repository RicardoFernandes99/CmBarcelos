import DragScroll from '../DragScroll'
import { CalendarDays, FileText, LayoutGrid, Newspaper, Search as SearchIcon, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { allServices, events, formatDate, news } from '../data'
import { Chip, Group, PageTitle, Row, ScreenHeader } from '../ui'

const suggestions = ['piscinas', 'ementas', 'autocarro', 'contactos', 'lixo', 'feira']

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Search() {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<'all' | 'services' | 'news' | 'events'>('all')
  const term = norm(q.trim())

  const results = useMemo(() => {
    if (!term) return null
    const has = (...f: string[]) => f.some((x) => norm(x).includes(term))
    return {
      services: allServices.filter((s) => has(s.name, s.desc, s.keywords)),
      news: news.filter((n) => has(n.title, n.lead, n.category)),
      events: events.filter((e) => has(e.title, e.place, e.category)),
    }
  }, [term])

  const total = results ? results.services.length + results.news.length + results.events.length : 0
  // se o filtro escolhido ficar sem resultados, volta a 'Tudo'
  const activeFilter = results && filter !== 'all' && results[filter].length === 0 ? 'all' : filter

  return (
    <div>
      <ScreenHeader back={false} />
      <PageTitle title="Pesquisa" />
      <div className="sticky top-14 z-10 bg-paper/95 px-4 pb-3 pt-1 backdrop-blur-md">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-brand" strokeWidth={2.2} />
          <input
            autoFocus
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ex.: piscinas, ementas, TUBA"
            aria-label="Pesquisar"
            className="h-13 w-full rounded-2xl border border-line bg-surface pl-11 pr-11 text-[16px] outline-none transition-[border-color,box-shadow] duration-150 focus:border-brand focus:shadow-[0_0_0_3px_var(--color-brand-tint)] [&::-webkit-search-cancel-button]:hidden"
          />
          {q && (
            <button onClick={() => setQ('')} aria-label="Limpar pesquisa" className="press absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-ink-faint">
              <X className="size-5" />
            </button>
          )}
        </div>
        {results && total > 0 && (
          <DragScroll className="-mx-4 mt-3 gap-2 px-4">
            <Chip active={activeFilter === 'all'} onClick={() => setFilter('all')}>Tudo · {total}</Chip>
            {results.services.length > 0 && (
              <Chip active={activeFilter === 'services'} onClick={() => setFilter('services')}>Serviços · {results.services.length}</Chip>
            )}
            {results.news.length > 0 && (
              <Chip active={activeFilter === 'news'} onClick={() => setFilter('news')}>Notícias · {results.news.length}</Chip>
            )}
            {results.events.length > 0 && (
              <Chip active={activeFilter === 'events'} onClick={() => setFilter('events')}>Agenda · {results.events.length}</Chip>
            )}
          </DragScroll>
        )}
      </div>

      {!results && (
        <div className="px-5 pt-3">
          <p className="text-[13px] font-bold text-ink-soft">Pesquisas frequentes</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <Chip key={s} onClick={() => setQ(s)}>
                {s}
              </Chip>
            ))}
          </div>
        </div>
      )}

      {results && total === 0 && (
        <div className="px-8 pt-16 text-center">
          <FileText className="mx-auto size-10 text-ink-faint" strokeWidth={1.5} />
          <p className="mt-3 font-bold">Sem resultados para “{q}”</p>
          <p className="mt-1 text-[14px] text-ink-soft">Experimente outra palavra ou consulte a lista de serviços.</p>
        </div>
      )}

      {results && (
        <div className="space-y-6 pt-2">
          {(activeFilter === 'all' || activeFilter === 'services') && results.services.length > 0 && (
            <Group title="Serviços">
              {results.services.map((s) => (
                <Row key={s.id} icon={LayoutGrid} title={s.name} subtitle={s.desc} to={s.route} href={s.external} />
              ))}
            </Group>
          )}
          {(activeFilter === 'all' || activeFilter === 'news') && results.news.length > 0 && (
            <Group title="Notícias">
              {results.news.map((n) => (
                <Row key={n.id} icon={Newspaper} title={n.title} subtitle={formatDate(n.date, { day: 'numeric', month: 'long' })} to={`/noticias/${n.id}`} />
              ))}
            </Group>
          )}
          {(activeFilter === 'all' || activeFilter === 'events') && results.events.length > 0 && (
            <Group title="Agenda">
              {results.events.map((e) => (
                <Row key={e.id} icon={CalendarDays} title={e.title} subtitle={`${formatDate(e.date)} · ${e.place}`} to={`/agenda/${e.id}`} />
              ))}
            </Group>
          )}
        </div>
      )}
    </div>
  )
}
