/**
 * Demonstrações de site para negócios locais. Cada uma nasceu de uma demo feita
 * para um cliente de verdade e foi anonimizada: marca, telefone, endereço, fotos
 * e nomes de pessoas são fictícios. O código está na branch `portfolio` do
 * repositório privado de origem.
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

const VITE = ['React', 'Vite', 'Tailwind', 'GSAP']
const url = (id: string) => `https://${id}-demo-devaqn.netlify.app`

export const demos: Demo[] = [
  {
    id: 'marmitaria',
    nome: 'Mandacaru Comedoria',
    ramo: 'Marmitaria',
    cidade: 'Jaboatão dos Guararapes, PE',
    linha: 'A pessoa monta a marmita no site, vê o prato se formar e manda o pedido pronto para o WhatsApp.',
    destaques: [
      'Tamanho, carne e acompanhamentos escolhidos na tela, com o total somado',
      'Avisa se a casa está aberta ou fechada pelo horário',
      'Mapa desenhado com o caminho da entrega',
    ],
    url: url('marmitaria'),
    imagem: 'marmitaria.jpg',
    stack: VITE,
  },
  {
    id: 'rodas-torno',
    nome: 'ZR Rodas',
    ramo: 'Recuperação de rodas',
    cidade: 'Jaboatão dos Guararapes, PE',
    linha: 'O cliente escolhe aro, desenho e cor numa roda desenhada na tela e manda a escolha pronta para o WhatsApp.',
    destaques: [
      'Roda gerada por código, com relevo, luz e reflexo, que muda conforme a escolha',
      'Pintura e torno CNC explicados em seções próprias',
      'A mensagem do WhatsApp já sai com o aro, o desenho e a cor',
    ],
    url: url('rodas-torno'),
    imagem: 'rodas-torno.jpg',
    stack: ['React', 'TypeScript', 'Tailwind', 'GSAP'],
  },
  {
    id: 'confeitaria',
    nome: 'Doce Lume',
    ramo: 'Confeitaria',
    cidade: 'Sob encomenda',
    linha: 'Monta a caixa de brigadeiros sabor por sabor e encomenda o bentô cake já com a decoração escolhida.',
    destaques: [
      'Caixa de brigadeiros que enche conforme a pessoa escolhe os sabores',
      'Catálogo de Natal com encomenda pelo WhatsApp',
      'Tela de agradecimento antes de abrir a conversa',
    ],
    url: url('confeitaria'),
    imagem: 'confeitaria.jpg',
    stack: VITE,
  },
  {
    id: 'clinica',
    nome: 'Clínica Vivere',
    ramo: 'Clínica multiespecialidades',
    cidade: 'Jaboatão dos Guararapes, PE',
    linha: 'A agenda é montada em volta do dia fixo de cada médico, e o paciente marca pelo WhatsApp com a mensagem pronta.',
    destaques: [
      'Mostra quem atende hoje e em cada dia da semana',
      'Perguntas simples que indicam com qual médico falar',
      'Mapa e horário de funcionamento na mesma tela',
    ],
    url: url('clinica'),
    imagem: 'clinica.jpg',
    stack: ['React', 'Vite', 'Tailwind'],
  },
  {
    id: 'revenda-carros',
    nome: 'Grid Seminovos',
    ramo: 'Revenda de carros',
    cidade: 'Recife, PE',
    linha: 'Estoque com foto, preço e ano, filtro pelo valor que cabe no bolso e simulação de parcela.',
    destaques: [
      'O carro mais barato do estoque ganha a posição P1, como numa largada',
      'Filtro por preço, câmbio e carroceria',
      'Cada carro tem página própria e botão de WhatsApp com o modelo escrito',
    ],
    url: url('revenda-carros'),
    imagem: 'revenda-carros.jpg',
    stack: VITE,
  },
  {
    id: 'oficina-motos',
    nome: 'Pista & Torque Motos',
    ramo: 'Oficina de motos',
    cidade: 'Recife, PE',
    linha: 'Contagem para a inauguração, serviços explicados e uma ordem de serviço que vira mensagem no WhatsApp.',
    destaques: [
      'Moto ilustrada em código, sem foto',
      'Ordem de serviço preenchida na tela, como a da oficina',
      'Mostra se a oficina está aberta agora',
    ],
    url: url('oficina-motos'),
    imagem: 'oficina-motos.jpg',
    stack: VITE,
  },
  {
    id: 'drone',
    nome: 'Alto Voo Imagens',
    ramo: 'Piloto de drone',
    cidade: 'Litoral de Pernambuco',
    linha: 'Portfólio de imagens aéreas com mapa dos voos e passeio em fotos 360 graus.',
    destaques: [
      'Carta de voos do litoral, com cada trabalho no seu ponto',
      'Panoramas 360 em que dá para girar a imagem',
      'Pedido de orçamento que já chega escrito no WhatsApp',
    ],
    url: url('drone'),
    imagem: 'drone.jpg',
    stack: ['React', 'Vite', 'Tailwind'],
  },
  {
    id: 'hamburgueria',
    nome: 'Brasa Bruta',
    ramo: 'Hamburgueria',
    cidade: 'Jaboatão dos Guararapes, PE',
    linha: 'Cardápio com sacola, adicionais e pedido numerado que chega pronto no WhatsApp da loja.',
    destaques: [
      'Hambúrguer que se monta camada por camada com os adicionais',
      'Promoção do dia aplicada sozinha',
      'Endereço, troco e forma de pagamento já na mensagem',
    ],
    url: url('hamburgueria'),
    imagem: 'hamburgueria.jpg',
    stack: ['React', 'Vite', 'Tailwind'],
  },
  {
    id: 'japones',
    nome: 'Kaizen Culinária Oriental',
    ramo: 'Restaurante japonês',
    cidade: 'Olinda e Paulista, PE',
    linha: 'Duas unidades no mesmo site: a pessoa escolhe a casa e vê o cardápio, o rodízio e o WhatsApp daquela unidade.',
    destaques: [
      'Cardápio completo com mais de 180 pratos, separado por unidade',
      'Promoções de cada dia da semana',
      'Encomenda de Natal montada na tela',
    ],
    url: url('japones'),
    imagem: 'japones.jpg',
    stack: VITE,
  },
  {
    id: 'estetica',
    nome: 'Áurea Beauty',
    ramo: 'Marca de cosméticos',
    cidade: 'Venda online',
    linha: 'Loja de uma criadora de conteúdo com catálogo, carrinho e cupom com o nome dela.',
    destaques: [
      'Cupom que mostra para a marca de qual público veio a venda',
      'Pedido montado no carrinho e enviado pelo WhatsApp',
      'Visual tirado da paleta da própria marca',
    ],
    url: url('estetica'),
    imagem: 'estetica.jpg',
    stack: VITE,
  },
  {
    id: 'academia',
    nome: 'Pulso Academia',
    ramo: 'Academia',
    cidade: 'Pernambuco',
    linha: 'A pessoa escolhe a aula, escreve o nome numa etiqueta e já chama a academia no WhatsApp.',
    destaques: [
      'Cada aula em grupo explicada sem jargão',
      'Mostra se está aberto pelo horário da semana',
      'Planos comparados lado a lado',
    ],
    url: url('academia'),
    imagem: 'academia.jpg',
    stack: VITE,
  },
  {
    id: 'moda',
    nome: 'Norte Imports',
    ramo: 'Moda masculina',
    cidade: 'Recife, PE',
    linha: 'Loja com vitrine, página de produto, sacola e cálculo de frete pelo CEP, fechando o pedido no WhatsApp.',
    destaques: [
      '"Mesa do look": toca na peça e monta o conjunto',
      'Opção de embrulho de presente com bilhete',
      'Busca o endereço pelo CEP',
    ],
    url: url('moda'),
    imagem: 'moda.jpg',
    stack: VITE,
  },
  {
    id: 'tecidos',
    nome: 'Trama Tecidos',
    ramo: 'Loja de tecidos',
    cidade: 'Belo Horizonte, MG',
    linha: 'Tecido que balança na tela e uma calculadora que diz quantos metros a cortina precisa.',
    destaques: [
      'Tecido animado em WebGL',
      'Calculadora de cortina pela largura e altura da janela',
      'Departamentos com mensagem pronta para cada um',
    ],
    url: url('tecidos'),
    imagem: 'tecidos.jpg',
    stack: ['React', 'Vite', 'WebGL', 'GSAP'],
  },
  {
    id: 'casamentos',
    nome: 'Maré Alta Recepções',
    ramo: 'Espaço para casamento',
    cidade: 'Paulista, PE',
    linha: 'O casal escolhe a data e vê a que horas o sol se põe no dia do casamento.',
    destaques: [
      'Cálculo do pôr do sol para qualquer data',
      'Convite com lacre que abre ao rolar a página',
      'Pacotes comparados e visita marcada pelo WhatsApp',
    ],
    url: url('casamentos'),
    imagem: 'casamentos.jpg',
    stack: VITE,
  },
  {
    id: 'feira-praia',
    nome: 'Vila Maresia',
    ramo: 'Feirinha de praia',
    cidade: 'Jaboatão dos Guararapes, PE',
    linha: 'Mapa das barracas, programação do fim de semana e cadastro de expositor pelo WhatsApp.',
    destaques: [
      'Planta da feira com cada barraca clicável',
      'Programação que acompanha o pôr do sol',
      'Formulário de expositor que vira mensagem para a coordenação',
    ],
    url: url('feira-praia'),
    imagem: 'feira-praia.jpg',
    stack: VITE,
  },
  {
    id: 'picole',
    nome: 'Eita picolé gourmet',
    ramo: 'Picolé gourmet',
    cidade: 'Jaboatão dos Guararapes, PE',
    linha: 'A pessoa enche a caixa térmica com os sabores e manda o pedido para festa ou revenda.',
    destaques: [
      'Caixa térmica que vai enchendo na tela',
      'Preço de revenda calculado pela quantidade',
      'Selo da marca desenhado em código',
    ],
    url: url('picole'),
    imagem: 'picole.jpg',
    stack: VITE,
  },
  {
    id: 'moveis',
    nome: 'CASAMAX',
    ramo: 'Móveis e eletro',
    cidade: 'Paulista, PE',
    linha: 'O cliente desenha a planta do cômodo e vê se o móvel cabe antes de pedir.',
    destaques: [
      'Planta do cômodo com medidas, montada na tela',
      'Catálogo com medidas e preço de cada peça',
      'Black Friday com ofertas em destaque',
    ],
    url: url('moveis'),
    imagem: 'moveis.jpg',
    stack: VITE,
  },
  {
    id: 'fachadas',
    nome: 'VERTICA',
    ramo: 'Fachadas e serviços em altura',
    cidade: 'Pernambuco',
    linha: 'Serviços em altura explicados para síndico, com as normas e os documentos que o condomínio pede.',
    destaques: [
      'Corda que desce pela página e marca cada seção',
      'Lista de documentos para aprovação no condomínio',
      'Antes e depois de obras com comparação deslizante',
    ],
    url: url('fachadas'),
    imagem: 'fachadas.jpg',
    stack: ['React', 'Vite', 'Tailwind', 'Radix'],
  },
  {
    id: 'tatuagem',
    nome: 'Nanquim Tattoo Studio',
    ramo: 'Estúdio de tatuagem',
    cidade: 'Pernambuco',
    linha: 'Pedido de orçamento que já indica o tatuador certo pelo estilo da tatuagem.',
    destaques: [
      'Portfólio separado por artista, com filtro',
      'Formulário que encaminha o pedido conforme o estilo',
      'Antes e depois de coberturas',
    ],
    url: url('tatuagem'),
    imagem: 'tatuagem.jpg',
    stack: ['Next.js', 'Tailwind', 'GSAP'],
  },
  {
    id: 'lavanderia',
    nome: 'NV Lavanderia a Seco',
    ramo: 'Limpeza de estofados',
    cidade: 'Jaboatão e Recife, PE',
    linha: 'Antes e depois que a pessoa compara arrastando, e um orçamento montado peça por peça.',
    destaques: [
      'Comparação deslizante de sofá, colchão e cadeira',
      'Orçamento com a quantidade de cada estofado',
      'Atendimento em domicílio explicado passo a passo',
    ],
    url: url('lavanderia'),
    imagem: 'lavanderia.jpg',
    stack: ['Next.js', 'Tailwind', 'GSAP'],
  },
]
