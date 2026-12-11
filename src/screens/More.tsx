import { Building, Compass, FileText, Info, Landmark, MessageSquareHeart, Phone, PiggyBank, Shield, Vote } from 'lucide-react'
import { Badge, Group, Row, useSession } from '../ui'

export default function More() {
  const { submissions } = useSession()
  return (
    <div>
      <div className="flex items-center gap-4 px-5 pb-5 pt-5">
        <img src="./img/logo.jpg" alt="Município de Barcelos" className="size-16 rounded-2xl mix-blend-multiply" />
        <div>
          <h1 className="font-display text-[26px] leading-tight text-brand-deep">Mais</h1>
          <p className="text-[14px] text-ink-soft">Município de Barcelos</p>
        </div>
      </div>

      <div className="space-y-6">
        <Group title="Os meus pedidos">
          {submissions.length === 0 ? (
            <div className="px-4 py-5 text-center">
              <p className="text-[15px] font-bold">Ainda não fez nenhum pedido</p>
              <p className="mt-1 text-[13.5px] text-ink-soft">Os pedidos que fizer nesta sessão aparecem aqui.</p>
            </div>
          ) : (
            submissions.map((s) => (
              <div key={s.id} className="flex items-center gap-3 px-4 py-3">
                <FileText className="size-5 shrink-0 text-brand" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-bold">{s.title}</p>
                  <p className="tabular text-[13px] text-ink-soft">
                    {s.kind} · {s.ref}
                  </p>
                </div>
                <Badge>Em análise</Badge>
              </div>
            ))
          )}
        </Group>

        <Group title="Município">
          <Row icon={Landmark} title="Câmara Municipal" subtitle="Executivo, reuniões e deliberações" href="https://www.cm-barcelos.pt/municipio/" />
          <Row icon={Building} title="Juntas de Freguesia" subtitle="61 freguesias do concelho" href="https://www.cm-barcelos.pt/municipio/juntas-de-freguesia/" />
          <Row icon={Vote} title="Assembleia Municipal" href="https://www.am-barcelos.pt/" />
          <Row icon={PiggyBank} title="Orçamento Participativo" subtitle="Proponha e vote em projetos" href="https://orcamentoparticipativo.cm-barcelos.pt/" />
        </Group>

        <Group title="Visitar Barcelos">
          <Row icon={Compass} title="Turismo" subtitle="O que fazer, onde ficar e onde comer" href="https://www.cm-barcelos.pt/visitar/" />
        </Group>

        <Group title="Ajuda">
          <Row icon={Phone} title="Contactos" to="/contactos" />
          <Row icon={MessageSquareHeart} title="Reclamações e sugestões" to="/opiniao" />
          <Row icon={Shield} title="Política de privacidade" href="https://www.cm-barcelos.pt/politica-de-privacidade/" />
        </Group>

        <div className="mx-4 flex gap-3 rounded-2xl bg-brand-wash p-4 text-[13.5px] leading-relaxed text-ink-soft">
          <Info className="mt-0.5 size-5 shrink-0 text-brand" />
          <p>
            <b className="text-ink">Protótipo académico.</b> Trabalho da UC de Interação e Experiência do Utilizador (IPVC, 2026/27). Não é uma app oficial do
            Município de Barcelos. Logótipo e imagens pertencem ao Município.
          </p>
        </div>
      </div>
    </div>
  )
}
