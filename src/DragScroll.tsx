import { useRef, type HTMLAttributes } from 'react'

/** Fila horizontal que desliza com o dedo (nativo) e com o rato (arrastar). */
export default function DragScroll({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null)
  const d = useRef({ active: false, x: 0, scroll: 0, moved: false })

  return (
    <div
      {...rest}
      ref={ref}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return
        d.current = { active: true, x: e.clientX, scroll: ref.current!.scrollLeft, moved: false }
      }}
      onPointerMove={(e) => {
        const s = d.current
        if (!s.active) return
        const dx = e.clientX - s.x
        if (!s.moved && Math.abs(dx) > 5) {
          s.moved = true
          ref.current!.setPointerCapture(e.pointerId)
        }
        if (s.moved) ref.current!.scrollLeft = s.scroll - dx
      }}
      onPointerUp={() => (d.current.active = false)}
      onPointerCancel={() => (d.current.active = false)}
      onClickCapture={(e) => {
        if (d.current.moved) {
          e.preventDefault()
          e.stopPropagation()
          d.current.moved = false
        }
      }}
      className={`no-scrollbar flex cursor-grab select-none overflow-x-auto active:cursor-grabbing ${className}`}
    >
      {children}
    </div>
  )
}
