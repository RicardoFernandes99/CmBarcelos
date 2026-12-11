import DragScroll from '../DragScroll'
import { ArrowLeftRight, Clock } from 'lucide-react'
import { useState } from 'react'
import { busLines } from '../data'
import { Badge, ScreenHeader } from '../ui'

function nextTimes(times: string[]) {
  const now = new Date()
  const mins = now.getHours() * 60 + now.getMinutes()
  const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
  const idx = times.findIndex((t) => toMin(t) >= mins)
  return { idx, inMin: idx >= 0 ? toMin(times[idx]) - mins : null }
}

export default function Tuba() {
  const [lineId, setLineId] = useState(busLines[0].id)
  const [reversed, setReversed] = useState(false)
  const line = busLines.find((l) => l.id === lineId)!
  const stops = reversed ? [...line.stops].reverse() : line.stops
  const { idx, inMin } = nextTimes(line.times)

  return (
    <div>
      <ScreenHeader title="Autocarros TUBA" />
      <img src="./img/tuba.jpg" alt="Autocarro TUBA" className="aspect-[16/7] w-full object-cover" />

      <DragScroll className="mt-3 py-1 gap-2 px-4" role="tablist">
        {busLines.map((l) => (
          <button
            key={l.id}
            role="tab"
            aria-selected={l.id === lineId}
            onClick={() => setLineId(l.id)}
            className={`press flex h-11 shrink-0 items-center gap-2 rounded-xl px-3.5 text-[14px] font-bold ring-1 transition-colors duration-150 ${
              l.id === lineId ? 'bg-surface ring-2 ring-brand' : 'bg-surface ring-line text-ink-soft'
            }`}
          >
            <span className="grid size-6 place-items-center rounded-md text-[13px] text-white" style={{ background: l.color }}>
              {l.id}
            </span>
            {l.to}
          </button>
        ))}
      </DragScroll>

      <section className="mx-4 mt-4 rounded-2xl bg-surface p-4 ring-1 ring-line">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-bold text-ink-soft">Sentido</p>
            <p className="truncate text-[15px] font-bold">
              {stops[0]} → {stops[stops.length - 1]}
            </p>
          </div>
          <button onClick={() => setReversed((r) => !r)} aria-label="Inverter sentido" className="press grid size-11 place-items-center rounded-full bg-brand-tint text-brand">
            <ArrowLeftRight className="size-5" />
          </button>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-brand-wash px-3.5 py-3">
          <Clock className="size-5 text-brand" />
          {inMin !== null ? (
            <p className="text-[14.5px]">
              Próxima partida às <b className="tabular">{line.times[idx]}</b>
              <span className="text-ink-soft"> · daqui a {inMin < 60 ? `${inMin} min` : `${Math.floor(inMin / 60)} h ${inMin % 60} min`}</span>
            </p>
          ) : (
            <p className="text-[14.5px]">Sem mais partidas hoje. Primeira amanhã às <b>{line.times[0]}</b>.</p>
          )}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="px-5 text-[13px] font-bold text-ink-soft">Paragens</h2>
        <ol className="mx-4 mt-2 rounded-2xl bg-surface px-4 py-2 ring-1 ring-line">
          {stops.map((s, i) => (
            <li key={s} className="relative flex items-center gap-4 py-2.5">
              {i < stops.length - 1 && <span className="absolute left-[7px] top-1/2 h-full w-0.5" style={{ background: line.color, opacity: 0.35 }} />}
              <span
                className="relative z-10 size-4 shrink-0 rounded-full border-[3px] bg-surface"
                style={{ borderColor: line.color, background: i === 0 || i === stops.length - 1 ? line.color : undefined }}
              />
              <span className={`text-[15px] ${i === 0 || i === stops.length - 1 ? 'font-bold' : ''}`}>{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-6">
        <h2 className="px-5 text-[13px] font-bold text-ink-soft">Horário · dias úteis</h2>
        <div className="mx-4 mt-2 flex flex-wrap gap-2 rounded-2xl bg-surface p-4 ring-1 ring-line">
          {line.times.map((t, i) => (
            <span key={t} className={`tabular ${i < idx || idx < 0 ? 'opacity-40' : ''}`}>
              {i === idx ? <Badge>{t}</Badge> : <span className="inline-flex h-6 items-center px-1 text-[14px]">{t}</span>}
            </span>
          ))}
        </div>
        <p className="mx-5 mt-2 text-[13px] text-ink-faint">Bilhete simples: 1,10 € · Sábados com horário reduzido.</p>
      </section>
    </div>
  )
}
