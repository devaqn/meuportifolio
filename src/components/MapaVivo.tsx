import type { Diagrama, NoDiagrama } from '@/content/projetos'
import { semMovimento } from '@/lib/movimento'

const NW = 158
const NH = 46
const GX = 34
const GY = 24
const PAD = 10

const posicao = (n: NoDiagrama) => ({ x: PAD + n.coluna * (NW + GX), y: PAD + n.linha * (NH + GY) })

const caminho = (de: NoDiagrama, para: NoDiagrama) => {
  const a = posicao(de)
  const b = posicao(para)
  if (de.coluna === para.coluna) {
    const desce = para.linha > de.linha
    return `M ${a.x + NW / 2} ${desce ? a.y + NH : a.y} L ${b.x + NW / 2} ${desce ? b.y : b.y + NH}`
  }
  const adiante = para.coluna > de.coluna
  const x1 = adiante ? a.x + NW : a.x
  const x2 = adiante ? b.x : b.x + NW
  const meio = (x2 - x1) / 2
  return `M ${x1} ${a.y + NH / 2} C ${x1 + meio} ${a.y + NH / 2}, ${x2 - meio} ${b.y + NH / 2}, ${x2} ${b.y + NH / 2}`
}

/** Versão pequena do diagrama, com os dados correndo entre as partes. Vai na capa de cada sistema. */
const MapaVivo = ({ diagrama }: { diagrama: Diagrama }) => {
  const { colunas, linhas, nos, arestas } = diagrama
  const largura = PAD * 2 + colunas * NW + (colunas - 1) * GX
  const altura = PAD * 2 + linhas * NH + (linhas - 1) * GY
  const porId = new Map(nos.map((n) => [n.id, n]))
  const parado = semMovimento()

  return (
    <svg viewBox={`0 0 ${largura} ${altura}`} className="h-full w-full" aria-hidden="true">
      {arestas.map((a, i) => {
        const de = porId.get(a.de)
        const para = porId.get(a.para)
        if (!de || !para) return null
        const d = caminho(de, para)
        return (
          <g key={`${a.de}-${a.para}`}>
            <path d={d} fill="none" stroke="hsl(var(--primary) / 0.35)" strokeWidth={1.5} />
            {parado ? null : (
              <circle r={3.6} fill="#c4b5fd">
                <animateMotion path={d} dur="2.6s" begin={`${(i % 5) * 0.45}s`} repeatCount="indefinite" />
              </circle>
            )}
          </g>
        )
      })}
      {nos.map((n) => {
        const { x, y } = posicao(n)
        return (
          <g key={n.id}>
            <rect
              x={x}
              y={y}
              width={NW}
              height={NH}
              rx={9}
              fill="hsl(var(--card))"
              stroke={n.tipo === 'externo' ? 'hsl(var(--muted-foreground) / 0.6)' : 'hsl(var(--primary) / 0.8)'}
              strokeDasharray={n.tipo === 'externo' || n.tipo === 'fila' ? '4 3' : undefined}
              strokeWidth={1.4}
            />
            <text x={x + NW / 2} y={y + NH / 2 + 5} textAnchor="middle" fontSize={14.5} fontWeight={600} fill="hsl(var(--foreground))">
              {n.rotulo}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export default MapaVivo
