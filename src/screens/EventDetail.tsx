import { CalendarPlus, Clock, MapPin, Ticket } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { events, formatDate } from '../data'
import { Button, ScreenHeader } from '../ui'

export default function EventDetail() {
  const { id } = useParams()
  const e = events.find((x) => x.id === id) ?? events[0]

  return (
    <div>
      <ScreenHeader title="Evento" />
      {e.image ? (
        <img src={e.image} alt="" className="aspect-[16/10] w-full object-cover object-top" />
      ) : (
        <div className="flex aspect-[16/7] items-end bg-brand-deep px-5 pb-4">
          <img src="./img/logo-branco-hd.png" alt="" className="h-14 opacity-25" />
        </div>
      )}
      <div className="px-5 pt-5">
        <p className="text-[13px] font-bold text-accent">{e.category}</p>
        <h1 className="mt-1 text-balance font-display text-[26px] leading-tight text-brand-deep">{e.title}</h1>
      </div>
      <dl className="mx-4 mt-5 divide-y divide-line rounded-2xl bg-surface ring-1 ring-line">
        {[
          [Clock, 'Quando', `${formatDate(e.date, { weekday: 'long', day: 'numeric', month: 'long' })} · ${e.time}`],
          [MapPin, 'Onde', e.place],
          [Ticket, 'Preço', e.price],
        ].map(([Icon, k, v]) => {
          const I = Icon as typeof Clock
          return (
            <div key={k as string} className="flex items-center gap-3 px-4 py-3">
              <I className="size-5 shrink-0 text-brand" />
              <div>
                <dt className="text-[12.5px] font-bold text-ink-soft">{k as string}</dt>
                <dd className="text-[15px] font-bold first-letter:uppercase">{v as string}</dd>
              </div>
            </div>
          )
        })}
      </dl>
      <p className="px-5 pt-5 text-[16px] leading-relaxed">{e.description}</p>
      <div className="mx-4 mt-6 flex gap-2">
        <Button className="flex-1" onClick={() => toast.success('Adicionado ao calendário', { description: e.title })}>
          <CalendarPlus className="size-5" /> Adicionar ao calendário
        </Button>
      </div>
    </div>
  )
}
