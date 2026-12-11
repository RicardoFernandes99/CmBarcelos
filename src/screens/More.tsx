import { Building, Compass, FileText, Landmark, MessageSquareHeart, Phone, PiggyBank, Shield, Vote } from 'lucide-react'
import { Badge, Group, PageTitle, Row, ScreenHeader, useSession } from '../ui'

export default function More() {
  const { submissions } = useSession()
  return (
    <div>
      <ScreenHeader back={false} />
      <PageTitle title="Os meus pedidos e mais" subtitle="Acompanhe os seus pedidos e conheça o Município." />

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

      </div>
    </div>
  )
}
