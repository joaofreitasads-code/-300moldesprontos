import animafeltOfferImg from '../assets/images/animafelt_offer.webp';

export const CDN_BASE =
  'https://cdn.impultienda.ar/store-resources/0a746900-faee-4edc-af2b-fbce4a0ee046/';

export const imgUrl = (filename: string) => `${CDN_BASE}${filename}`;

export const FACES: Record<string, string> = {
  f5: imgUrl('1792468882059_fp-face-f5-0cada001.webp'),
  f15: imgUrl('1792468847248_fp-face-f15-de0318ab.webp'),
  f19: imgUrl('1792468858115_fp-face-f19-a2de6d3a.webp'),
  f13: imgUrl('1792468840406_fp-face-f13-6979333f.webp'),
  f20: imgUrl('1792468866215_fp-face-f20-c5a38694.webp'),
  f14: imgUrl('1792468843854_fp-face-f14-afcc1af4.webp'),
  f2: imgUrl('1792468862568_fp-face-f2-a92bce41.webp'),
  f17: imgUrl('1792468850919_fp-face-f17-64056b75.webp'),
  f10: imgUrl('1792468821276_fp-face-f10-d7ccb946.webp'),
  f3: imgUrl('1792468877961_fp-face-f3-3979cad9.webp'),
  f11: imgUrl('1792468833450_fp-face-f11-a127516e.webp'),
  f12: imgUrl('1792468836925_fp-face-f12-37ab2ac3.webp'),
  f9: imgUrl('1792468888837_fp-face-f9-63ee4f48.webp'),
  f8: imgUrl('1792468885384_fp-face-f8-48ba5a96.webp'),
  f18: imgUrl('1792468854612_fp-face-f18-70ed75f5.webp'),
};

export type OfferId = 'essential' | 'complete' | 'completePromo';

export interface OfferPlan {
  id: OfferId;
  badge?: string;
  title: string;
  subtitle: string;
  desc: string;
  price: number;
  compareAt: number;
  savings: number;
  saveLabel: string;
  img: string;
  checkoutUrl: string;
}

export const OFFERS: Record<OfferId, OfferPlan> = {
  essential: {
    id: 'essential',
    title: 'Plano Essencial',
    subtitle: 'Para começar hoje',
    desc: '50+ moldes sensoriais imprimíveis em tamanho real + lista de materiais básica.',
    price: 10.9,
    compareAt: 97,
    savings: 86.1,
    saveLabel: 'ECONOMIZE 89%',
    img: imgUrl('1792469048131_fp-whatis-bundle-4f4b538a.webp'),
    checkoutUrl: 'https://appdigitalhub.com.br/c/993FBE37',
  },
  complete: {
    id: 'complete',
    badge: '★ Mais vendido · Melhor valor ★',
    title: 'AnimaFelt™',
    subtitle: 'Pacote completo + bônus',
    desc: 'Mais de 300 moldes imprimíveis + curso em vídeo + 4 bônus GRÁTIS.',
    price: 39.9,
    compareAt: 297,
    savings: 257.1,
    saveLabel: 'ECONOMIZE 87%',
    img: animafeltOfferImg,
    checkoutUrl: 'https://appdigitalhub.com.br/c/41C7F214',
  },
  completePromo: {
    id: 'completePromo',
    badge: '★ Oferta exclusiva · Só agora ★',
    title: 'AnimaFelt™ Completo',
    subtitle: 'Upgrade especial de R$ 18,90',
    desc: 'Mais de 300 moldes imprimíveis + curso em vídeo + 4 bônus GRÁTIS.',
    price: 18.9,
    compareAt: 39.9,
    savings: 21,
    saveLabel: 'ECONOMIZE 53%',
    img: animafeltOfferImg,
    checkoutUrl: 'https://appdigitalhub.com.br/c/9EC5771E',
  },
};

export const MAIN_PRODUCT = OFFERS.complete;

export const formatBRL = (value: number) => {
  const isWhole = Math.abs(value - Math.round(value)) < 0.005;
  const formatted = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  }).format(value);
  return `R$\u00A0${formatted}`;
};

export interface AddonItem {
  id: string;
  index: number;
  title: string;
  desc: string;
  price: number;
  compareAt: number;
  savings: number;
  pct: string;
  img: string;
  isBundle?: boolean;
  tag?: string;
}

export const CART_ADDONS: AddonItem[] = [
  {
    id: '8df517c3-1953-4373-97bf-5d1b373ceca8',
    index: 4,
    title: 'Pacote Fantoches de Dedo',
    desc: 'Os 3 adicionais abaixo + o Pacote Fantoches de Dedo (exclusivo deste combo).',
    price: 33.97,
    compareAt: 85,
    savings: 51.03,
    pct: '-60%',
    img: imgUrl('mcp_8df517c3-1953-4373-97bf-5d1b373ceca8_1796659438781.webp'),
    isBundle: true,
    tag: 'MELHOR VALOR',
  },
  {
    id: 'ba399caa-0c5b-490b-980c-96422fed7b47',
    index: 1,
    title: 'Kit Jogos Educativos de Feltro Mais Vendidos',
    desc: 'Jogos interativos em feltro prontos para imprimir que professoras e terapeutas amam. Mães vendem de R$ 120 a R$ 220 cada.',
    price: 56.65,
    compareAt: 141.71,
    savings: 85.06,
    pct: '-60%',
    img: imgUrl('mcp_ba399caa-0c5b-490b-980c-96422fed7b47_1792462247223.jpg'),
  },
  {
    id: 'f94756e4-e4b6-4614-890e-75be4ef00b0c',
    index: 3,
    title: 'Coleção Educativa Bíblica',
    desc: 'Livros cristãos para um nicho muito procurado e pouco atendido. Famílias pagam de R$ 160 a R$ 260 por eles.',
    price: 50.98,
    compareAt: 130.37,
    savings: 79.39,
    pct: '-61%',
    img: imgUrl('mcp_f94756e4-e4b6-4614-890e-75be4ef00b0c_1792462252271.jpg'),
  },
  {
    id: 'ca0ae85d-37b5-4a70-b193-0e5418d41e37',
    index: 2,
    title: 'Coleção Especial Datas Comemorativas',
    desc: 'Natal, Páscoa, Halloween e Dia dos Namorados — os temas sazonais que vendem 10x mais em cada época do ano.',
    price: 45.31,
    compareAt: 113.36,
    savings: 68.05,
    pct: '-60%',
    img: imgUrl('mcp_ca0ae85d-37b5-4a70-b193-0e5418d41e37_1792462249860.jpg'),
  },
];

export const WHO_TABS = [
  {
    id: 't1',
    label: 'Para o meu filho',
    img: imgUrl('1792469062273_fp-who-kid-c2e6c9ea.webp'),
    alt: 'Criança pequena brincando com um livro sensorial de feltro feito à mão no tapete',
    heading: 'Você quer tirar seu pequeno das telas e vê-lo aprendendo com as mãos.',
    body: 'Faça um livro que cresce junto com ele: cores e números aos dois anos, botões e zíperes aos três, letras e rotina aos quatro.',
    bullets: [
      'Brincadeira sem telas para viagens de carro, igreja e restaurantes',
      'Páginas para cada fase, de 18 meses a 5 anos',
      'Feito por você, guardado por anos',
    ],
  },
  {
    id: 't2',
    label: 'Para presentear',
    img: imgUrl('1792469052803_fp-who-gift-62183649.webp'),
    alt: 'Livro sensorial de feltro embrulhado como presente de chá de bebê com fita e etiqueta',
    heading: 'Você quer que seu presente tenha cara de feito com carinho, não comprado pronto.',
    body: 'Chás de bebê, primeiro aniversário, um novo netinho. Um livro sensorial é o presente que os pais fotografam — e guardam.',
    bullets: [
      'Mais de 300 moldes para todas as idades e temas',
      'Páginas rápidas para presentes de última hora',
      'Personalize com o nome para torná-lo inesquecível',
    ],
  },
  {
    id: 't3',
    label: 'Para renda extra',
    img: imgUrl('1792469057447_fp-who-income-40c12d2e.webp'),
    alt: 'Vários livros sensoriais de feltro prontos com etiquetas de preço em uma mesa de feira',
    heading: 'Alguém já perguntou se você faria um para vender.',
    body: 'Isso acontece na primeira vez que você posta uma foto. O sistema de vendas mostra o que fazer, como precificar e onde estão as compradoras — grupos do Facebook, Instagram, Elo7/Shopee, feiras, terapeutas e professoras.',
    bullets: [
      '5 tipos de livros com públicos e faixas de preço próprios',
      'Precificação sem cobrar barato demais',
      'Mensagens prontas para fechar seus primeiros pedidos',
    ],
  },
];

export const COLLECTIONS = [
  {img: imgUrl('1792468784264_fp-coll-early-e61bd432.webp'), title: 'Primeiros Aprendizados'},
  {img: imgUrl('1792468765934_fp-coll-busy-ce719872.webp'), title: 'Habilidades do Dia a Dia'},
  {img: imgUrl('1792468788707_fp-coll-farm-0d96b970.webp'), title: 'Amigos da Fazenda'},
  {img: imgUrl('1792468812612_fp-coll-ocean-1ab62416.webp'), title: 'Fundo do Mar'},
  {img: imgUrl('1792468797591_fp-coll-jungle-04968ba2.webp'), title: 'Selva e Safári'},
  {img: imgUrl('1792468780130_fp-coll-dino-2a350844.webp'), title: 'Dinossauros'},
  {img: imgUrl('1792468817465_fp-coll-space-b62376b7.webp'), title: 'Espaço e Veículos'},
  {img: imgUrl('1792468792725_fp-coll-garden-23f69dfc.webp'), title: 'Jardim e Insetos'},
  {img: imgUrl('1792468807381_fp-coll-myday-1443ba77.webp'), title: 'Meu Dia'},
  {img: imgUrl('1792468802664_fp-coll-kitchen-c75785b4.webp'), title: 'Cozinha de Brincar'},
];

export const PATTERN_PREVIEWS = [
  {img: imgUrl('1792468892697_fp-pat-001-f0c3b3bb.webp'), title: 'Árvore do ABC', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468896710_fp-pat-010-93e5ca72.webp'), title: 'Lagarta das Cores', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468900582_fp-pat-021-56d20263.webp'), title: 'Abotoar o Casaco', level: 'Fácil', cls: 'c'},
  {img: imgUrl('1792468904787_fp-pat-030-1eb16e2f.webp'), title: 'Carteira com Velcro', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468909038_fp-pat-041-4f8358ab.webp'), title: 'Celeiro da Fazenda', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468912992_fp-pat-050-4bfbf0fe.webp'), title: 'Colheita de Ovos', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468925075_fp-pat-061-a2079477.webp'), title: 'Jogo de Pescaria', level: 'Fácil', cls: 'c'},
  {img: imgUrl('1792468929155_fp-pat-070-8e33adbb.webp'), title: 'Dentes do Tubarão', level: 'Fácil', cls: 'c'},
  {img: imgUrl('1792468933109_fp-pat-081-7df5ed27.webp'), title: 'Macaco na Árvore', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468937322_fp-pat-090-fa8d258a.webp'), title: 'Contagem do Jacaré', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468941487_fp-pat-101-8e096fb6.webp'), title: 'Placas do Estegossauro', level: 'Fácil', cls: 'c'},
  {img: imgUrl('1792468945474_fp-pat-110-da3260e6.webp'), title: 'Tamanho dos Dinos', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468949404_fp-pat-121-12772619.webp'), title: 'Lançamento do Foguete', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468953500_fp-pat-130-f05b9135.webp'), title: 'Estacionamento', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468957358_fp-pat-141-95f65fa1.webp'), title: 'Lagarta a Borboleta', level: 'Fácil', cls: 'c'},
  {img: imgUrl('1792468961649_fp-pat-150-9b6e54bf.webp'), title: 'Casa de Cogumelo', level: 'Fácil', cls: 'c'},
  {img: imgUrl('1792468974016_fp-pat-161-a61c26eb.webp'), title: 'Rotina da Manhã', level: 'Fácil', cls: 'c'},
  {img: imgUrl('1792468978210_fp-pat-170-ff42af4e.webp'), title: 'Guardar os Brinquedos', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468982276_fp-pat-181-9b56d157.webp'), title: 'Pizzaria Criativa', level: 'Iniciante', cls: 'b'},
  {img: imgUrl('1792468986595_fp-pat-190-227f9182.webp'), title: 'Prateleira da Padaria', level: 'Iniciante', cls: 'b'},
];

export const BOOK_TYPES = [
  {
    img: imgUrl('1792469025718_fp-type-classic-247b87d9.webp'),
    tag: 'Mais vendido',
    title: 'O Livro de Atividades Clássico',
    desc: 'Velcro, botões, zíperes e presilhas. Coordenação motora fina em cada página.',
    price: 'Vendido por R$ 150–R$ 250',
  },
  {
    img: imgUrl('1792469039163_fp-type-theme-d714dcfa.webp'),
    tag: 'Fácil de divulgar',
    title: 'O Livro Temático',
    desc: 'Um único tema por livro: fazenda, espaço, oceano, ABC. Rápido de fazer, fácil de vender.',
    price: 'Vendido por R$ 150–R$ 220',
  },
  {
    img: imgUrl('1792469030596_fp-type-gift-96cc66ff.webp'),
    tag: 'Maior valor',
    title: 'O Livro Presente Premium',
    desc: 'Embalado com capricho para chás de bebê, batizados e primeiro aniversário.',
    price: 'Vendido por R$ 250–R$ 350',
  },
  {
    img: imgUrl('1792469043486_fp-type-therapist-483c5ceb.webp'),
    tag: 'Pedidos recorrentes',
    title: 'O Livro para Terapeutas',
    desc: 'Encomendado por terapeutas ocupacionais, fonoaudiólogas e professoras de educação especial. Compradores fiéis.',
    price: 'Vendido por R$ 220–R$ 350',
  },
  {
    img: imgUrl('1792469034776_fp-type-quick-6889d403.webp'),
    tag: 'Mais rápido de vender',
    title: 'O Livro Venda Rápida',
    desc: 'Feito para produzir em pouco tempo. Poste na segunda e receba seu primeiro pedido até quarta.',
    price: 'Vendido por R$ 120–R$ 180',
  },
];

export const BONUSES = [
  {
    ribbon: 'Bônus 1',
    img: imgUrl('1792549350981_fp-bonus-b1-ea3e4a3f.webp'),
    alt: 'Guia Primeiros Pedidos',
    eyebrow: 'Do hobby à renda extra',
    titlePrefix: 'Guia ',
    titleEm: 'Primeiros Pedidos',
    titleSuffix: '',
    tag: '5 tipos de livros · preços · roteiros',
    desc: 'Os 5 tipos de livros que mais vendem e quem compra cada um, como precificar em 60 segundos, onde vender (Facebook, Instagram, Elo7/Shopee, feiras, terapeutas), posts prontos para copiar e as respostas exatas que transformam um "quanto custa?" em pedido fechado.',
    value: 'R$ 153',
    rev: false,
  },
  {
    ribbon: 'Bônus 2',
    img: imgUrl('1792549355837_fp-bonus-b2-a752aaf1.webp'),
    alt: 'Kit Materiais Inteligentes',
    eyebrow: 'Compre só o que você precisa',
    titlePrefix: 'Kit ',
    titleEm: 'Materiais Inteligentes',
    titleSuffix: '',
    tag: 'Listas exatas · onde pagar barato',
    desc: 'Exatamente qual feltro, linha, botões e fechos comprar, onde encontrar mais barato e o que evitar. Faça seu primeiro livro gastando menos de R$ 50.',
    value: 'R$ 97',
    rev: true,
  },
  {
    ribbon: 'Bônus 3',
    img: imgUrl('1792549359723_fp-bonus-b3-20a0c785.webp'),
    alt: 'Plano Primeiro Livro em 1 Fim de Semana',
    eyebrow: 'Finalmente tire do papel',
    titlePrefix: 'Plano ',
    titleEm: 'Primeiro Livro no Fim de Semana',
    titleSuffix: '',
    tag: '2 dias · hora por hora',
    desc: 'Um roteiro simples de sábado e domingo, hora por hora, com lista de compras e checklists. Na sexta você imprime e no domingo à noite posta seu primeiro livro pronto.',
    value: 'R$ 97',
    rev: false,
  },
  {
    ribbon: 'Bônus 4',
    img: imgUrl('1792549363960_fp-bonus-b4-3c8c29c9.webp'),
    alt: 'Etiquetas e Cartões para Vendedoras',
    eyebrow: 'Tenha aparência de marca profissional',
    titlePrefix: 'Etiquetas & ',
    titleEm: 'Cartões de Venda',
    titleSuffix: '',
    tag: 'Tags · cuidados · ficha de pedido',
    desc: 'Tags de presente imprimíveis, cartões de cuidados e segurança, cartões de agradecimento, etiquetas de preço, cartões de visita e ficha de pedido personalizado. Todo livro que você vender vai parecer profissional.',
    value: 'R$ 68',
    rev: true,
  },
];

export const CHAT_THREADS = [
  {
    badge: '3',
    avatar: FACES.f5,
    name: 'Mariana R.',
    day: 'Hoje',
    time: '10:14',
    firstMsg: 'Preciso te mostrar o que eu fiz nesse fim de semana 😅',
    photo: imgUrl('1792468757155_fp-chat-megan-a1bd235b.webp'),
    photoAlt: 'Um livro sensorial de feltro finalizado na mão',
    secondMsg: 'Meu primeiro livro!! As peças numeradas deixaram tudo muito fácil',
    reply: 'Mariana, ficou lindo demais 😍 é o seu primeiro mesmo??',
    lastMsg: 'O primeiro da vida. Minha filha não larga mais 🥹',
  },
  {
    badge: '4',
    avatar: FACES.f13,
    name: 'Priscila N.',
    day: 'Ontem',
    time: '14:05',
    firstMsg: 'Postei meu livro no grupo de mães na sexta…',
    photo: imgUrl('1792468761346_fp-chat-priya-5397b1ed.webp'),
    photoAlt: 'Livros sensoriais de feltro embalados e prontos para entrega',
    secondMsg: '4 pedidos até domingo 🤯 R$ 180 cada',
    reply: 'Priscila, que incrível!! você usou o guia de precificação?',
    lastMsg: 'Palavra por palavra. Já tenho mais 2 encomendados pra semana que vem 📦',
  },
  {
    badge: '6',
    avatar: FACES.f11,
    name: 'Denise K.',
    day: 'Hoje',
    time: '09:02',
    firstMsg: 'Fiz um para cada netinho este mês 💕',
    photo: imgUrl('1792468752529_fp-chat-diane-d2714f53.webp'),
    photoAlt: 'Três livros sensoriais de feltro feitos à mão para os netos',
    secondMsg: 'Nunca costurei na vida. Só fui seguindo o vídeo',
    reply: 'Denise, ficaram maravilhosos 🥹',
    lastMsg: 'Minha filha chorou quando abriu o dela. Melhor investimento que já fiz',
  },
];

export const VERIFIED_REVIEWS = [
  {
    img: imgUrl('1792468990896_fp-review-r1-a4b39b06.webp'),
    quote: '"Baixei na quinta, terminei meu primeiro livro no sábado e vendi no domingo por R$ 190."',
    name: 'Jéssica W. · Curitiba, PR',
  },
  {
    img: imgUrl('1792468995718_fp-review-r2-ddb24a05.webp'),
    quote: '"Sou professora de educação infantil. Fiz um para a minha turma e vendi seis para outras professoras."',
    name: 'Denise K. · Campinas, SP',
  },
  {
    img: imgUrl('1792469000283_fp-review-r3-3e1ea256.webp'),
    quote: '"Meu neto não pede o tablet há duas semanas. Ele leva o livro para todo lugar."',
    name: 'Bárbara H. · Belo Horizonte, MG',
  },
  {
    img: imgUrl('1792469004646_fp-review-r4-64325af0.webp'),
    quote: '"Nunca dei um ponto na vida. As peças numeradas tornam impossível errar."',
    name: 'Camila R. · Goiânia, GO',
  },
  {
    img: imgUrl('1792469008756_fp-review-r5-760fadee.webp'),
    quote: '"Uma terapeuta ocupacional da minha cidade agora encomenda um livro comigo todo mês."',
    name: 'Catarina B. · Florianópolis, SC',
  },
  {
    img: imgUrl('1792469012882_fp-review-r6-a3536107.webp'),
    quote: '"Dei um de presente em um chá de bebê. Três mães perguntaram se eu estava vendendo."',
    name: 'Amanda M. · Porto Alegre, RS',
  },
];

export const FAQS = [
  {
    q: 'Preciso saber costurar?',
    a: 'Não. Muitas das nossas alunas nunca tinham costurado antes. As páginas funcionam com costura à mão, cola de tecido ou pistola de cola quente, e cada etapa é mostrada em vídeo. Não precisa de máquina de costura.',
    open: true,
  },
  {
    q: 'Quanto tempo leva para fazer um livro?',
    a: 'Uma única página leva cerca de uma hora. A maioria das mulheres termina o primeiro livro completo em um fim de semana.',
  },
  {
    q: 'O que preciso comprar?',
    a: 'Folhas de feltro, linha de bordado, agulha e os fechos de cada página (botões, velcro, botões de pressão, zíper). O Kit Materiais Inteligentes diz exatamente o que comprar. A maioria dos primeiros livros custa menos de R$ 50.',
  },
  {
    q: 'Posso vender os livros que eu fizer?',
    a: 'Sim. A licença comercial está incluída: venda quantos livros artesanais quiser. Apenas os arquivos digitais dos moldes são de uso exclusivo seu.',
  },
  {
    q: 'Como recebo o acesso?',
    a: 'Logo após a confirmação do pagamento você recebe um e-mail com seu acesso imediato. Tudo funciona no celular, tablet e computador. Nada é enviado pelos Correios, então você pode começar hoje mesmo.',
  },
  {
    q: 'É uma assinatura?',
    a: 'Não. Pagamento único: R$\u00A010,90 no Plano Essencial ou R$\u00A039,90 no Pacote Completo, seu para sempre.',
  },
  {
    q: 'E se não for para mim?',
    a: 'Você tem 14 dias completos. Envie um e-mail e devolveremos cada centavo. Sem perguntas.',
  },
];

export const SOCIAL_PEOPLE = [
  {n: 'Mariana R.', f: 'f5', c: 'São Paulo, SP'},
  {n: 'Priscila N.', f: 'f13', c: 'Curitiba, PR'},
  {n: 'Denise K.', f: 'f11', c: 'Campinas, SP'},
  {n: 'Sueli M.', f: 'f2', c: 'Belo Horizonte, MG'},
  {n: 'Karen L.', f: 'f9', c: 'Rio de Janeiro, RJ'},
  {n: 'Margarida R.', f: 'f17', c: 'Porto Alegre, RS'},
  {n: 'Emília T.', f: 'f10', c: 'Florianópolis, SC'},
  {n: 'Lívia H.', f: 'f14', c: 'Recife, PE'},
  {n: 'Raquel P.', f: 'f19', c: 'Brasília, DF'},
  {n: 'Júlia W.', f: 'f20', c: 'Salvador, BA'},
  {n: 'Nicole P.', f: 'f8', c: 'Goiânia, GO'},
  {n: 'Gabriela M.', f: 'f18', c: 'Fortaleza, CE'},
  {n: 'Helena S.', f: 'f3', c: 'Vitória, ES'},
  {n: 'Carolina J.', f: 'f12', c: 'Ribeirão Preto, SP'},
  {n: 'Paula G.', f: 'f15', c: 'Londrina, PR'},
];

export const SOCIAL_ACTS = [
  {prefix: 'acabou de garantir o ', bold: 'AnimaFelt™'},
  {prefix: 'desbloqueou a ', bold: 'Biblioteca de 300+ Moldes'},
  {prefix: 'aproveitou a ', bold: 'oferta de lançamento'},
  {prefix: 'começou o seu ', bold: 'primeiro livro sensorial'},
];

export const SOCIAL_TIMES = ['agora mesmo', 'há 1 minuto', 'há 2 minutos', 'há 4 minutos', 'há 7 minutos'];

export const REVIEW_PHRASES = [
  '«Melhor compra que já fiz»',
  '«Terminei meu primeiro livro no fim de semana»',
  '«Vendi o primeiro em 3 dias!»',
  '«Meu filho simplesmente ama»',
  '«Muito fácil de seguir»',
];

export const TICKER_ITEMS = [
  '🧵 Sem máquina de costura',
  '🔢 Todas as peças numeradas',
  '🎥 Vídeo passo a passo',
  '🖨️ Download digital imediato',
  '💰 Sistema de vendas incluso',
  '♾️ Acesso vitalício',
  '🛡️ Garantia de 14 dias',
];

export type LegalDocKey = 'refund-policy' | 'privacy-policy' | 'terms-of-service';

export const LEGAL_DOCS: Record<
  LegalDocKey,
  {title: string; updated: string; sections: {heading?: string; body: string}[]}
> = {
  'refund-policy': {
    title: 'Política de Reembolso',
    updated: 'Última atualização: Dezembro de 2026',
    sections: [
      {
        heading: 'Garantia de 14 Dias Sem Riscos',
        body: 'Você pode testar o AnimaFelt™ sem nenhum risco por 14 dias completos a partir da data da compra. Baixe os moldes, explore o curso em vídeo e comece a sua primeira página.',
      },
      {
        heading: 'Como Solicitar o Reembolso',
        body: 'Se você não ficar completamente satisfeita, envie um e-mail para hello@globalhustle.net dentro de 14 dias após a compra informando o e-mail usado no pedido. Sem formulários, sem burocracia e sem perguntas.',
      },
      {
        heading: 'Prazo de Processamento',
        body: 'Os reembolsos aprovados são devolvidos no mesmo método de pagamento original. Dependendo do seu banco ou operadora do cartão, o valor costuma aparecer entre 5 e 10 dias úteis.',
      },
    ],
  },
  'privacy-policy': {
    title: 'Política de Privacidade',
    updated: 'Última atualização: Dezembro de 2026',
    sections: [
      {
        heading: 'Dados Coletados',
        body: 'Ao realizar um pedido ou entrar em contato com o suporte, coletamos apenas os dados necessários para entregar o seu produto digital e responder às suas dúvidas, como nome e endereço de e-mail.',
      },
      {
        heading: 'Como Usamos Suas Informações',
        body: 'Usamos seus dados de contato exclusivamente para enviar confirmações de pedido, links de acesso digital, atualizações do material e suporte. Nunca vendemos nem alugamos seus dados pessoais.',
      },
      {
        heading: 'Contato',
        body: 'Para qualquer solicitação relacionada à privacidade, incluindo acesso ou exclusão de dados, escreva para hello@globalhustle.net.',
      },
    ],
  },
  'terms-of-service': {
    title: 'Termos de Uso',
    updated: 'Última atualização: Dezembro de 2026',
    sections: [
      {
        heading: 'Entrega Digital',
        body: 'O AnimaFelt™ é um pacote 100% digital entregue eletronicamente. Nenhum item físico é enviado.',
      },
      {
        heading: 'Licença Comercial',
        body: 'Sua compra inclui uma licença comercial que permite vender quantos livros sensoriais de feltro feitos à mão você desejar a partir destes moldes. Não é permitido revender, compartilhar ou redistribuir os arquivos digitais dos moldes ou vídeos.',
      },
      {
        heading: 'Suporte',
        body: 'Se precisar de ajuda para acessar seus arquivos ou tiver dúvidas sobre o pacote, envie um e-mail para hello@globalhustle.net.',
      },
    ],
  },
};
