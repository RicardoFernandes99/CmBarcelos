// Dados de demonstração. Títulos e imagens das notícias vêm de cm-barcelos.pt (dez. 2026);
// textos, horários e preços são ilustrativos para o protótipo.

const img = (f: string) => `./img/${f}`

export type News = {
  id: string
  title: string
  category: string
  date: string
  image: string
  lead: string
  body: string[]
}

export const news: News[] = [
  {
    id: '50-anos-poder-local',
    title: 'Barcelos assinala 50 anos do Poder Local Democrático',
    category: 'Município',
    date: '2026-12-10',
    image: img('n-50anos.jpg'),
    lead: 'Sessão solene nos Paços do Concelho recorda as primeiras eleições autárquicas de 1976.',
    body: [
      'O Município de Barcelos assinalou os 50 anos das primeiras eleições autárquicas democráticas com uma sessão solene nos Paços do Concelho, aberta à população.',
      'A cerimónia homenageou antigos autarcas e eleitos das juntas de freguesia, e inaugurou uma exposição documental que pode ser visitada até ao final de janeiro.',
      'A exposição reúne cartazes, atas e fotografias do arquivo municipal sobre meio século de gestão local.',
    ],
  },
  {
    id: 'casa-da-azenha',
    title: 'Casa da Azenha acolhe exposição “Para além do olhar – Arte, identidade e diversidade”',
    category: 'Cultura',
    date: '2026-12-09',
    image: img('n-azenha.jpg'),
    lead: 'Mostra reúne trabalhos de artistas com deficiência visual e pode ser visitada até fevereiro.',
    body: [
      'A Casa da Azenha recebe a exposição “Para além do olhar”, que junta peças táteis, instalações sonoras e pintura.',
      'A entrada é livre. As visitas guiadas para escolas podem ser marcadas através do serviço educativo.',
    ],
  },
  {
    id: 'palco-de-terra',
    title: 'Câmara de Barcelos acolheu entrega dos Prémios de Teatro PALCO DE TERRA',
    category: 'Cultura',
    date: '2026-12-08',
    image: img('n-palco.jpg'),
    lead: 'Grupos de teatro amador do concelho distinguidos numa cerimónia no Theatro Gil Vicente.',
    body: [
      'A cerimónia de entrega dos Prémios PALCO DE TERRA distinguiu os melhores espetáculos de teatro amador do ano.',
      'O Teatro de Balugas recebeu o prémio de melhor espetáculo.',
    ],
  },
  {
    id: 'gala-voluntariado',
    title: 'II Gala do Voluntariado reconheceu pessoas voluntárias e instituições',
    category: 'Ação Social',
    date: '2026-12-06',
    image: img('n-gala.jpg'),
    lead: 'Mais de 40 voluntários e 15 instituições foram homenageados.',
    body: [
      'A segunda edição da Gala do Voluntariado de Barcelos reconheceu o trabalho de quem dedica tempo à comunidade.',
      'O Banco Local de Voluntariado tem inscrições abertas durante todo o ano.',
    ],
  },
  {
    id: 'saude-mental',
    title: 'Barcelos passa testemunho de Capital Mundial da Saúde Mental à província de Buenos Aires',
    category: 'Saúde',
    date: '2026-12-04',
    image: img('n-saude.jpg'),
    lead: 'Cerimónia de passagem decorreu na Argentina com a presença do presidente da Câmara.',
    body: [
      'Barcelos encerrou o ano como Capital Mundial da Saúde Mental e passou o título à província de Buenos Aires.',
      'Os projetos comunitários lançados durante o ano vão continuar em 2027.',
    ],
  },
  {
    id: 'natal-ecologico',
    title: 'Natal Ecológico 2026 desafia escolas a dar nova vida ao Galo de Barcelos',
    category: 'Educação',
    date: '2026-12-02',
    image: img('n-natal.jpg'),
    lead: 'Escolas do concelho criam galos com materiais reutilizados para a decoração de Natal.',
    body: [
      'O concurso Natal Ecológico convida a comunidade educativa a criar versões do Galo de Barcelos com materiais reciclados.',
      'Os trabalhos ficam expostos no Largo da Porta Nova durante a época natalícia.',
    ],
  },
  {
    id: 'museu-olaria',
    title: 'Património Cultural Imaterial em destaque no Museu de Olaria',
    category: 'Cultura',
    date: '2026-11-30',
    image: img('n-olaria.jpg'),
    lead: 'Ciclo de conversas sobre a tradição oleira barcelense.',
    body: ['O Museu de Olaria organiza um ciclo de conversas sobre a produção de figurado e a sua candidatura a património imaterial.'],
  },
  {
    id: 'ponte',
    title: 'Inaugurada a nova ponte pedonal sobre o rio Cávado',
    category: 'Obras',
    date: '2026-11-27',
    image: img('n-ponte.jpg'),
    lead: 'Nova travessia liga as duas margens e integra a rede de ciclovias.',
    body: ['A nova ponte pedonal e ciclável sobre o Cávado foi inaugurada e está aberta ao público.'],
  },
]

export type Event = {
  id: string
  title: string
  place: string
  date: string
  time: string
  category: string
  price: string
  image?: string
  description: string
}

export const events: Event[] = [
  {
    id: 'mercado-natal',
    title: 'Mercado de Natal',
    place: 'Largo da Porta Nova',
    date: '2026-12-12',
    time: '10:00 – 20:00',
    category: 'Feiras',
    price: 'Entrada livre',
    image: img('agenda-dez.jpg'),
    description: 'Artesanato local, figurado de Barcelos, doces tradicionais e animação para crianças.',
  },
  {
    id: 'concerto-natal',
    title: 'Concerto de Natal — Banda Musical de Barcelos',
    place: 'Theatro Gil Vicente',
    date: '2026-12-14',
    time: '17:00',
    category: 'Música',
    price: '5 €',
    description: 'O tradicional concerto de Natal, com repertório clássico e popular.',
  },
  {
    id: 'feira-semanal',
    title: 'Feira de Barcelos',
    place: 'Campo da República',
    date: '2026-12-17',
    time: '07:00 – 14:00',
    category: 'Feiras',
    price: 'Entrada livre',
    description: 'A feira semanal de quinta-feira, uma das mais antigas e maiores do país.',
  },
  {
    id: 'exposicao-azenha',
    title: 'Exposição “Para além do olhar”',
    place: 'Casa da Azenha',
    date: '2026-12-19',
    time: '10:00 – 18:00',
    category: 'Exposições',
    price: 'Entrada livre',
    image: img('n-azenha.jpg'),
    description: 'Arte, identidade e diversidade: peças táteis e instalações sonoras.',
  },
  {
    id: 'passagem-ano',
    title: 'Passagem de Ano na cidade',
    place: 'Avenida da Liberdade',
    date: '2026-12-31',
    time: '22:30',
    category: 'Festas',
    price: 'Entrada livre',
    description: 'Concerto, fogo de artifício à meia-noite e DJ até às 2h.',
  },
]

export type Service = {
  id: string
  name: string
  desc: string
  route?: string
  external?: string
  keywords: string
}

export type ServiceGroup = { id: string; name: string; icon: string; items: Service[] }

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'atendimento',
    name: 'Atendimento',
    icon: 'MessagesSquare',
    items: [
      { id: 'online', name: 'Atendimento online', desc: 'Fazer um pedido sem sair de casa', route: '/atendimento', keywords: 'pedido requerimento balcão' },
      { id: 'agendar', name: 'Marcar atendimento', desc: 'Presencial ou telefónico', route: '/atendimento?tipo=agendar', keywords: 'marcar agendar' },
      { id: 'contactos', name: 'Contactos municipais', desc: 'Telefones, email e horários', route: '/contactos', keywords: 'telefone email morada' },
      { id: 'reclamacoes', name: 'Reclamações e sugestões', desc: 'Livro de reclamações e caixa de sugestões', route: '/opiniao', keywords: 'queixa sugestão' },
    ],
  },
  {
    id: 'cidade',
    name: 'Cidade e ambiente',
    icon: 'Trees',
    items: [
      { id: 'minharua', name: 'A Minha Rua', desc: 'Reportar um problema na via pública', route: '/minha-rua', keywords: 'buraco lixo iluminação ocorrência' },
      { id: 'residuos', name: 'Recolha de resíduos', desc: 'Horários e monstros domésticos', route: '/atendimento?assunto=residuos', keywords: 'lixo monstros reciclagem' },
      { id: 'canil', name: 'Canil e gatil', desc: 'Adoção de animais', route: '/atendimento?assunto=animais', keywords: 'cão gato adotar' },
    ],
  },
  {
    id: 'mobilidade',
    name: 'Mobilidade',
    icon: 'Bus',
    items: [
      { id: 'tuba', name: 'Autocarros TUBA', desc: 'Linhas, paragens e horários', route: '/tuba', keywords: 'autocarro transporte urbano' },
      { id: 'estacionamento', name: 'Estacionamento', desc: 'Zonas tarifadas e preços', external: 'https://estacionamento.barcelos.pt/', keywords: 'parque estacionar' },
    ],
  },
  {
    id: 'educacao',
    name: 'Educação',
    icon: 'GraduationCap',
    items: [
      { id: 'ementas', name: 'Ementas escolares', desc: 'Refeições da semana por escola', route: '/ementas', keywords: 'almoço refeição cantina escola' },
      { id: 'transportes-escolares', name: 'Transportes escolares', desc: 'Pedido de passe escolar', route: '/atendimento?assunto=passe', keywords: 'passe escola' },
    ],
  },
  {
    id: 'desporto',
    name: 'Desporto e lazer',
    icon: 'Waves',
    items: [
      { id: 'piscinas', name: 'Piscinas municipais', desc: 'Horários, preços e aulas', route: '/piscinas', keywords: 'piscina natação nadar' },
      { id: 'agenda', name: 'Agenda cultural', desc: 'Eventos, feiras e espetáculos', route: '/agenda', keywords: 'eventos teatro concerto' },
    ],
  },
  {
    id: 'urbanismo',
    name: 'Urbanismo',
    icon: 'Building2',
    items: [
      { id: 'eurbanismo', name: 'e-Urbanismo', desc: 'Processos de obras e licenças', external: 'https://e-urbanismo.cm-barcelos.pt/', keywords: 'licença obras construção' },
      { id: 'pdm', name: 'Plano Diretor Municipal', desc: 'Consultar o PDM', external: 'https://pdm.barcelos.pt/', keywords: 'pdm mapa' },
    ],
  },
]

export const allServices = serviceGroups.flatMap((g) => g.items.map((s) => ({ ...s, group: g.name })))

export const contacts = {
  address: 'Largo do Município, 4750-323 Barcelos',
  phone: '253 809 600',
  email: 'geral@cm-barcelos.pt',
  hours: 'Segunda a sexta, 9h00 – 17h00',
  departments: [
    { name: 'Biblioteca Municipal', phone: '253 809 641' },
    { name: 'Urbanismo', phone: '253 809 665' },
    { name: 'Educação', phone: '253 809 626' },
    { name: 'Obras e Projetos', phone: '253 809 621' },
    { name: 'Theatro Gil Vicente', phone: '253 809 694' },
    { name: 'Assembleia Municipal', phone: '253 825 251' },
  ],
}

export const schools = [
  'EB Gonçalo Pereira',
  'EB Abel Varzim',
  'EB Manhente',
  'EB Arcozelo',
  'EB Alvito S. Pedro',
]

export type Meal = { day: string; soup: string; main: string; veg: string; dessert: string }

export const menuWeeks: { label: string; meals: Meal[] }[] = [
  {
    label: '14 – 18 dez',
    meals: [
      { day: 'Segunda', soup: 'Creme de abóbora', main: 'Frango estufado com arroz', veg: 'Salada de alface e cenoura', dessert: 'Fruta da época' },
      { day: 'Terça', soup: 'Sopa de feijão-verde', main: 'Pescada no forno com batata', veg: 'Brócolos cozidos', dessert: 'Fruta da época' },
      { day: 'Quarta', soup: 'Caldo verde', main: 'Massa à bolonhesa', veg: 'Salada mista', dessert: 'Iogurte natural' },
      { day: 'Quinta', soup: 'Sopa de legumes', main: 'Bacalhau com grão', veg: 'Couve cozida', dessert: 'Fruta da época' },
      { day: 'Sexta', soup: 'Creme de cenoura', main: 'Almoço de Natal: peru assado', veg: 'Esparregado', dessert: 'Aletria' },
    ],
  },
  {
    label: '4 – 8 jan',
    meals: [
      { day: 'Segunda', soup: 'Sopa de grão', main: 'Arroz de pato', veg: 'Salada de couve roxa', dessert: 'Fruta da época' },
      { day: 'Terça', soup: 'Creme de ervilhas', main: 'Filetes de pescada com arroz de tomate', veg: 'Salada de alface', dessert: 'Fruta da época' },
      { day: 'Quarta', soup: 'Sopa juliana', main: 'Feijoada de aves', veg: 'Cenoura ralada', dessert: 'Gelatina' },
      { day: 'Quinta', soup: 'Caldo verde', main: 'Salmão grelhado com batata', veg: 'Feijão-verde', dessert: 'Fruta da época' },
      { day: 'Sexta', soup: 'Sopa de legumes', main: 'Lasanha de carne', veg: 'Salada mista', dessert: 'Fruta da época' },
    ],
  },
]

export type BusLine = {
  id: string
  name: string
  color: string
  from: string
  to: string
  stops: string[]
  times: string[]
}

export const busLines: BusLine[] = [
  {
    id: '1',
    name: 'Linha 1',
    color: '#00677f',
    from: 'Central de Camionagem',
    to: 'Hospital',
    stops: ['Central de Camionagem', 'Campo da República', 'Câmara Municipal', 'Av. da Liberdade', 'Escola Secundária', 'Hospital'],
    times: ['07:30', '08:15', '09:00', '10:00', '11:00', '12:30', '14:00', '15:30', '17:00', '18:15', '19:30'],
  },
  {
    id: '2',
    name: 'Linha 2',
    color: '#c44d00',
    from: 'Estação CP',
    to: 'Arcozelo',
    stops: ['Estação CP', 'Largo da Porta Nova', 'Ponte Medieval', 'Barcelinhos', 'Arcozelo'],
    times: ['07:45', '08:30', '09:30', '11:00', '13:00', '15:00', '16:30', '18:00', '19:15'],
  },
  {
    id: '3',
    name: 'Linha 3',
    color: '#3f7d3a',
    from: 'Central de Camionagem',
    to: 'Parque da Cidade',
    stops: ['Central de Camionagem', 'Mercado Municipal', 'Piscinas Municipais', 'Estádio', 'Parque da Cidade'],
    times: ['08:00', '09:15', '10:30', '12:00', '14:30', '16:00', '17:30', '19:00'],
  },
]

export const pools = [
  {
    id: 'cobertas',
    name: 'Piscinas Municipais',
    place: 'Rua Dr. Abel Varzim',
    open: true,
    hours: [
      { days: 'Segunda a sexta', time: '7h00 – 21h30' },
      { days: 'Sábado', time: '9h00 – 19h00' },
      { days: 'Domingo', time: '9h00 – 13h00' },
    ],
    prices: [
      { label: 'Entrada livre (adulto)', price: '3,20 €' },
      { label: 'Entrada livre (até 17 anos / sénior)', price: '1,80 €' },
      { label: 'Aulas de natação, mensal', price: '24,00 €' },
      { label: 'Hidroginástica, mensal', price: '22,00 €' },
    ],
  },
  {
    id: 'exteriores',
    name: 'Piscinas Exteriores',
    place: 'Parque da Cidade',
    open: false,
    hours: [{ days: 'Época balnear', time: '15 jun – 15 set, 10h00 – 19h00' }],
    prices: [
      { label: 'Entrada (adulto)', price: '2,50 €' },
      { label: 'Entrada (até 17 anos / sénior)', price: '1,50 €' },
    ],
  },
]

export const streetIssues = [
  { id: 'buraco', label: 'Buraco na via', icon: 'Construction' },
  { id: 'iluminacao', label: 'Iluminação pública', icon: 'Lightbulb' },
  { id: 'lixo', label: 'Lixo / contentores', icon: 'Trash2' },
  { id: 'arvores', label: 'Árvores e jardins', icon: 'TreeDeciduous' },
  { id: 'sinal', label: 'Sinalização', icon: 'TriangleAlert' },
  { id: 'outro', label: 'Outro', icon: 'Ellipsis' },
]

export const requestSubjects = [
  { id: 'geral', label: 'Pedido de informação' },
  { id: 'residuos', label: 'Recolha de monstros domésticos' },
  { id: 'passe', label: 'Passe escolar' },
  { id: 'animais', label: 'Adoção de animais' },
  { id: 'certidao', label: 'Pedido de certidão' },
  { id: 'agendar', label: 'Marcar atendimento presencial' },
]

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('pt-PT', opts)
}
