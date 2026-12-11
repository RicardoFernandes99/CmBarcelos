import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatDate, news } from '../data'
import { Chip, ScreenHeader } from '../ui'

const cats = ['Todas', ...Array.from(new Set(news.map((n) => n.category)))]

export default function NewsList() {
  const [cat, setCat] = useState('Todas')
  const list = cat === 'Todas' ? news : news.filter((n) => n.category === cat)
  const [first, ...rest] = list

  return (
    <div>
      <ScreenHeader back={false} />
      <h1 className="px-5 pb-3 pt-5 font-display text-[26px] text-brand-deep">Notícias</h1>
      <div className="no-scrollbar sticky top-14 z-10 flex gap-2 overflow-x-auto bg-paper/95 px-4 py-2 backdrop-blur-md">
        {cats.map((c) => (
          <Chip key={c} active={c === cat} onClick={() => setCat(c)}>
            {c}
          </Chip>
        ))}
      </div>

      {first && (
        <Link key={first.id + cat} to={`/noticias/${first.id}`} className="press mx-4 mt-3 block overflow-hidden rounded-2xl bg-surface ring-1 ring-line">
          <img src={first.image} alt="" className="aspect-[16/9] w-full object-cover" />
          <div className="p-4">
            <p className="text-[12.5px] font-bold text-brand">
              {first.category} · {formatDate(first.date, { day: 'numeric', month: 'long' })}
            </p>
            <h2 className="mt-1 text-[18px] font-bold leading-snug">{first.title}</h2>
            <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-ink-soft">{first.lead}</p>
          </div>
        </Link>
      )}

      <ul key={cat} className="stagger mx-4 mt-3 divide-y divide-line overflow-hidden rounded-2xl bg-surface ring-1 ring-line">
        {rest.map((n) => (
          <li key={n.id}>
            <Link to={`/noticias/${n.id}`} className="press flex gap-3 p-3 active:bg-brand-wash">
              <img src={n.image} alt="" className="size-20 shrink-0 rounded-xl object-cover" loading="lazy" />
              <div className="min-w-0 py-0.5">
                <p className="text-[12.5px] font-bold text-brand">
                  {n.category} · {formatDate(n.date)}
                </p>
                <p className="mt-0.5 line-clamp-3 text-[14.5px] font-bold leading-snug">{n.title}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
