// =====================================================================
// DESAFIO SUDOKU - Logica do Jogo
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

// Variaveis de estado da partida
let indiceFaseAtual = 0;
let vidas = 3;
let pontos = 0;
let maximoPontos = 0;
let gradeAtual = [];
let celulaSelecionada = null;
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
const elPontosFinais = document.getElementById("pontos-finais");
const btnTema = document.getElementById("btn-tema");
const btnReiniciar = document.getElementById("btn-reiniciar");

// Calcula a pontuacao maxima possivel somando todos os espacos vazios das 5 fases
function calcularPontuacaoMaxima() {
  let totalEspacos = 0;
  for (let i = 0; i < FASES.length; i++) {
    const fase = FASES[i];
    for (let l = 0; l < fase.tamanho; l++) {
      for (let c = 0; c < fase.tamanho; c++) {
        if (fase.inicial[l][c] === 0) {
          totalEspacos++;
        }
      }
    }
  }
  return totalEspacos * 10 + FASES.length * 20;
}

// Inicia ou reinicia o jogo do zero
function iniciarJogo() {
  indiceFaseAtual = 0;
  vidas = 3;
  pontos = 0;
  maximoPontos = calcularPontuacaoMaxima();
  tempoInicio = Date.now();
  jogoEncerrado = false;

  elTelaFinal.classList.add("oculto");
  elTabuleiro.parentElement.classList.remove("oculto");
  elTeclado.classList.remove("oculto");
  elFeedback.classList.remove("oculto");

  atualizarPainelStatus();
  carregarFase(indiceFaseAtual);
  notificarAlturaPortal();
}

// Carrega uma fase especifica na tela
function carregarFase(indice) {
  const fase = FASES[indice];
  celulaSelecionada = null;

  gradeAtual = [];
  for (let l = 0; l < fase.tamanho; l++) {
    gradeAtual.push(fase.inicial[l].slice());
  }

  atualizarPainelStatus();
  desenharTabuleiro(fase);
  desenharTeclado(fase.tamanho);
  mostrarMensagem(
    "Fase " + fase.numero + " (" + fase.tamanho + "x" + fase.tamanho + "): toque em um quadrado vazio e escolha um numero de 1 a " + fase.tamanho + ".",
    "neutro"
  );
  notificarAlturaPortal();
}

// Cria os quadradinhos do tabuleiro na tela
function desenharTabuleiro(fase) {
  elTabuleiro.innerHTML = "";
  elTabuleiro.style.gridTemplateColumns = "repeat(" + fase.tamanho + ", 1fr)";

  for (let l = 0; l < fase.tamanho; l++) {
    for (let c = 0; c < fase.tamanho; c++) {
      const botaoCelula = document.createElement("button");
      botaoCelula.type = "button";
      botaoCelula.className = "celula";
      botaoCelula.dataset.linha = l;
      botaoCelula.dataset.coluna = c;

      if ((c + 1) % fase.blocoColunas === 0 && c < fase.tamanho - 1) {
        botaoCelula.classList.add("borda-direita-forte");
      }
      if ((l + 1) % fase.blocoLinhas === 0 && l < fase.tamanho - 1) {
        botaoCelula.classList.add("borda-baixo-forte");
      }

      const valorInicial = fase.inicial[l][c];
      if (valorInicial !== 0) {
        botaoCelula.textContent = valorInicial;
        botaoCelula.classList.add("fixa");
        botaoCelula.setAttribute("aria-label", "Linha " + (l + 1) + ", coluna " + (c + 1) + ", numero fixo " + valorInicial);
      } else {
        botaoCelula.setAttribute("aria-label", "Linha " + (l + 1) + ", coluna " + (c + 1) + ", vazio");
        botaoCelula.addEventListener("click", function () {
          selecionarCelula(l, c);
        });
      }

      elTabuleiro.appendChild(botaoCelula);
    }
  }
}

// Cria os botoes numericos de 1 ate o tamanho do tabuleiro (4 ou 6)
function desenharTeclado(tamanho) {
  elTeclado.innerHTML = "";
  for (let num = 1; num <= tamanho; num++) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-numero";
    botao.textContent = num;
    botao.setAttribute("aria-label", "Escolher numero " + num);
    botao.addEventListener("click", function () {
      tentarNumero(num);
    });
    elTeclado.appendChild(botao);
  }
}

// Marca o quadrado vazio clicado pelo jogador
function selecionarCelula(linha, coluna) {
  if (jogoEncerrado) return;

  if (gradeAtual[linha][coluna] !== 0) {
    mostrarMensagem("Esse quadrado ja esta preenchido! Escolha outro espaco vazio.", "neutro");
    return;
  }

  celulaSelecionada = { linha: linha, coluna: coluna };

  const todasCelulas = elTabuleiro.querySelectorAll(".celula");
  for (let i = 0; i < todasCelulas.length; i++) {
    const cel = todasCelulas[i];
    const l = Number(cel.dataset.linha);
    const c = Number(cel.dataset.coluna);
    if (l === linha && c === coluna) {
      cel.classList.add("selecionada");
    } else {
      cel.classList.remove("selecionada");
    }
  }

  mostrarMensagem("Quadrado selecionado (Linha " + (linha + 1) + ", Coluna " + (coluna + 1) + "). Escolha o numero abaixo!", "neutro");
}

// Verifica se o numero escolhido pelo jogador esta certo ou errado
function tentarNumero(numeroEscolhido) {
  if (jogoEncerrado) return;

  if (!celulaSelecionada) {
    mostrarMensagem("Primeiro toque em um quadrado vazio do tabuleiro!", "erro");
    return;
  }

  const linha = celulaSelecionada.linha;
  const coluna = celulaSelecionada.coluna;
  const fase = FASES[indiceFaseAtual];
  const numeroCorreto = fase.solucao[linha][coluna];

  if (numeroEscolhido === numeroCorreto) {
    gradeAtual[linha][coluna] = numeroEscolhido;
    pontos += 10;
    atualizarPainelStatus();

    const celulaDOM = obterElementoCelula(linha, coluna);
    celulaDOM.textContent = numeroEscolhido;
    celulaDOM.classList.remove("selecionada");
    celulaDOM.classList.add("preenchida");
    celulaDOM.setAttribute("aria-label", "Linha " + (linha + 1) + ", coluna " + (coluna + 1) + ", preenchido com " + numeroEscolhido);

    celulaSelecionada = null;
    mostrarMensagem(
      "Muito bem! O " + numeroEscolhido + " nao se repete na linha " + (linha + 1) + ", na coluna " + (coluna + 1) + " nem neste bloco.",
      "acerto"
    );

    verificarFimDaFase();
  } else {
    vidas -= 1;
    atualizarPainelStatus();
    const motivo = descobrirMotivoErro(fase, linha, coluna, numeroEscolhido);

    if (vidas <= 0) {
      encerrarJogo(false, "Voce perdeu todas as vidas. " + motivo);
    } else {
      mostrarMensagem(motivo + " Voce perdeu 1 vida.", "erro");
    }
  }
}

// Explica de forma educativa por que o numero nao cabe naquela posicao
function descobrirMotivoErro(fase, linha, coluna, numero) {
  for (let c = 0; c < fase.tamanho; c++) {
    if (gradeAtual[linha][c] === numero) {
      return "O numero " + numero + " ja aparece na linha " + (linha + 1) + ".";
    }
  }

  for (let l = 0; l < fase.tamanho; l++) {
    if (gradeAtual[l][coluna] === numero) {
      return "O numero " + numero + " ja aparece na coluna " + (coluna + 1) + ".";
    }
  }

  const inicioLinhaBloco = Math.floor(linha / fase.blocoLinhas) * fase.blocoLinhas;
  const inicioColunaBloco = Math.floor(coluna / fase.blocoColunas) * fase.blocoColunas;

  for (let l = inicioLinhaBloco; l < inicioLinhaBloco + fase.blocoLinhas; l++) {
    for (let c = inicioColunaBloco; c < inicioColunaBloco + fase.blocoColunas; c++) {
      if (gradeAtual[l][c] === numero) {
        return "O numero " + numero + " ja esta dentro deste mesmo bloco.";
      }
    }
  }

  return "Se colocar o " + numero + " ai, vai faltar espaco para outros numeros depois.";
}

// Verifica se todos os espacos da fase atual foram preenchidos
function verificarFimDaFase() {
  const fase = FASES[indiceFaseAtual];
  for (let l = 0; l < fase.tamanho; l++) {
    for (let c = 0; c < fase.tamanho; c++) {
      if (gradeAtual[l][c] === 0) {
        return;
      }
    }
  }

  pontos += 20;
  atualizarPainelStatus();

  if (indiceFaseAtual + 1 < FASES.length) {
    indiceFaseAtual++;
    mostrarMensagem("Fase concluida! +20 pontos de bonus. Preparando proxima fase...", "acerto");
    setTimeout(function () {
      if (!jogoEncerrado) {
        carregarFase(indiceFaseAtual);
      }
    }, 1200);
  } else {
    encerrarJogo(true, "Parabens! Voce completou todas as 5 fases do Desafio Sudoku!");
  }
}

// Finaliza a partida (vitoria ou derrota) e avisa o portal
function encerrarJogo(venceu, mensagemFinal) {
  jogoEncerrado = true;
  const tempoEmMs = Date.now() - tempoInicio;

  elTabuleiro.parentElement.classList.add("oculto");
  elTeclado.classList.add("oculto");
  elFeedback.classList.add("oculto");
  elTelaFinal.classList.remove("oculto");

  elTituloFinal.textContent = venceu ? "Vitoria!" : "Fim de Jogo!";
  elDescricaoFinal.textContent = mensagemFinal;
  elPontosFinais.textContent = pontos + " de " + maximoPontos;

  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: maximoPontos,
      timeMs: tempoEmMs,
      detail: { jogo: "desafio-sudoku" }
    },
    "*"
  );

  notificarAlturaPortal();
}

// Atualiza textos de fase, vidas e pontos
function atualizarPainelStatus() {
  elTextoFase.textContent = (indiceFaseAtual + 1) + " de " + FASES.length;
  elTextoVidas.textContent = vidas > 0 ? vidas + " / 3" : "0 / 3";
  elTextoVidas.setAttribute("aria-label", vidas + " vidas restantes");
  elTextoPontos.textContent = pontos;
}

// Exibe mensagem colorida (neutra, acerto ou erro)
function mostrarMensagem(texto, tipo) {
  elFeedback.textContent = texto;
  elFeedback.className = "feedback " + tipo;
  notificarAlturaPortal();
}

// Busca o botao de uma celula especifica no HTML
function obterElementoCelula(linha, coluna) {
  return elTabuleiro.querySelector('.celula[data-linha="' + linha + '"][data-coluna="' + coluna + '"]');
}

// Alterna entre tema claro e escuro
function aplicarTema(tema) {
  if (tema === "escuro" || tema === "dark") {
    document.documentElement.setAttribute("data-tema", "escuro");
    btnTema.textContent = "Tema Claro";
  } else {
    document.documentElement.removeAttribute("data-tema");
    btnTema.textContent = "Tema Escuro";
  }
  notificarAlturaPortal();
}

btnTema.addEventListener("click", function () {
  const estaEscuro = document.documentElement.getAttribute("data-tema") === "escuro";
  aplicarTema(estaEscuro ? "claro" : "escuro");
});

btnReiniciar.addEventListener("click", iniciarJogo);

// =====================================================================
// Comunicacao com o portal (Contrato vrgame)
// =====================================================================

function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", function (evento) {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    aplicarTema(dados.theme || dados.tema);
  } else if (dados.type === "vrgame:fullscreen") {
    notificarAlturaPortal();
  }
});

window.addEventListener("resize", notificarAlturaPortal);

// Inicia o jogo ao carregar a pagina e avisa o portal que esta pronto
window.addEventListener("DOMContentLoaded", function () {
  iniciarJogo();
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
});