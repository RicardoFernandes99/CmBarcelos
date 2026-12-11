import { Search } from 'lucide-react'
import { iconMap } from '../icons'
import { Link } from 'react-router-dom'
import { serviceGroups } from '../data'
import { Group, Row, ScreenHeader } from '../ui'

export default function Services() {
  return (
    <div>
      <ScreenHeader back={false} />
      <div className="flex items-end justify-between px-5 pb-4 pt-5">
        <div>
          <h1 className="font-display text-[26px] text-brand-deep">Serviços</h1>
          <p className="mt-0.5 text-[14px] text-ink-soft">Tudo o que pode tratar com a Câmara, num só sítio.</p>
        </div>
        <Link to="/pesquisa" aria-label="Pesquisar serviços" className="press grid size-11 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
          <Search className="size-5" />
        </Link>
      </div>
      <div className="no-scrollbar sticky top-14 z-10 flex gap-2 overflow-x-auto bg-paper/95 px-4 py-2 backdrop-blur-md">
        {serviceGroups.map((g) => (
          <a
            key={g.id}
            href={`#grupo-${g.id}`}
            onClick={(e) => {
              e.preventDefault()
              document.getElementById(`grupo-${g.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
            className="press h-9 shrink-0 rounded-full border border-line bg-surface px-3.5 text-[14px] font-bold leading-9 text-ink-soft"
          >
            {g.name}
          </a>
        ))}
      </div>
      <div className="mt-3 space-y-6">
        {serviceGroups.map((g) => {
          const Icon = iconMap[g.icon]
          return (
            <div key={g.id} id={`grupo-${g.id}`} className="scroll-mt-28">
              <Group title={g.name}>
                {g.items.map((s) => (
                  <Row key={s.id} icon={Icon} title={s.name} subtitle={s.desc} to={s.route} href={s.external} />
                ))}
              </Group>
            </div>
          )
        })}
      </div>
    </div>
  )
}
