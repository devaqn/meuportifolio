import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

/**
 * O Gengar em 3D: um boneco com esqueleto. O arquivo não traz animação, então cada pose é calculada
 * aqui, girando os ossos em torno dos eixos da tela (x para a direita, y para cima, z para quem vê).
 */

let arquivo: Promise<THREE.Group> | null = null

const carregar = () => {
  if (!arquivo) {
    const draco = new DRACOLoader().setDecoderPath('/draco/')
    arquivo = new GLTFLoader()
      .setDRACOLoader(draco)
      .loadAsync('/3d/gengar.glb')
      .then((gltf) => gltf.scene)
    arquivo.catch(() => (arquivo = null))
  }
  return arquivo
}

interface Osso {
  osso: THREE.Object3D
  repouso: THREE.Quaternion
  pai: THREE.Quaternion
}

/** Um braço: o osso do ombro, o do antebraço e para onde ele aponta parado. */
interface Braco {
  braco: Osso
  antebraco: Osso
  direcao: THREE.Vector3
  mao: THREE.Object3D
}

export interface Pose {
  /** Para onde cada braço aponta, na ordem esquerda e direita da tela. `null` deixa como veio. */
  bracoEsq: THREE.Vector3 | null
  bracoDir: THREE.Vector3 | null
  /** Quanto do caminho entre o repouso e a direção acima (0 a 1). */
  forcaEsq: number
  forcaDir: number
  /** Balanço do antebraço, em radianos. */
  acenoEsq: number
  acenoDir: number
  cabecaX: number
  cabecaY: number
  boca: number
  rabo: number
  orelha: number
  /** Língua de fora: 0 guardada, 1 inteira (passa disso quando ele estica). */
  lingua: number
  /** Balanço da língua para os lados, em radianos. */
  abana: number
}

export const poseNeutra = (): Pose => ({
  bracoEsq: null,
  bracoDir: null,
  forcaEsq: 0,
  forcaDir: 0,
  acenoEsq: 0,
  acenoDir: 0,
  cabecaX: 0,
  cabecaY: 0,
  boca: 0,
  rabo: 0,
  orelha: 0,
  lingua: 0,
  abana: 0,
})

export interface Boneco {
  /** Grupo com a origem entre os pés e altura 1. Mova, gire e escale este. */
  raiz: THREE.Group
  posar: (p: Pose) => void
  /** Ponto no meio das duas mãos, em coordenadas do mundo. */
  entreMaos: (alvo: THREE.Vector3) => THREE.Vector3
}

/**
 * O modelo não traz língua: esta segue a dele, larga e comprida, mais cheia no meio, com um vinco no
 * centro e a ponta virando para a frente. Sai da boca, passa por cima dos dentes e pende.
 */
const fazerLingua = () => {
  const caminho = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0, 0.004, -0.07),
      new THREE.Vector3(0, 0.002, 0.055),
      new THREE.Vector3(0, -0.04, 0.125),
      new THREE.Vector3(0, -0.105, 0.145),
      new THREE.Vector3(0, -0.175, 0.137),
      new THREE.Vector3(0, -0.22, 0.155),
      new THREE.Vector3(0, -0.232, 0.198),
    ],
    false,
    'centripetal',
  )
  const PASSOS = 44
  const VOLTA = 36
  const pontos: number[] = []
  const cores: number[] = []
  const faces: number[] = []
  const rosa = new THREE.Color(0xe4586f)
  const borda = new THREE.Color(0xc43d5c)
  const vinco = new THREE.Color(0x9d2748)
  const lado = new THREE.Vector3(1, 0, 0)
  const cima = new THREE.Vector3()
  for (let i = 0; i <= PASSOS; i++) {
    const s = i / PASSOS
    const centro = caminho.getPointAt(s)
    cima.copy(caminho.getTangentAt(s)).cross(lado).normalize()
    // estreita na boca, cheia no meio e arredondada na ponta
    const ponta = Math.sqrt(Math.max(0, 1 - Math.max(0, (s - 0.66) / 0.34) ** 2))
    const largura = (0.082 + 0.036 * Math.sin(Math.PI * Math.min(1, s / 0.85) * 0.85)) * ponta
    const grossura = (0.03 - 0.01 * s) * Math.sqrt(ponta)
    for (let j = 0; j <= VOLTA; j++) {
      const a = (j / VOLTA) * Math.PI * 2
      const x = Math.cos(a)
      const emCima = Math.sin(a) > 0 ? 1 : 0
      // o vinco do meio some antes da ponta
      const risco = Math.exp(-x * x * 70) * emCima * Math.min(1, (1 - s) * 2.6)
      // as bordas levantam um pouco, fazendo uma calha
      const h = Math.sin(a) * grossura + x * x * 0.012 * ponta - risco * 0.012
      pontos.push(x * largura, centro.y + cima.y * h, centro.z + cima.z * h)
      const cor = rosa.clone().lerp(borda, x ** 6).lerp(vinco, risco * 0.9)
      cores.push(cor.r, cor.g, cor.b)
    }
  }
  for (let i = 0; i < PASSOS; i++) {
    for (let j = 0; j < VOLTA; j++) {
      const a = i * (VOLTA + 1) + j
      const b = a + VOLTA + 1
      faces.push(a, b, a + 1, b, b + 1, a + 1)
    }
  }
  const forma = new THREE.BufferGeometry()
  forma.setAttribute('position', new THREE.Float32BufferAttribute(pontos, 3))
  forma.setAttribute('color', new THREE.Float32BufferAttribute(cores, 3))
  forma.setIndex(faces)
  forma.computeVertexNormals()
  const malha = new THREE.Mesh(forma, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, side: THREE.DoubleSide }))
  malha.visible = false
  return malha
}

export const criarBoneco = async (): Promise<Boneco> => {
  const modelo = clone(await carregar()) as THREE.Group
  modelo.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) o.frustumCulled = false
  })

  // encaixa em altura 1, com os pés na origem
  modelo.updateMatrixWorld(true)
  const caixa = new THREE.Box3().setFromObject(modelo)
  const centro = caixa.getCenter(new THREE.Vector3())
  const escala = 1 / (caixa.max.y - caixa.min.y)
  modelo.position.set(-centro.x * escala, -caixa.min.y * escala, -centro.z * escala)
  modelo.scale.multiplyScalar(escala)
  const raiz = new THREE.Group()
  raiz.add(modelo)
  raiz.updateMatrixWorld(true)

  const pegar = (nome: string): Osso => {
    const osso = raiz.getObjectByName(nome)
    if (!osso?.parent) throw new Error(`osso ausente: ${nome}`)
    return { osso, repouso: osso.quaternion.clone(), pai: osso.parent.getWorldQuaternion(new THREE.Quaternion()) }
  }
  const onde = (o: THREE.Object3D) => o.getWorldPosition(new THREE.Vector3())
  const montar = (l: 'L' | 'R'): Braco => {
    const braco = pegar(`${l}Arm`)
    const antebraco = pegar(`${l}ForeArm`)
    const mao = raiz.getObjectByName(`${l}Hand`)!
    return { braco, antebraco, mao, direcao: onde(mao).sub(onde(braco.osso)).normalize() }
  }
  // "esquerda" e "direita" são as de quem olha, seja qual for o nome do osso
  const [esq, dir] = [montar('L'), montar('R')].sort((a, b) => a.direcao.x - b.direcao.x)
  const cabeca = pegar('Head')
  const queixo = pegar('Jaw')
  const rabo = pegar('Tail')
  const orelhas = [pegar('LEar'), pegar('REar')]

  // a língua nasce no vão da boca e acompanha o queixo
  const lingua = fazerLingua()
  const raizDaLingua = new THREE.Group()
  raizDaLingua.position.set(0, 0.398, 0.368)
  raizDaLingua.add(lingua)
  raiz.add(raizDaLingua)
  raiz.updateMatrixWorld(true)
  queixo.osso.attach(raizDaLingua)

  const giro = new THREE.Quaternion()
  const nada = new THREE.Quaternion()
  const inverso = new THREE.Quaternion()
  const X = new THREE.Vector3(1, 0, 0)
  const Y = new THREE.Vector3(0, 1, 0)
  const Z = new THREE.Vector3(0, 0, 1)
  const alvo = new THREE.Vector3()

  /** Aplica uma rotação dada nos eixos da tela a um osso, a partir do repouso. */
  const girar = (o: Osso, q: THREE.Quaternion) => {
    inverso.copy(o.pai).invert()
    o.osso.quaternion.copy(inverso).multiply(q).multiply(o.pai).multiply(o.repouso)
  }

  const braco = (b: Braco, para: THREE.Vector3 | null, forca: number, aceno: number) => {
    if (para && forca > 0) {
      giro.setFromUnitVectors(b.direcao, alvo.copy(para).normalize())
      girar(b.braco, giro.slerp(nada, 1 - Math.min(1, forca)))
    } else b.braco.osso.quaternion.copy(b.braco.repouso)
    girar(b.antebraco, giro.setFromAxisAngle(Z, aceno))
  }

  const qx = new THREE.Quaternion()
  const posar = (p: Pose) => {
    braco(esq, p.bracoEsq, p.forcaEsq, p.acenoEsq)
    braco(dir, p.bracoDir, p.forcaDir, p.acenoDir)
    girar(cabeca, giro.setFromAxisAngle(Y, p.cabecaY).multiply(qx.setFromAxisAngle(X, p.cabecaX)))
    girar(queixo, giro.setFromAxisAngle(X, p.lingua > 0.3 ? Math.min(p.boca, 0.26) : p.boca))
    girar(rabo, giro.setFromAxisAngle(Y, p.rabo))
    orelhas.forEach((o, i) => girar(o, giro.setFromAxisAngle(Z, p.orelha * (i ? -1 : 1))))
    lingua.visible = p.lingua > 0.03
    lingua.scale.set(Math.min(1, 0.5 + p.lingua * 0.5), p.lingua, p.lingua)
    lingua.rotation.z = p.abana
  }

  const outra = new THREE.Vector3()
  const entreMaos = (saida: THREE.Vector3) => {
    raiz.updateMatrixWorld(true)
    esq.mao.getWorldPosition(saida)
    dir.mao.getWorldPosition(outra)
    return saida.add(outra).multiplyScalar(0.5)
  }

  return { raiz, posar, entreMaos }
}

/** Renderizador transparente com as luzes da casa: branca de frente e um contorno violeta por trás. */
export const criarPalco = (canvas: HTMLCanvasElement) => {
  const renderizador = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const cena = new THREE.Scene()
  cena.add(new THREE.HemisphereLight(0xffffff, 0x2e1065, 2.1))
  const frente = new THREE.DirectionalLight(0xffffff, 1.5)
  frente.position.set(0.6, 1, 1)
  const contorno = new THREE.DirectionalLight(0xa78bfa, 3.2)
  contorno.position.set(-1, 0.5, -0.8)
  cena.add(frente, contorno)

  const ajustar = () => {
    const { clientWidth: l, clientHeight: a } = canvas
    if (l && a) renderizador.setSize(l, a, false)
  }
  const observar = new ResizeObserver(ajustar)
  observar.observe(canvas)
  ajustar()

  const desmontar = () => {
    observar.disconnect()
    renderizador.dispose()
    renderizador.forceContextLoss()
  }
  return { renderizador, cena, desmontar }
}

/** Capacete de obra, preso ao osso da cabeça. */
export const porCapacete = (boneco: Boneco) => {
  const tinta = (cor: number) => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.45, metalness: 0.1 })
  const capacete = new THREE.Group()
  const cupula = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), tinta(0x7c3aed))
  const aba = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.265, 0.028, 40), tinta(0x4c1d95))
  const friso = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.02, 12, 40, Math.PI), tinta(0xa78bfa))
  friso.rotation.y = Math.PI / 2
  capacete.add(cupula, aba, friso)
  capacete.position.set(0.03, 0.9, 0.05)
  capacete.rotation.set(0.12, 0, -0.2)
  boneco.raiz.add(capacete)
  boneco.raiz.updateMatrixWorld(true)
  boneco.raiz.getObjectByName('Head')?.attach(capacete)
}
