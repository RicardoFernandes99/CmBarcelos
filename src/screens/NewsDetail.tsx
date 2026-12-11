import { Share2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { formatDate, news } from '../data'
import { ScreenHeader } from '../ui'

export default function NewsDetail() {
  const { id } = useParams()
  const n = news.find((x) => x.id === id) ?? news[0]
  const related = news.filter((x) => x.id !== n.id && x.category === n.category).slice(0, 2)

  return (
    <div>
      <ScreenHeader
        title="Notícia"
        action={
          <button onClick={() => toast.success('Ligação copiada')} aria-label="Partilhar" className="press grid size-11 place-items-center rounded-full text-brand">
            <Share2 className="size-5" />
          </button>
        }
      />
      <img src={n.image} alt="" className="aspect-[16/10] w-full object-cover" />
      <article className="px-5 pt-5">
        <p className="text-[13px] font-bold text-brand">
          {n.category} · {formatDate(n.date, { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
        <h1 className="mt-2 text-balance font-display text-[25px] leading-[1.2] text-ink">{n.title}</h1>
        <p className="mt-4 text-[17px] font-bold leading-relaxed text-ink-soft">{n.lead}</p>
        <div className="mt-4 space-y-4 text-[16px] leading-relaxed">
          {n.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
      {related.length > 0 && (
        <section className="mt-10 border-t border-line px-5 pt-6">
          <h2 className="text-[15px] font-bold text-ink-soft">Mais em {n.category}</h2>
          <ul className="mt-3 space-y-3">
            {related.map((r) => (
              <li key={r.id}>
                <Link to={`/noticias/${r.id}`} className="press flex gap-3">
                  <img src={r.image} alt="" className="size-16 shrink-0 rounded-xl object-cover" />
                  <span className="line-clamp-3 text-[14.5px] font-bold leading-snug">{r.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
