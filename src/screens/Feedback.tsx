import { ExternalLink, Loader2, Star } from 'lucide-react'
import { useState } from 'react'
import { Button, Field, inputCls, ScreenHeader, Segmented, useSession, type Submission } from '../ui'
import Success from './Success'

const areas = ['Atendimento', 'Limpeza urbana', 'Trânsito', 'Cultura e eventos', 'Espaços verdes', 'Outra']

export default function Feedback() {
  const { add } = useSession()
  const [tab, setTab] = useState<'sugestao' | 'reclamacao'>('sugestao')
  const [area, setArea] = useState(areas[0])
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')
  const [err, setErr] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<Submission | null>(null)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (text.trim().length < 10) return setErr('Escreva pelo menos 10 caracteres.')
    setSending(true)
    setTimeout(() => {
      setDone(add({ kind: 'Sugestão', title: area }))
      setSending(false)
    }, 800)
  }

  if (done)
    return (
      <div>
        <ScreenHeader title="Opinião" />
        <Success item={done} message="Obrigado pela sua sugestão. Todas as sugestões são lidas pelos serviços municipais." />
      </div>
    )

  return (
    <div>
      <ScreenHeader title="Reclamações e sugestões" />
      <div className="mt-4">
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            { value: 'sugestao', label: 'Sugestão' },
            { value: 'reclamacao', label: 'Reclamação' },
          ]}
        />
      </div>

      {tab === 'sugestao' ? (
        <form key="s" onSubmit={submit} noValidate className="screen-enter mt-5 space-y-5 px-4">
          <Field label="Como avalia os serviços municipais?">
            <div className="flex gap-1" role="radiogroup" aria-label="Avaliação">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`${n} de 5`}
                  onClick={() => setRating(n)}
                  className="press grid size-12 place-items-center"
                >
                  <Star className={`size-8 transition-colors duration-150 ${n <= rating ? 'fill-accent text-accent' : 'text-line'}`} strokeWidth={1.6} />
                </button>
              ))}
            </div>
          </Field>
          <Field label="Área">
            <div className="flex flex-wrap gap-2">
              {areas.map((a) => (
                <button
                  type="button"
                  key={a}
                  onClick={() => setArea(a)}
                  aria-pressed={a === area}
                  className={`press h-9 rounded-full border px-3.5 text-[14px] font-bold transition-colors duration-150 ${
                    a === area ? 'border-brand bg-brand text-white' : 'border-line bg-surface text-ink-soft'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </Field>
          <Field label="A sua sugestão *" error={err}>
            <textarea
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                setErr('')
              }}
              rows={5}
              className={`${inputCls(err)} resize-none`}
              placeholder="O que podemos melhorar?"
            />
          </Field>
          <Button type="submit" className="w-full" disabled={sending}>
            {sending ? <Loader2 className="size-5 animate-spin" /> : 'Enviar sugestão'}
          </Button>
        </form>
      ) : (
        <div key="r" className="screen-enter mt-5 px-4">
          <div className="rounded-2xl bg-surface p-5 ring-1 ring-line">
            <h2 className="text-[17px] font-bold">Livro de Reclamações Eletrónico</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
              As reclamações formais são feitas no Livro de Reclamações oficial. A Câmara responde no prazo de 15 dias úteis.
            </p>
            <a
              href="https://www.livroreclamacoes.pt/"
              target="_blank"
              rel="noreferrer"
              className="press mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-brand text-[15px] font-bold text-white"
            >
              Abrir Livro de Reclamações <ExternalLink className="size-4" />
            </a>
          </div>
          <p className="mt-4 px-1 text-[13.5px] leading-relaxed text-ink-soft">
            Também pode apresentar reclamação presencialmente no Balcão Único, nos Paços do Concelho.
          </p>
        </div>
      )}
    </div>
  )
}
