/**
 * Demonstrações de site feitas para negócios locais, para mandar o link a quem
 * ainda não é cliente. Cada endereço abaixo foi aberto e conferido: o conteúdo
 * da página é o da demo daquele repositório. Os repositórios são privados.
 *
 * Regra de escrita: o que a pessoa de fora precisa entender vem primeiro; o
 * termo técnico fica só nas etiquetas.
 */

export interface Demo {
  id: string
  nome: string
  ramo: string
  cidade: string
  /** O que a pessoa vê e faz nesta demo, em uma frase. */
  linha: string
  /** Coisas que esta demo faz e que um site comum não faz. */
  destaques: string[]
  url: string
  /** Arquivo em /public/demos. */
  imagem: string
  stack: string[]
}

export const demos: Demo[] = [
  {
    id: 'lampiao',
    nome: 'Lampião Comedoria',
    ramo: 'Marmitaria',
    cidade: 'Candeias, PE',
    linha: 'A pessoa monta a marmita no site, vê o prato se formar e manda o pedido pronto para o WhatsApp.',
    destaques: [
      'Tamanho, carne e acompanhamentos escolhidos na tela, com o total somado',
      'Avisa se a casa está aberta ou fechada, pelo horário real',
      'Mapa com o caminho da entrega',
    ],
    url: 'https://lampiaocomedoria-demo.netlify.app',
    imagem: 'lampiao.jpg',
    stack: ['React', 'Vite', 'Tailwind', 'GSAP'],
  },
  {
    id: 'praxedes',
    nome: 'Senhorita Praxedes',
    ramo: 'Massagem e epilação',
    cidade: 'Jaboatão dos Guararapes, PE',
    linha: 'Cliente escolhe o serviço, soma os extras e abre o WhatsApp com a sessão já escrita.',
    destaques: [
      '"Monte sua sessão": o preço total aparece antes de pedir',
      'Página de links para a bio do Instagram, no mesmo visual',
      'Agradecimento com a logo girando antes de abrir o WhatsApp',
    ],
    url: 'https://senhoritapraxedes.netlify.app',
    imagem: 'praxedes.jpg',
    stack: ['React', 'Vite', 'Tailwind', 'GSAP'],
  },
  {
    id: 'jr-rodas',
    nome: 'JR Rodas',
    ramo: 'Recuperação de rodas',
    cidade: 'Jaboatão dos Guararapes, PE',
    linha: 'O cliente escolhe aro, desenho e cor numa roda desenhada na tela e manda a escolha pronta para o WhatsApp.',
    destaques: [
      'Roda gerada por código, com relevo, luz e reflexo, que muda conforme a escolha',
      'Pintura e torno CNC explicados em seções próprias',
      'O link do WhatsApp sai montado com o aro, o desenho e a cor escolhidos',
    ],
    url: 'https://jrrodasdemo.netlify.app',
    imagem: 'jr-rodas.jpg',
    stack: ['React', 'TypeScript', 'Tailwind', 'GSAP'],
  },
  {
    id: 'mikson',
    nome: 'Mikson Azevedo',
    ramo: 'Piloto de drone',
    cidade: 'Litoral de Pernambuco e Alagoas',
    linha: 'Portfólio de imagens aéreas com mapa dos voos e passeio em fotos 360 graus.',
    destaques: [
      'Carta de voos do litoral de PE e AL',
      'Panoramas 360 em que dá para girar a imagem',
      'Régua de altura que acompanha a rolagem da página',
    ],
    url: 'https://miksonazevedodemo.netlify.app',
    imagem: 'mikson.jpg',
    stack: ['React', 'Vite', 'Tailwind', 'GSAP', 'Photo Sphere Viewer'],
  },
  {
    id: 'renatec',
    nome: 'Renatec Tecidos',
    ramo: 'Loja de tecidos e aviamentos',
    cidade: 'Venda Nova, Belo Horizonte, MG',
    linha: 'Vitrine com tecido animado, calculadora de cortina e lista de material escolar.',
    destaques: [
      'Tecido que reage ao mouse, com prova de liso, listrado, xadrez e poá',
      'Calculadora de cortina: largura, altura e modelo viram a metragem de tecido',
      'Gaveta de aviamentos e lista escolar que vão prontas para o WhatsApp',
    ],
    url: 'https://renatec-demo.netlify.app',
    imagem: 'renatec.jpg',
    stack: ['React', 'Vite', 'Tailwind', 'WebGL'],
  },
  {
    id: 'nossa-clinica',
    nome: 'Nossa Clínica',
    ramo: 'Clínica multiespecialidades',
    cidade: 'Candeias, Jaboatão dos Guararapes, PE',
    linha: 'A agenda gira em torno do dia fixo de cada médico, e a consulta se marca pelo WhatsApp.',
    destaques: [
      'Quem atende em cada dia da semana, em uma olhada',
      'Botão de marcar consulta com a mensagem já escrita',
      'Como chegar e perguntas frequentes',
    ],
    url: 'https://nossaclinica-mep-demo.netlify.app',
    imagem: 'nossa-clinica.jpg',
    stack: ['React', 'Vite', 'Tailwind'],
  },
  {
    id: 'maximus',
    nome: 'Maximus Auto Marcas',
    ramo: 'Revenda de carros seminovos',
    cidade: 'Recife, PE',
    linha: 'Estoque com o preço da loja ao lado da tabela FIPE e botão do WhatsApp em cada carro.',
    destaques: [
      'Diferença para a tabela FIPE calculada em reais, carro a carro',
      'Cada carro leva o link do post original da loja',
      'Mensagem do WhatsApp já fala de qual carro se trata',
    ],
    url: 'https://maximus-auto-marcas-demo.netlify.app',
    imagem: 'maximus.jpg',
    stack: ['React', 'Vite', 'Tailwind', 'GSAP'],
  },
  {
    id: 'isabrie',
    nome: 'Isabriê Confeitaria Criativa',
    ramo: 'Confeitaria e bentô cake',
    cidade: 'São Paulo, SP',
    linha: 'O catálogo que estava em PDF virou um site em que a cliente monta o bentô cake e encomenda pelo WhatsApp.',
    destaques: [
      '"Monte seu bentô": sabor, decoração e extras, com o preço na hora',
      'Caixa de brigadeiros e regras de encomenda explicadas',
      'Transição com a logo girando entre as telas',
    ],
    url: 'https://isabrie-demo.netlify.app',
    imagem: 'isabrie.jpg',
    stack: ['React', 'Vite', 'Tailwind', 'GSAP'],
  },
  {
    id: 'preto-grill',
    nome: 'Preto Grill',
    ramo: 'Hamburgueria artesanal',
    cidade: 'Curado II, Jaboatão dos Guararapes, PE',
    linha: 'Cardápio para pedir pelo celular: o lanche ganha camadas conforme os adicionais escolhidos.',
    destaques: [
      'Faixa que diz se a churrasqueira está acesa ou apagada, pelo horário real',
      'Sacola em forma de comanda de cozinha',
      'Promoção da quinta aplicada sozinha quando o pedido tem direito',
    ],
    url: 'https://pretogrill-demo.netlify.app',
    imagem: 'preto-grill.jpg',
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind'],
  },
]
