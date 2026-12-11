import { Check, ChevronDown, Leaf, School } from 'lucide-react'
import { useState } from 'react'
import { Drawer } from 'vaul'
import { menuWeeks, schools } from '../data'
import { ScreenHeader, Segmented } from '../ui'

export default function Menus() {
  const [school, setSchool] = useState(schools[0])
  const [week, setWeek] = useState('0')
  const [open, setOpen] = useState(false)
  const todayIdx = Math.min(Math.max(new Date().getDay() - 1, 0), 4)
  const [day, setDay] = useState(todayIdx)
  const meals = menuWeeks[Number(week)].meals
  const meal = meals[day]

  return (
    <div>
      <ScreenHeader title="Ementas escolares" />

      <Drawer.Root open={open} onOpenChange={setOpen} container={typeof document !== 'undefined' ? document.getElementById('phone') : undefined}>
        <Drawer.Trigger className="press mx-4 mt-4 flex w-[calc(100%-2rem)] items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-left ring-1 ring-line">
          <School className="size-5 text-brand" />
          <span className="flex-1">
            <span className="block text-[12.5px] font-bold text-ink-soft">Escola</span>
            <span className="block text-[15px] font-bold">{school}</span>
          </span>
          <ChevronDown className="size-5 text-ink-faint" />
        </Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Overlay className="absolute inset-0 z-40 bg-brand-deep/40" />
          <Drawer.Content className="absolute inset-x-0 bottom-0 z-50 rounded-t-[24px] bg-surface pb-8 outline-none">
            <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-line" />
            <Drawer.Title className="px-5 pb-2 pt-4 text-[17px] font-bold">Escolher escola</Drawer.Title>
            <Drawer.Description className="sr-only">Lista de escolas do concelho</Drawer.Description>
            <ul>
              {schools.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => {
                      setSchool(s)
                      setOpen(false)
                    }}
                    className="flex min-h-13 w-full items-center justify-between px-5 py-3 text-left text-[15px] active:bg-brand-wash"
                  >
                    <span className={s === school ? 'font-bold text-brand' : ''}>{s}</span>
                    {s === school && <Check className="size-5 text-brand" />}
                  </button>
                </li>
              ))}
            </ul>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      <div className="mt-4">
        <Segmented
          value={week}
          onChange={setWeek}
          options={menuWeeks.map((w, i) => ({ value: String(i), label: i === 0 ? `Esta semana · ${w.label}` : w.label }))}
        />
      </div>

      <div className="mt-4 grid grid-cols-5 gap-1.5 px-4" role="tablist" aria-label="Dia da semana">
        {meals.map((m, i) => (
          <button
            key={m.day}
            role="tab"
            aria-selected={i === day}
            onClick={() => setDay(i)}
            className={`press h-12 rounded-xl text-[14px] font-bold transition-colors duration-150 ${
              i === day ? 'bg-brand-deep text-white' : 'bg-surface text-ink-soft ring-1 ring-line'
            }`}
          >
            {m.day.slice(0, 3)}
          </button>
        ))}
      </div>

      <div key={`${week}-${day}`} className="screen-enter mx-4 mt-4 overflow-hidden rounded-2xl bg-surface ring-1 ring-line">
        <div className="border-b border-line bg-brand-wash px-4 py-3">
          <p className="text-[13px] font-bold text-brand">{meal.day}-feira · Almoço</p>
        </div>
        <dl className="divide-y divide-line">
          {[
            ['Sopa', meal.soup],
            ['Prato', meal.main],
            ['Acompanhamento', meal.veg],
            ['Sobremesa', meal.dessert],
          ].map(([k, v]) => (
            <div key={k} className="px-4 py-3.5">
              <dt className="text-[12.5px] font-bold text-ink-soft">{k}</dt>
              <dd className="mt-0.5 text-[16px] font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mx-5 mt-3 flex items-start gap-2 text-[13px] leading-snug text-ink-soft">
        <Leaf className="mt-0.5 size-4 shrink-0 text-[#3f7d3a]" />
        Opção vegetariana disponível mediante pedido à escola. Informação sobre alergénios na secretaria.
      </p>
    </div>
  )
}
