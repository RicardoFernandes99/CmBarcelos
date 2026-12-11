import DragScroll from '../DragScroll'
import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { events, formatDate } from '../data'
import { Chip, ScreenHeader } from '../ui'

const cats = ['Tudo', ...Array.from(new Set(events.map((e) => e.category)))]

export default function Agenda() {
  const [cat, setCat] = useState('Tudo')
  const list = cat === 'Tudo' ? events : events.filter((e) => e.category === cat)

  return (
    <div>
      <ScreenHeader title="Agenda" />
      <DragScroll className="gap-2 px-4 pt-3 pb-1">
        {cats.map((c) => (
          <Chip key={c} active={c === cat} onClick={() => setCat(c)}>
            {c}
          </Chip>
        ))}
      </DragScroll>
      <h2 className="mt-5 px-5 text-[13px] font-bold capitalize text-ink-soft">{formatDate('2026-12-01', { month: 'long', year: 'numeric' })}</h2>
      <ul key={cat} className="stagger mt-2 space-y-2 px-4">
        {list.map((e) => (
          <li key={e.id}>
            <Link to={`/agenda/${e.id}`} className="press flex gap-4 rounded-2xl bg-surface p-3 ring-1 ring-line">
              <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-wash py-2 text-brand-deep">
                <span className="text-[11.5px] font-bold uppercase">{formatDate(e.date, { weekday: 'short' }).replace('.', '')}</span>
                <span className="tabular font-display text-[26px] leading-none">{formatDate(e.date, { day: 'numeric' })}</span>
              </div>
              <div className="min-w-0 flex-1 py-0.5">
                <p className="text-[12.5px] font-bold text-accent">{e.category}</p>
                <p className="mt-0.5 font-bold leading-snug">{e.title}</p>
                <p className="mt-1 flex items-center gap-1 text-[13.5px] text-ink-soft">
                  <MapPin className="size-3.5 shrink-0" /> <span className="truncate">{e.place} · {e.time}</span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
