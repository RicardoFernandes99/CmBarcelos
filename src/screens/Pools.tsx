import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { pools } from '../data'
import { Badge, Button, ScreenHeader, Segmented } from '../ui'

export default function Pools() {
  const [id, setId] = useState(pools[0].id)
  const p = pools.find((x) => x.id === id)!
  const nav = useNavigate()

  return (
    <div>
      <ScreenHeader title="Piscinas municipais" />
      <div className="mt-4">
        <Segmented value={id} onChange={setId} options={pools.map((x) => ({ value: x.id, label: x.id === 'cobertas' ? 'Cobertas' : 'Exteriores' }))} />
      </div>

      <div key={id} className="screen-enter">
        <div className="px-5 pt-5">
          <div className="flex items-center gap-2">
            <h1 className="font-display text-[24px] text-brand-deep">{p.name}</h1>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-[14px] text-ink-soft">
            <MapPin className="size-4" /> {p.place}
          </p>
          <div className="mt-2.5">{p.open ? <Badge tone="ok">Aberto hoje</Badge> : <Badge tone="muted">Fechado até junho</Badge>}</div>
        </div>

        <section className="mt-5">
          <h2 className="px-5 text-[13px] font-bold text-ink-soft">Horário</h2>
          <dl className="mx-4 mt-2 divide-y divide-line rounded-2xl bg-surface ring-1 ring-line">
            {p.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 px-4 py-3.5 text-[15px]">
                <dt>{h.days}</dt>
                <dd className="tabular text-right font-bold">{h.time}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-6">
          <h2 className="px-5 text-[13px] font-bold text-ink-soft">Preços</h2>
          <dl className="mx-4 mt-2 divide-y divide-line rounded-2xl bg-surface ring-1 ring-line">
            {p.prices.map((h) => (
              <div key={h.label} className="flex justify-between gap-4 px-4 py-3.5 text-[15px]">
                <dt>{h.label}</dt>
                <dd className="tabular shrink-0 font-bold">{h.price}</dd>
              </div>
            ))}
          </dl>
        </section>

        {p.open && (
          <div className="mx-4 mt-6">
            <Button className="w-full" onClick={() => nav('/atendimento?assunto=geral&msg=Inscrição em aulas de natação')}>
              Pedir inscrição em aulas
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
