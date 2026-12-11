import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Submission } from '../ui'

export default function Success({ item, message }: { item: Submission; message: string }) {
  return (
    <div className="screen-enter flex flex-col items-center px-8 pt-16 text-center">
      <div className="success-pop grid size-20 place-items-center rounded-full bg-brand text-white">
        <Check className="size-10" strokeWidth={2.6} />
      </div>
      <h1 className="mt-6 font-display text-[26px] text-brand-deep">Pedido enviado</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{message}</p>
      <div className="mt-6 w-full rounded-2xl bg-surface p-4 ring-1 ring-line">
        <p className="text-[12.5px] font-bold text-ink-soft">Número de referência</p>
        <p className="tabular mt-1 font-display text-[22px] tracking-wide">{item.ref}</p>
      </div>
      <div className="mt-6 flex w-full flex-col gap-2">
        <Link to="/mais" className="press flex h-12 items-center justify-center rounded-xl bg-brand text-[15px] font-bold text-white">
          Ver os meus pedidos
        </Link>
        <Link to="/" className="press flex h-12 items-center justify-center rounded-xl bg-brand-tint text-[15px] font-bold text-brand-deep">
          Voltar ao início
        </Link>
      </div>
    </div>
  )
}
