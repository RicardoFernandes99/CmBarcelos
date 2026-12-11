import { Camera, Crosshair, ImagePlus, Loader2, MapPin, X } from 'lucide-react'
import { useState } from 'react'
import { streetIssues } from '../data'
import { iconMap } from '../icons'
import { Button, Field, inputCls, ScreenHeader, useSession, type Submission } from '../ui'
import Success from './Success'

const steps = ['Problema', 'Local', 'Detalhes']

export default function MinhaRua() {
  const { add } = useSession()
  const [step, setStep] = useState(0)
  const [issue, setIssue] = useState<string | null>(null)
  const [address, setAddress] = useState('')
  const [locating, setLocating] = useState(false)
  const [photo, setPhoto] = useState(false)
  const [desc, setDesc] = useState('')
  const [err, setErr] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<Submission | null>(null)

  const locate = () => {
    setLocating(true)
    setTimeout(() => {
      setAddress('Rua Dr. Manuel Pais, 4750-284 Barcelos')
      setLocating(false)
      setErr('')
    }, 800)
  }

  const next = () => {
    if (step === 0 && !issue) return setErr('Escolha o tipo de problema.')
    if (step === 1 && address.trim().length < 5) return setErr('Indique a morada ou use a sua localização.')
    setErr('')
    if (step < 2) return setStep(step + 1)
    setSending(true)
    setTimeout(() => {
      setDone(add({ kind: 'A Minha Rua', title: streetIssues.find((i) => i.id === issue)!.label }))
      setSending(false)
    }, 900)
  }

  if (done)
    return (
      <div>
        <ScreenHeader title="A Minha Rua" />
        <Success item={done} message="Obrigado! A ocorrência foi registada e encaminhada para os serviços municipais." />
      </div>
    )

  return (
    <div className="flex min-h-full flex-col">
      <ScreenHeader title="A Minha Rua" />
      <div className="px-5 pt-4">
        <div className="flex gap-1.5" aria-label={`Passo ${step + 1} de 3`}>
          {steps.map((s, i) => (
            <div key={s} className="flex-1">
              <div className="h-1.5 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-brand transition-transform duration-300 ease-[var(--ease-out)]" style={{ transform: `translateX(${i <= step ? 0 : -100}%)` }} />
              </div>
              <p className={`mt-1.5 text-[12.5px] font-bold ${i === step ? 'text-brand' : 'text-ink-faint'}`}>{s}</p>
            </div>
          ))}
        </div>
      </div>

      <div key={step} className="screen-enter flex-1 px-4 pt-5">
        {step === 0 && (
          <>
            <h1 className="px-1 text-[20px] font-bold">Que problema quer reportar?</h1>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {streetIssues.map((i) => {
                const Icon = iconMap[i.icon]
                const active = issue === i.id
                return (
                  <button
                    key={i.id}
                    onClick={() => {
                      setIssue(i.id)
                      setErr('')
                    }}
                    aria-pressed={active}
                    className={`press flex min-h-24 flex-col items-start justify-between rounded-2xl p-3.5 text-left ring-1 transition-colors duration-150 ${
                      active ? 'bg-brand-tint ring-2 ring-brand' : 'bg-surface ring-line'
                    }`}
                  >
                    <Icon className={`size-6 ${active ? 'text-brand-deep' : 'text-brand'}`} strokeWidth={1.9} />
                    <span className="text-[14.5px] font-bold leading-tight">{i.label}</span>
                  </button>
                )
              })}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h1 className="px-1 text-[20px] font-bold">Onde é?</h1>
            <div className="relative mt-4 h-44 overflow-hidden rounded-2xl ring-1 ring-line">
              <iframe
                title="Mapa"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-8.6320%2C41.5260%2C-8.6120%2C41.5360&layer=mapnik"
                className="pointer-events-none h-full w-full border-0"
                loading="lazy"
              />
              <MapPin className={`absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-full fill-accent text-white transition-opacity ${address ? 'opacity-100' : 'opacity-0'}`} />
            </div>
            <button onClick={locate} className="press mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-tint text-[15px] font-bold text-brand-deep">
              {locating ? <Loader2 className="size-5 animate-spin" /> : <Crosshair className="size-5" />}
              {locating ? 'A obter localização…' : 'Usar a minha localização'}
            </button>
            <div className="mt-4">
              <Field label="Morada">
                <input value={address} onChange={(e) => setAddress(e.target.value)} className={inputCls(err)} placeholder="Rua, número, freguesia" />
              </Field>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="px-1 text-[20px] font-bold">Mais alguns detalhes</h1>
            <div className="mt-4">
              {photo ? (
                <div className="relative overflow-hidden rounded-2xl">
                  <img src="./img/minharua.jpg" alt="Fotografia anexada" className="aspect-[16/9] w-full object-cover" />
                  <button onClick={() => setPhoto(false)} aria-label="Remover fotografia" className="press absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-black/55 text-white">
                    <X className="size-5" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => setPhoto(true)} className="press flex h-24 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-surface text-[14px] font-bold text-ink-soft">
                    <Camera className="size-6 text-brand" /> Tirar fotografia
                  </button>
                  <button onClick={() => setPhoto(true)} className="press flex h-24 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-surface text-[14px] font-bold text-ink-soft">
                    <ImagePlus className="size-6 text-brand" /> Da galeria
                  </button>
                </div>
              )}
            </div>
            <div className="mt-4">
              <Field label="Descrição" hint="Opcional, mas ajuda os serviços a resolver mais depressa.">
                <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={4} className={`${inputCls()} resize-none`} placeholder="Ex.: buraco grande junto à passadeira" />
              </Field>
            </div>
            <div className="mt-4 rounded-2xl bg-surface p-4 text-[14px] ring-1 ring-line">
              <p className="font-bold">Resumo</p>
              <p className="mt-1 text-ink-soft">
                {streetIssues.find((i) => i.id === issue)?.label} · {address}
              </p>
            </div>
          </>
        )}

        {err && (
          <p role="alert" className="mt-3 px-1 text-[13.5px] font-bold text-[#b42318]">
            {err}
          </p>
        )}
      </div>

      <div className="sticky bottom-0 flex gap-2 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur-md">
        {step > 0 && (
          <Button variant="secondary" onClick={() => { setStep(step - 1); setErr('') }} className="w-28">
            Anterior
          </Button>
        )}
        <Button onClick={next} disabled={sending} className="flex-1">
          {sending ? <Loader2 className="size-5 animate-spin" /> : step < 2 ? 'Continuar' : 'Enviar ocorrência'}
        </Button>
      </div>
    </div>
  )
}
