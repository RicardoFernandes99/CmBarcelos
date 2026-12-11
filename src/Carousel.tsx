import { Children, useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Carrossel horizontal: swipe nativo no toque, arrastar com o rato no desktop.
 * Um "flick" rápido avança para o cartão seguinte mesmo com pouca distância.
 */
export default function Carousel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, startX: 0, startScroll: 0, lastX: 0, lastT: 0, v: 0, moved: false, startIndex: 0 })
  const [index, setIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const count = Children.count(children)

  const cards = () => Array.from(ref.current?.children ?? []) as HTMLElement[]
  const offsetOf = (el: HTMLElement) => el.offsetLeft - (ref.current!.firstElementChild as HTMLElement).offsetLeft

  // Índice ativo a partir do scroll (serve para toque e rato)
  useEffect(() => {
    const el = ref.current!
    const onScroll = () => {
      const cs = cards()
      let best = 0
      cs.forEach((c, i) => {
        if (Math.abs(offsetOf(c) - el.scrollLeft) < Math.abs(offsetOf(cs[best]) - el.scrollLeft)) best = i
      })
      setIndex(best)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (i: number) => {
    const cs = cards()
    const target = cs[Math.max(0, Math.min(cs.length - 1, i))]
    if (target) ref.current!.scrollTo({ left: offsetOf(target), behavior: 'smooth' })
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const d = drag.current
    Object.assign(d, { active: true, startX: e.clientX, startScroll: ref.current!.scrollLeft, lastX: e.clientX, lastT: e.timeStamp, v: 0, moved: false, startIndex: index })
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d.active) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true
      setDragging(true)
      ref.current!.setPointerCapture(e.pointerId)
    }
    if (!d.moved) return
    const dt = Math.max(1, e.timeStamp - d.lastT)
    d.v = (e.clientX - d.lastX) / dt
    d.lastX = e.clientX
    d.lastT = e.timeStamp
    ref.current!.scrollLeft = d.startScroll - dx
  }

  const onPointerUp = () => {
    const d = drag.current
    if (!d.active) return
    d.active = false
    if (!d.moved) return
    setDragging(false)
    const dx = d.lastX - d.startX
    // flick: velocidade > ~0.11 px/ms avança um cartão
    if (Math.abs(d.v) > 0.11 || Math.abs(dx) > 60) goTo(d.startIndex + (dx < 0 ? 1 : -1))
    else goTo(d.startIndex)
  }

  return (
    <div>
      <div
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault()
            e.stopPropagation()
            drag.current.moved = false
          }
        }}
        className={`no-scrollbar mt-3 flex gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 select-none ${
          dragging ? 'cursor-grabbing snap-none' : 'cursor-grab snap-x snap-mandatory'
        }`}
      >
        {children}
      </div>
      <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            tabIndex={-1}
            onClick={() => goTo(i)}
            style={{ width: i === index ? 20 : 6, height: 6 }}
            className={`shrink-0 rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-out)] ${
              i === index ? 'bg-brand' : 'bg-[#cfd8db]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
