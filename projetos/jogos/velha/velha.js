const LINHAS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6],
                [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
const tabuleiro = document.getElementById('tabuleiro')
const aviso = document.getElementById('aviso')
let casas = Array(9).fill('')

function vencedor(c) {
  for (const [a, b, d] of LINHAS)
    if (c[a] && c[a] === c[b] && c[a] === c[d]) return c[a]
  return c.includes('') ? null : 'empate'
}

function nota(c, vez) {
  const v = vencedor(c)
  if (v) return v === 'O' ? 1 : v === 'X' ? -1 : 0
  const notas = []
  for (let i = 0; i < 9; i++) {
    if (c[i]) continue
    c[i] = vez
    notas.push(nota(c, vez === 'O' ? 'X' : 'O'))
    c[i] = ''
  }
  return vez === 'O' ? Math.max(...notas) : Math.min(...notas)
}

function melhorJogada() {
  let melhor = -2, casa
  for (let i = 0; i < 9; i++) {
    if (casas[i]) continue
    casas[i] = 'O'
    const n = nota(casas, 'X')
    casas[i] = ''
    if (n > melhor) { melhor = n; casa = i }
  }
  return casa
}

function joga(i) {
  if (casas[i] || vencedor(casas)) return
  casas[i] = 'X'
  if (!vencedor(casas)) casas[melhorJogada()] = 'O'
  desenha()
}

function desenha() {
  tabuleiro.innerHTML = ''
  casas.forEach((c, i) => {
    const b = document.createElement('button')
    b.textContent = c
    b.onclick = () => joga(i)
    tabuleiro.append(b)
  })
  const v = vencedor(casas)
  aviso.textContent = v === 'empate' ? 'Empate!' : v ? 'Ganhei!' : 'Sua vez'
}

aviso.onclick = () => { casas = Array(9).fill(''); desenha() }
desenha()
