// Depois do build, cria dist/demos/index.html com as tags de prévia próprias.
// O WhatsApp e o Google não rodam JavaScript: sem isso, /demos mostraria a
// prévia da página inicial. O site continua sendo o mesmo; só o <head> muda.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const BASE = 'https://devaqn.site'
const titulo = 'Demonstrações de sites | Pedro Miguel'
const descricao =
  '21 sites feitos sob medida para negócios locais, com pedido pelo WhatsApp. Abra e mexa em cada um.'

const base = readFileSync('dist/index.html', 'utf8')

/** Grava dist/<rota>/index.html com título, descrição e imagem de prévia próprios. Fora das buscas. */
const criar = (rota, titulo, descricao, imagem) => {
  let html = base
  const trocar = (padrao, novo) => {
    if (!padrao.test(html)) throw new Error(`tag não encontrada: ${padrao}`)
    html = html.replace(padrao, novo)
  }
  trocar(/<title>[^<]*<\/title>/, `<title>${titulo}</title>`)
  trocar(/(<meta name="description" content=")[^"]*(")/, `$1${descricao}$2`)
  trocar(/(<link rel="canonical" href=")[^"]*(")/, `$1${BASE}/${rota}$2`)
  trocar(/(<meta property="og:title" content=")[^"]*(")/, `$1${titulo}$2`)
  trocar(/(<meta property="og:description" content=")[^"]*(")/, `$1${descricao}$2`)
  trocar(/(<meta property="og:url" content=")[^"]*(")/, `$1${BASE}/${rota}$2`)
  trocar(/(<meta property="og:image" content=")[^"]*(")/, `$1${BASE}/${imagem}$2`)
  trocar(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${titulo}$2`)
  trocar(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${descricao}$2`)
  trocar(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${BASE}/${imagem}$2`)
  html = html.replace('<meta name="author"', '<meta name="robots" content="noindex, nofollow" />\n    <meta name="author"')
  mkdirSync(`dist/${rota}`, { recursive: true })
  writeFileSync(`dist/${rota}/index.html`, html)
  console.log(`dist/${rota}/index.html criado`)
}

criar('demos', titulo, descricao, 'og-demos.jpg')
criar(
  'curriculo',
  'Currículo | Pedro Miguel, Full Stack Developer',
  'APIs, automação e IA. Projetos, habilidades e experiência em uma página interativa, com versão em PDF.',
  'og-curriculo.jpg',
)
