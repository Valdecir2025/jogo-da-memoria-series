const cartas = document.querySelectorAll('.carta-serie');

let cartaVirada = false;
let bloquearTabuleiro = false;
let primeiraCarta, segundaCarta;

function virarCarta() {
  if (bloquearTabuleiro) return;
  if (this === primeiraCarta) return;

  this.classList.add('virar');

  if (!cartaVirada) {
    // Primeiro clique
    cartaVirada = true;
    primeiraCarta = this;
    return;
  }

  // Segundo clique
  segundaCarta = this;
  bloquearTabuleiro = true;

  verificarPar();
}

function verificarPar() {
  let deuMatch = primeiraCarta.dataset.serie === segundaCarta.dataset.serie;

  deuMatch ? desativarCartas() : desvirarCartas();
}

function desativarCartas() {
  primeiraCarta.removeEventListener('click', virarCarta);
  segundaCarta.removeEventListener('click', virarCarta);

  resetarTabuleiro();
}

function desvirarCartas() {
  setTimeout(() => {
    primeiraCarta.classList.remove('virar');
    segundaCarta.classList.remove('virar');

    resetarTabuleiro();
  }, 1200);
}

function resetarTabuleiro() {
  [cartaVirada, bloquearTabuleiro] = [false, false];
  [primeiraCarta, segundaCarta] = [null, null];
}

// Embaralha as cartas automaticamente ao carregar a página
(function embaralhar() {
  cartas.forEach(carta => {
    let posicaoAleatoria = Math.floor(Math.random() * 12);
    carta.style.order = posicaoAleatoria;
  });
})();

cartas.forEach(carta => carta.addEventListener('click', virarCarta));
