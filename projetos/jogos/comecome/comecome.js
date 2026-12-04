const MAPA = [
  '###################',
  '#........#........#',
  '#.##.###.#.###.##.#',
  '#.................#',
  '#.##.#.#####.#.##.#',
  '#....#...#...#....#',
  '#.##.###.#.###.##.#',
  '#.................#',
  '#.##.###.#.###.##.#',
  '#........#........#',
  '###################',
]
const T = 40
const tela = document.getElementById('tela')
const g = tela.getContext('2d')
tela.width = MAPA[0].length * T
tela.height = MAPA.length * T
const livre = (x, y) => MAPA[y][x] !== '#'
const TECLAS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }
let pac, fantasmas, bolinhas, fim

function comeca() {
  pac = { x: 9, y: 7, dx: 0, dy: 0, qx: 0, qy: 0 }
  fantasmas = [{ x: 1, y: 1, dx: 0, dy: 0, cor: '#ff4d4d', frente: 0 },
               { x: 17, y: 1, dx: 0, dy: 0, cor: '#ff9ad5', frente: 4 }]
  bolinhas = new Set()
  MAPA.forEach((linha, y) => [...linha].forEach((c, x) => c === '.' && bolinhas.add(x + ',' + y)))
  fim = ''
}

function andaPac() {
  if (livre(pac.x + pac.qx, pac.y + pac.qy)) { pac.dx = pac.qx; pac.dy = pac.qy }
  if (livre(pac.x + pac.dx, pac.y + pac.dy)) { pac.x += pac.dx; pac.y += pac.dy }
  bolinhas.delete(pac.x + ',' + pac.y)
}

function andaFantasma(f) {
  const alvoX = pac.x + pac.dx * f.frente, alvoY = pac.y + pac.dy * f.frente
  let perto = Infinity, vx = 0, vy = 0
  for (const [dx, dy] of Object.values(TECLAS)) {
    if (!livre(f.x + dx, f.y + dy)) continue
    if (dx === -f.dx && dy === -f.dy) continue
    const d = Math.hypot(f.x + dx - alvoX, f.y + dy - alvoY)
    if (d < perto) { perto = d; vx = dx; vy = dy }
  }
  f.dx = vx; f.dy = vy; f.x += vx; f.y += vy
}

const pegou = () => fantasmas.some((f) => f.x === pac.x && f.y === pac.y)

function passo() {
  if (fim) return
  andaPac()
  if (!pegou()) fantasmas.forEach(andaFantasma)
  if (pegou()) fim = 'Te peguei!'
  else if (!bolinhas.size) fim = 'Você ganhou!'
  desenha()
}

function desenha() {
  g.fillStyle = '#000'
  g.fillRect(0, 0, tela.width, tela.height)
  MAPA.forEach((linha, y) => [...linha].forEach((c, x) => {
    g.fillStyle = c === '#' ? '#2a3cff' : '#ffd9a8'
    if (c === '#') g.fillRect(x * T + 4, y * T + 4, T - 8, T - 8)
    else if (bolinhas.has(x + ',' + y)) g.fillRect(x * T + 17, y * T + 17, 6, 6)
  }))
  const a = Math.atan2(pac.dy, pac.dx), cx = pac.x * T + T / 2, cy = pac.y * T + T / 2
  g.fillStyle = '#ffe600'
  g.beginPath()
  g.moveTo(cx, cy)
  g.arc(cx, cy, 16, a + 0.6, a - 0.6)
  g.fill()
  for (const f of fantasmas) {
    g.fillStyle = f.cor
    g.beginPath()
    g.arc(f.x * T + 20, f.y * T + 18, 15, Math.PI, 0)
    g.rect(f.x * T + 5, f.y * T + 18, 30, 16)
    g.fill()
    g.fillStyle = '#fff'
    g.fillRect(f.x * T + 11, f.y * T + 12, 7, 9)
    g.fillRect(f.x * T + 22, f.y * T + 12, 7, 9)
  }
  g.fillStyle = '#fff'
  g.font = 'bold 44px sans-serif'
  g.textAlign = 'center'
  g.fillText(fim, tela.width / 2, tela.height / 2 + 14)
}

document.onkeydown = (e) => {
  if (fim) return comeca()
  if (TECLAS[e.key]) [pac.qx, pac.qy] = TECLAS[e.key]
}
comeca()
setInterval(passo, 160)
