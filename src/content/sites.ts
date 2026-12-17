/**
 * Sites de clientes, já no ar. Só entra aqui quem autorizou: demonstração que o
 * dono ainda não fechou fica de fora.
 * As capas ficam em /public/sites (1280x800 reduzido para 800x500).
 */

export interface Site {
  id: string
  nome: string
  ramo: string
  linha: string
  url: string
}

export const sites: Site[] = [
  {
    id: 'integra',
    nome: 'Integra Psicanálise',
    ramo: 'Escola de formação',
    linha: 'Apresenta a escola e o curso e leva o interessado para a conversa no WhatsApp.',
    url: 'https://integrapsicanalise.com.br',
  },
  {
    id: 'lago',
    nome: 'LAGO',
    ramo: 'Loja de beats',
    linha: 'Loja online de um produtor musical, com prévia das faixas e escolha da licença.',
    url: 'https://lagoo.store',
  },
  {
    id: 'morib',
    nome: 'Morib Macedo',
    ramo: 'Palestrante',
    linha: 'Página de um workshop de comunicação, com data, local e inscrição.',
    url: 'https://eventosagora.com.br',
  },
  {
    id: 'paulovieira',
    nome: 'Dr. Paulo Vieira',
    ramo: 'Hipnoterapia e psicanálise',
    linha: 'Site de consultório, com especialidades, método e botão para marcar consulta.',
    url: 'https://drpaulovieira.netlify.app',
  },
  {
    id: 'vdo',
    nome: 'V.D.O Auto Center',
    ramo: 'Oficina mecânica',
    linha: 'Serviços e sintomas do carro explicados, com WhatsApp e telefone à mão.',
    url: 'https://vdoautocenter.netlify.app',
  },
  {
    id: 'isabrie',
    nome: 'Isabriê Confeitaria',
    ramo: 'Confeitaria',
    linha: 'Cardápio e montador de bentô: o pedido chega pronto no WhatsApp.',
    url: 'https://isabrie-demo.netlify.app',
  },
]
