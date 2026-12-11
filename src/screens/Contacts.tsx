import { Clock, Copy, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { toast } from 'sonner'
import { contacts } from '../data'
import { Group, Row, ScreenHeader } from '../ui'

const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`

export default function Contacts() {
  const copy = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {})
    toast.success('Copiado', { description: text })
  }
  return (
    <div>
      <ScreenHeader title="Contactos" />
      <div className="px-5 pb-5 pt-4">
        <h1 className="font-display text-[24px] leading-tight text-brand-deep">Câmara Municipal de Barcelos</h1>
        <p className="mt-1 flex items-center gap-1.5 text-[14px] text-ink-soft">
          <Clock className="size-4" /> {contacts.hours}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 px-4">
        <a href={tel(contacts.phone)} className="press flex flex-col items-center gap-1.5 rounded-2xl bg-brand py-3.5 text-[13.5px] font-bold text-white">
          <Phone className="size-5" /> Ligar
        </a>
        <a href={`mailto:${contacts.email}`} className="press flex flex-col items-center gap-1.5 rounded-2xl bg-surface py-3.5 text-[13.5px] font-bold text-brand-deep ring-1 ring-line">
          <Mail className="size-5 text-brand" /> Email
        </a>
        <a
          href="https://maps.google.com/?q=Câmara+Municipal+de+Barcelos"
          target="_blank"
          rel="noreferrer"
          className="press flex flex-col items-center gap-1.5 rounded-2xl bg-surface py-3.5 text-[13.5px] font-bold text-brand-deep ring-1 ring-line"
        >
          <Navigation className="size-5 text-brand" /> Direções
        </a>
      </div>

      <div className="relative mx-4 mt-4 h-40 overflow-hidden rounded-2xl ring-1 ring-line">
        <iframe
          title="Mapa da Câmara Municipal de Barcelos"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-8.6280%2C41.5250%2C-8.6150%2C41.5320&layer=mapnik&marker=41.52886%2C-8.62192"
          className="pointer-events-none h-full w-full border-0 grayscale-[30%]"
          loading="lazy"
        />
      </div>

      <div className="mt-5 space-y-6">
        <Group>
          <Row icon={MapPin} title="Morada" subtitle={contacts.address} onClick={() => copy(contacts.address)} trailing={<Copy className="size-4 text-ink-faint" />} />
          <Row icon={Phone} title="Telefone geral" subtitle={contacts.phone} onClick={() => copy(contacts.phone)} trailing={<Copy className="size-4 text-ink-faint" />} />
          <Row icon={Mail} title="Email" subtitle={contacts.email} onClick={() => copy(contacts.email)} trailing={<Copy className="size-4 text-ink-faint" />} />
        </Group>

        <Group title="Serviços municipais">
          {contacts.departments.map((d) => (
            <a key={d.name} href={tel(d.phone)} className="press flex min-h-14 items-center justify-between px-4 py-3 active:bg-brand-wash">
              <span className="text-[15px] font-bold">{d.name}</span>
              <span className="tabular flex items-center gap-2 text-[14px] text-brand">
                {d.phone} <Phone className="size-4" />
              </span>
            </a>
          ))}
        </Group>
      </div>
    </div>
  )
}
