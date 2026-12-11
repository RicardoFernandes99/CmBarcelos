import { Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { requestSubjects } from '../data'
import { Button, Field, inputCls, ScreenHeader, useSession, type Submission } from '../ui'
import Success from './Success'

type Errors = Partial<Record<'name' | 'email' | 'nif' | 'message' | 'date', string>>

export default function Atendimento() {
  const [params] = useSearchParams()
  const { add } = useSession()
  const [subject, setSubject] = useState(params.get('tipo') === 'agendar' ? 'agendar' : params.get('assunto') ?? 'geral')
  const [form, setForm] = useState({ name: '', email: '', nif: '', message: params.get('msg') ?? '', date: '', channel: 'presencial' })
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<Submission | null>(null)
  const isBooking = subject === 'agendar'

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k as keyof Errors]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const e: Errors = {}
    if (form.name.trim().length < 3) e.name = 'Indique o seu nome completo.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Indique um email válido, por exemplo nome@exemplo.pt.'
    if (form.nif && !/^\d{9}$/.test(form.nif)) e.nif = 'O NIF tem 9 algarismos.'
    if (isBooking && !form.date) e.date = 'Escolha um dia para o atendimento.'
    if (!isBooking && form.message.trim().length < 10) e.message = 'Descreva o pedido em pelo menos 10 caracteres.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setSending(true)
    setTimeout(() => {
      const label = requestSubjects.find((s) => s.id === subject)?.label ?? 'Pedido'
      setDone(add({ kind: isBooking ? 'Marcação' : 'Atendimento online', title: label }))
      setSending(false)
    }, 900)
  }

  if (done)
    return (
      <div>
        <ScreenHeader title="Atendimento online" />
        <Success
          item={done}
          message={
            isBooking
              ? `A sua marcação ${form.channel === 'presencial' ? 'presencial' : 'telefónica'} ficou pedida. Receberá a confirmação por email.`
              : 'Recebemos o seu pedido. A resposta chega por email, normalmente em 5 dias úteis.'
          }
        />
      </div>
    )

  const minDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10)

  return (
    <div>
      <ScreenHeader title="Atendimento online" />
      <p className="px-5 pt-4 text-[14.5px] leading-relaxed text-ink-soft">Faça o seu pedido à Câmara sem sair de casa. Os campos com * são obrigatórios.</p>
      <form onSubmit={submit} noValidate className="mt-5 space-y-5 px-4">
        <Field label="Assunto *">
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className={inputCls()}>
            {requestSubjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Nome *" error={errors.name}>
          <input value={form.name} onChange={set('name')} autoComplete="name" className={inputCls(errors.name)} placeholder="Nome completo" />
        </Field>
        <Field label="Email *" error={errors.email}>
          <input value={form.email} onChange={set('email')} type="email" inputMode="email" autoComplete="email" className={inputCls(errors.email)} placeholder="nome@exemplo.pt" />
        </Field>
        <Field label="NIF" error={errors.nif} hint="Opcional. Ajuda a identificar processos em curso.">
          <input value={form.nif} onChange={set('nif')} inputMode="numeric" maxLength={9} className={inputCls(errors.nif)} placeholder="123456789" />
        </Field>

        {isBooking ? (
          <>
            <Field label="Tipo de atendimento *">
              <div className="grid grid-cols-2 gap-2">
                {[
                  ['presencial', 'Presencial'],
                  ['telefonico', 'Telefónico'],
                ].map(([v, l]) => (
                  <button
                    type="button"
                    key={v}
                    onClick={() => setForm((f) => ({ ...f, channel: v }))}
                    aria-pressed={form.channel === v}
                    className={`press h-12 rounded-xl text-[15px] font-bold ring-1 ${form.channel === v ? 'bg-brand-tint text-brand-deep ring-2 ring-brand' : 'bg-surface ring-line text-ink-soft'}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Dia *" error={errors.date}>
              <input type="date" min={minDate} value={form.date} onChange={set('date')} className={inputCls(errors.date)} />
            </Field>
          </>
        ) : (
          <Field label="Descrição do pedido *" error={errors.message}>
            <textarea value={form.message} onChange={set('message')} rows={5} className={`${inputCls(errors.message)} resize-none`} placeholder="Explique o que precisa…" />
          </Field>
        )}

        <Button type="submit" disabled={sending} className="w-full">
          {sending ? (
            <>
              <Loader2 className="size-5 animate-spin" /> A enviar…
            </>
          ) : isBooking ? (
            'Pedir marcação'
          ) : (
            'Enviar pedido'
          )}
        </Button>
        <p className="text-center text-[12.5px] text-ink-faint">Protótipo: nenhum dado é enviado ou guardado.</p>
      </form>
    </div>
  )
}
