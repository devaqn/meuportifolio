/**
 * As gracinhas do Gengar do canto. Ele é um fantasma: flutua, some, escorre para a sombra. Cada uma
 * recebe o tempo desde que começou, e todas começam e terminam parado, para emendar na outra.
 */

export interface Quadro {
  /** Deslocamento, giro e tamanho do corpo inteiro (altura do boneco = 1). */
  x: number
  y: number
  giro: number
  inclina: number
  largura: number
  altura: number
  /** Direção de cada braço, esquerda e direita da tela. */
  esq: [number, number, number]
  dir: [number, number, number]
  boca: number
  /** Língua de fora (0 a 1,5) e o balanço dela. */
  lingua: number
  abana: number
  cabecaY: number
  opaco: number
}

export interface Gracinha {
  dura: number
  quadro: (t: number, q: Quadro) => void
}

/** Parado ele só flutua e respira, com os braços soltos. */
export const parado = (t: number): Quadro => ({
  x: 0,
  y: Math.sin(t * 1.8) * 0.035,
  giro: 0,
  inclina: Math.sin(t * 0.9) * 0.03,
  largura: 1 - Math.sin(t * 1.8) * 0.008,
  altura: 1 + Math.sin(t * 1.8) * 0.012,
  esq: [-1, -0.3 + Math.sin(t * 1.8 - 0.5) * 0.08, 0.35],
  dir: [1, -0.3 + Math.sin(t * 1.8 - 0.5) * 0.08, 0.35],
  boca: 0.06 + Math.sin(t * 2.3) * 0.05,
  // de vez em quando escapa uma linguinha
  lingua: Math.max(0, Math.sin(t * 0.75) - 0.9) * 8,
  abana: 0,
  cabecaY: 0,
  opaco: 1,
})

const prende = (v: number) => Math.min(1, Math.max(0, v))
const suave = (v: number) => v * v * (3 - 2 * v)
/** Sobe de 0 a 1 entre `a` e `b`, com começo e fim macios. */
const rampa = (t: number, a: number, b: number) => suave(prende((t - a) / (b - a)))
/** 0 nas pontas e 1 no meio, para entrar e sair sem tranco. */
const janela = (t: number, dura: number, borda = 0.35) => rampa(t, 0, borda) * (1 - rampa(t, dura - borda, dura))
const mistura = (de: number, para: number, k: number) => de + (para - de) * k

/** Vai sumindo e reaparece mostrando os dentes. */
const fantasma: Gracinha = {
  dura: 3.2,
  quadro: (t, q) => {
    const sumido = rampa(t, 0.2, 0.9) - rampa(t, 1.7, 2.1)
    q.opaco = 1 - sumido * 0.97
    q.y += sumido * 0.12
    const susto = janela(t - 1.9, 1.2, 0.15)
    q.boca = mistura(q.boca, 0.6, susto)
    q.lingua = mistura(q.lingua, 1.15, susto)
    q.abana = Math.sin(t * 14) * 0.25 * susto
    q.esq = [-0.8, mistura(q.esq[1], 0.55, susto), 0.8]
    q.dir = [0.8, mistura(q.dir[1], 0.55, susto), 0.8]
  },
}

/** Some de um lado, aparece do outro e volta. */
const teleporte: Gracinha = {
  dura: 3.4,
  quadro: (t, q) => {
    q.opaco = 1 - Math.max(janela(t, 0.8, 0.35), janela(t - 2.1, 0.8, 0.35))
    // só troca de lugar enquanto está invisível
    q.x = t > 0.4 && t < 2.5 ? -0.2 : 0
    q.cabecaY = 0.4 * janela(t - 0.8, 1.3, 0.3)
  },
}

/** Escorre para dentro da própria sombra e brota de volta. */
const sombra: Gracinha = {
  dura: 3,
  quadro: (t, q) => {
    const desce = rampa(t, 0, 0.7)
    const sobe = rampa(t, 1.6, 2.1)
    const k = desce * (1 - sobe)
    // estica um pouco ao brotar, como gelatina
    const mola = Math.sin(Math.PI * prende((t - 1.95) / 0.7)) * 0.12
    q.altura = mistura(q.altura, 0.07, k) + mola
    q.largura = mistura(q.largura, 1.3, k) - mola * 0.6
    q.y *= 1 - k
    q.opaco = 1 - k * 0.25
    // brota mostrando a língua
    q.lingua = mistura(q.lingua, 1, janela(t - 2, 0.95, 0.2))
  },
}

/** Flutua de um lado para o outro, inclinando o corpo junto. */
const passeio: Gracinha = {
  dura: 5,
  quadro: (t, q) => {
    const f = janela(t, 5, 0.8)
    const vai = Math.sin(t * 2.5)
    q.x = vai * 0.14 * f
    q.y += Math.abs(Math.cos(t * 2.5)) * 0.07 * f
    q.inclina = -vai * 0.13 * f
    q.giro = Math.cos(t * 2.5) * 0.3 * f
    q.altura += Math.sin(t * 5) * 0.025 * f
    q.largura -= Math.sin(t * 5) * 0.018 * f
    q.boca += 0.12 * f
    // a língua vai abanando atrás, contra o movimento
    q.lingua = mistura(q.lingua, 0.8, f)
    q.abana = -Math.cos(t * 2.5) * 0.45 * f
  },
}

/** Dá um pulinho girando. */
const giro: Gracinha = {
  dura: 1.7,
  quadro: (t, q) => {
    const k = prende((t - 0.3) / 1.1)
    const agacha = Math.sin(Math.PI * prende(t / 0.35))
    q.y += Math.sin(Math.PI * k) * 0.2
    q.altura += Math.sin(Math.PI * k) * 0.08 - agacha * 0.14
    q.largura += agacha * 0.08 - Math.sin(Math.PI * k) * 0.04
    q.giro = suave(k) * Math.PI * 2
    const f = janela(t, 1.7, 0.4)
    q.esq = [-1, mistura(q.esq[1], 0.45, f), 0.3]
    q.dir = [1, mistura(q.dir[1], 0.45, f), 0.3]
    q.boca += 0.2 * f
    q.lingua = mistura(q.lingua, 1, janela(t - 1, 0.7, 0.18))
  },
}

/** Careta: chega perto, levanta as mãos e abana a língua. */
const careta: Gracinha = {
  dura: 2.8,
  quadro: (t, q) => {
    const f = janela(t, 2.8, 0.3)
    q.largura += 0.1 * f
    q.altura += 0.1 * f
    q.y -= 0.05 * f
    q.inclina = Math.sin(t * 5) * 0.12 * f
    q.esq = [-0.7, mistura(q.esq[1], 0.75, f), 0.55]
    q.dir = [0.7, mistura(q.dir[1], 0.75, f), 0.55]
    q.boca = mistura(q.boca, 0.45, f)
    q.lingua = mistura(q.lingua, 1.25, f)
    q.abana = Math.sin(t * 10) * 0.45 * f
    q.cabecaY = Math.sin(t * 5) * 0.2 * f
  },
}

/** Lambe a tela: estica a língua e passa de um lado para o outro. */
const lambida: Gracinha = {
  dura: 2.6,
  quadro: (t, q) => {
    const perto = janela(t, 2.6, 0.5)
    const f = janela(t - 0.4, 1.8, 0.3)
    q.largura += 0.16 * perto
    q.altura += 0.16 * perto
    q.y -= 0.1 * perto
    q.boca = mistura(q.boca, 0.55, perto)
    q.lingua = mistura(q.lingua, 1.55, f)
    q.abana = Math.sin((t - 0.4) * 4) * 0.7 * f
    q.cabecaY = Math.sin((t - 0.4) * 4) * 0.35 * f
  },
}

export const ROTEIRO: Gracinha[] = [fantasma, careta, passeio, sombra, lambida, giro, teleporte]
