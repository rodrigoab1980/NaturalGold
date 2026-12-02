import type en from './en';

// Todos os textos do site em português. A estrutura é a mesma de en.ts.
const pt: typeof en = {
  langName: 'Português',
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  brand: {
    name: 'Natural Gold',
    tagline: 'Brazilian Handcrafted Jewelry',
  },
  meta: {
    title: 'Natural Gold — Joias de capim dourado do Brasil | Atacado',
    description:
      'A Natural Gold fornece joias artesanais de capim dourado do Jalapão, no Tocantins, para lojistas e distribuidores.',
  },
  nav: {
    label: 'Menu principal',
    material: 'Capim dourado',
    artisans: 'Artesanato',
    collection: 'Coleção',
    wholesale: 'Atacado',
    about: 'Sobre',
    cta: 'Pedir catálogo',
    open: 'Abrir menu',
    close: 'Fechar menu',
    skip: 'Ir para o conteúdo',
  },
  switcher: {
    label: 'EN',
    title: 'View this content in English',
  },
  hero: {
    eyebrow: 'Joias artesanais de capim dourado',
    title: 'Ouro que nasce da terra.',
    lead: 'Joias costuradas à mão no Jalapão, no Tocantins, com um capim que brilha como ouro. Para lojistas e distribuidores.',
    ctaPrimary: 'Ver a coleção',
    ctaSecondary: 'Fale conosco',
  },
  facts: [
    { title: 'Jalapão, Brasil', text: 'Nasce no Cerrado do Tocantins' },
    { title: 'Uma vez por ano', text: 'Colhido de 20 de setembro a 30 de novembro' },
    { title: 'À mão', text: 'Cada peça costurada por artesãos locais' },
  ],
  material: {
    eyebrow: 'O material',
    title: 'Um capim que brilha como ouro.',
    paragraphs: [
      'O capim dourado é a haste de uma pequena flor do campo (Syngonanthus nitens) que cresce nas veredas do Jalapão, no Cerrado brasileiro.',
      'Quando seca, a haste ganha um dourado intenso, metálico. A cor é da própria planta: nada é tingido e nada é banhado.',
    ],
    points: [
      {
        title: 'Uma estação curta',
        text: 'Por lei estadual, o capim só pode ser colhido de 20 de setembro a 30 de novembro de cada ano.',
      },
      {
        title: 'Feito onde nasce',
        text: 'A haste bruta não pode sair do Tocantins; por isso cada peça é feita no estado onde o capim é colhido.',
      },
      {
        title: 'Leve no uso',
        text: 'As hastes são muito finas; mesmo as peças grandes são leves.',
      },
    ],
  },
  artisans: {
    eyebrow: 'O artesanato',
    title: 'Costurado volta por volta.',
    paragraphs: [
      'A técnica é praticada no Jalapão desde o início do século XX. As hastes finas são reunidas em um feixe, enroladas e costuradas volta por volta com uma linha.',
      'Não há molde nem máquina. A forma de cada peça vem das mãos de quem a faz, e por isso nenhuma é exatamente igual à outra.',
    ],
  },
  collection: {
    eyebrow: 'A coleção',
    title: 'Colares, pulseiras e brincos.',
    lead: 'Uma seleção das peças que fornecemos. Peça o catálogo completo e as condições de atacado.',
    filterLabel: 'Filtrar a coleção',
    all: 'Todas',
    families: {
      necklaces: 'Colares',
      bracelets: 'Pulseiras',
      earrings: 'Brincos',
    },
    alt: {
      necklaces: 'Colar de capim dourado',
      bracelets: 'Pulseira de capim dourado',
      earrings: 'Brincos de capim dourado',
    },
  },
  why: {
    eyebrow: 'Por que a Natural Gold',
    title: 'Uma parceira para a sua loja.',
    items: [
      {
        title: 'Coleção com curadoria',
        text: 'Escolhemos peças de desenho atual, pensadas para lojas de joias, design e presentes.',
      },
      {
        title: 'Atendimento em inglês',
        text: 'Você fala com uma só equipe, da primeira mensagem até a entrega.',
      },
      {
        title: 'Origem declarada',
        text: 'Dizemos de onde vem cada peça: Jalapão, Tocantins, Brasil.',
      },
      {
        title: 'Feita para o atacado',
        text: 'Trabalhamos com lojistas e distribuidores, não com vendas avulsas.',
      },
    ],
  },
  wholesale: {
    eyebrow: 'Atacado',
    title: 'Como trabalhar conosco.',
    paragraphs: [
      'Fornecemos para lojistas e distribuidores fora do Brasil. Conte sobre o seu negócio e enviamos o catálogo e as condições para o seu país.',
    ],
    steps: [
      { title: 'Escreva para nós', text: 'Conte sobre a sua loja e o que você procura.' },
      { title: 'Receba o catálogo', text: 'Enviamos a coleção e as condições de atacado.' },
      { title: 'Faça o pedido', text: 'Confirmamos as peças e combinamos o envio com você.' },
    ],
    cta: 'Pedir catálogo',
  },
  about: {
    eyebrow: 'Sobre nós',
    title: 'Três amigos e um material que admiramos.',
    paragraphs: [
      'A Natural Gold foi criada por três amigos para levar ao mundo as riquezas culturais do Brasil.',
      'Começamos pelo capim dourado porque nada se parece com ele: uma joia que nasce no campo e é colhida e costurada à mão. O nosso trabalho é levá-la, com cuidado, a lojas de outros países.',
    ],
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Vamos conversar.',
    lead: 'Mande uma mensagem e respondemos com o catálogo.',
    instagram: 'Fale conosco no Instagram',
    email: 'Enviar e-mail',
    whatsapp: 'WhatsApp',
  },
  footer: {
    about: 'Joias artesanais de capim dourado do Cerrado brasileiro, para lojistas e distribuidores.',
    rights: 'Todos os direitos reservados.',
    origin: 'Feito à mão no Tocantins, Brasil',
  },
};

export default pt;
