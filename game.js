// =====================================================================
// DESAFIO SUDOKU - Lógica do Jogo
// =====================================================================

// Lista das 5 fases com dificuldade crescente (Fases 1 a 3: 4x4 | Fases 4 e 5: 6x6)
const FASES = [
  {
    numero: 1,
    tamanho: 4,
    blocoLinhas: 2,
    blocoColunas: 2,
    inicial: [
      [1, 0, 3, 4],
      [3, 4, 0, 2],
      [2, 1, 4, 0],
      [0, 3, 2, 1]
    ],
    solucao: [
      [1, 2, 3, 4],
      [3, 4, 1, 2],
      [2, 1, 4, 3],
      [4, 3, 2, 1]
    ]
  },
  {
    numero: 2,
    tamanho: 4,
    blocoLinhas: 2,
    blocoColunas: 2,
    inicial: [
      [0, 2, 0, 1],
      [1, 0, 2, 4],
      [2, 1, 4, 0],
      [4, 0, 1, 2]
    ],
    solucao: [
      [3, 2, 4, 1],
      [1, 3, 2, 4],
      [2, 1, 4, 3],
      [4, 3, 1, 2]
    ]
  },
  {
    numero: 3,
    tamanho: 4,
    blocoLinhas: 2,
    blocoColunas: 2,
    inicial: [
      [0, 4, 0, 2],
      [2, 0, 4, 0],
      [0, 2, 0, 4],
      [4, 0, 2, 0]
    ],
    solucao: [
      [1, 4, 3, 2],
      [2, 3, 4, 1],
      [3, 2, 1, 4],
      [4, 1, 2, 3]
    ]
  },
  {
    numero: 4,
    tamanho: 6,
    blocoLinhas: 2,
    blocoColunas: 3,
    inicial: [
      [1, 0, 3, 4, 5, 0],
      [4, 5, 0, 1, 2, 3],
      [2, 3, 1, 0, 4, 5],
      [5, 0, 4, 2, 3, 1],
      [3, 1, 2, 5, 0, 4],
      [0, 4, 5, 3, 1, 2]
    ],
    solucao: [
      [1, 2, 3, 4, 5, 6],
      [4, 5, 6, 1, 2, 3],
      [2, 3, 1, 6, 4, 5],
      [5, 6, 4, 2, 3, 1],
      [3, 1, 2, 5, 6, 4],
      [6, 4, 5, 3, 1, 2]
    ]
  },
  {
    numero: 5,
    tamanho: 6,
    blocoLinhas: 2,
    blocoColunas: 3,
    inicial: [
      [0, 2, 0, 4, 0, 6],
      [4, 0, 6, 0, 2, 3],
      [2, 3, 0, 6, 4, 0],
      [0, 6, 4, 2, 0, 1],
      [3, 0, 2, 5, 6, 0],
      [6, 4, 0, 0, 1, 2]
    ],
    solucao: [
      [1, 2, 3, 4, 5, 6],
      [4, 5, 6, 1, 2, 3],
      [2, 3, 1, 6, 4, 5],
      [5, 6, 4, 2, 3, 1],
      [3, 1, 2, 5, 6, 4],
      [6, 4, 5, 3, 1, 2]
    ]
  }
];

// Variáveis de estado da partida
let indiceFaseAtual = 0;
let vidas = 3;
let pontos = 0;
let maximoPontos = 0;
let gradeAtual = [];
let celulaSelecionada = null; // Guarda { linha, coluna }
let tempoInicio = Date.now();
let jogoEncerrado = false;

// Elementos da tela
const elTabuleiro = document.getElementById("tabuleiro");
const elTeclado = document.getElementById("teclado-numerico");
const elTextoFase = document.getElementById("texto-fase");
const elTextoVidas = document.getElementById("texto-vidas");
const elTextoPontos = document.getElementById("texto-pontos");
const elFeedback = document.getElementById("mensagem-feedback");
const elTelaFinal = document.getElementById("tela-final");
const elTituloFinal = document.getElementById("titulo-final");
const elDescricaoFinal = document.getElementById("descricao-final");
const elPontosFinais = document.getElementById("pontos-f