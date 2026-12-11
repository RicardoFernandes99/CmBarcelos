import { iconMap } from '../icons'
import { serviceGroups } from '../data'
import { Group, PageTitle, Row, ScreenHeader } from '../ui'

export default function Services() {
  return (
    <div>
      <ScreenHeader back={false} />
      <PageTitle title="Serviços" subtitle="Tudo o que pode tratar com a Câmara, num só sítio." />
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
