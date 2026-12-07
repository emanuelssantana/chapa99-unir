/*
 * Player sequencial da Chapa 99: vídeo 02 → vídeo 03 (como votar) → vídeo oficial.
 * O navegador só libera o som depois de um toque, clique ou tecla do usuário.
 * Sem essa liberação, o vídeo começa mudo e o som entra no primeiro toque/clique/tecla.
 */
(function () {
  'use strict';

  var SEQUENCIA = [
    { titulo: 'Vídeo 02 — Proposta da Chapa 99', src: 'assets/media/chapa99-video02-9x16-web.mp4', poster: 'assets/media/poster-video02.jpg' },
    { titulo: 'Vídeo 03 — Como votar no SiE', src: 'assets/media/chapa99-video03-como-votar-web.mp4', poster: 'assets/media/poster-video03.jpg' },
    { titulo: 'Vídeo oficial da Chapa 99', src: 'assets/media/chapa99-video1.mp4', poster: 'assets/img/banner-chapa99-oficial.jpg', legenda: 'assets/media/chapa99-video1-propostas.vtt' }
  ];
  var GESTOS = ['pointerdown', 'touchend', 'keydown', 'click'];

  var raiz = document.getElementById('player-chapa99');
  if (!raiz) { return; }
  var video = raiz.querySelector('video');
  var estado = document.getElementById('player-chapa99-estado');
  var botaoSom = raiz.querySelector('[data-player-som]');
  var botaoReiniciar = raiz.querySelector('[data-player-reiniciar]');
  var botoesEtapa = raiz.querySelectorAll('[data-player-etapa]');
  var atual = 0;
  var somBloqueado = false;

  function rotulo() {
    return SEQUENCIA[atual].titulo + ' (' + (atual + 1) + ' de ' + SEQUENCIA.length + ')';
  }

  function mostrarEstado(msg) {
    if (estado) { estado.textContent = msg; }
  }

  function marcarEtapa(i) {
    for (var k = 0; k < botoesEtapa.length; k++) {
      var ativa = Number(botoesEtapa[k].getAttribute('data-player-etapa')) === i;
      botoesEtapa[k].classList.toggle('is-active', ativa);
      botoesEtapa[k].setAttribute('aria-pressed', ativa ? 'true' : 'false');
    }
  }

  function ouvirGesto() {
    for (var k = 0; k < GESTOS.length; k++) { document.addEventListener(GESTOS[k], aoGesto, true); }
  }

  function pararOuvirGesto() {
    for (var k = 0; k < GESTOS.length; k++) { document.removeEventListener(GESTOS[k], aoGesto, true); }
  }

  function aoGesto() {
    pararOuvirGesto();
    if (somBloqueado) { ativarSom(); }
  }

  function ativarSom() {
    somBloqueado = false;
    video.muted = false;
    video.volume = 1;
    if (botaoSom) { botaoSom.hidden = true; }
    var p = video.play();
    if (p && p.catch) { p.catch(function () {}); }
    mostrarEstado('Som ativado · ' + rotulo());
  }

  function tocar() {
    var p = video.play();
    if (!p || !p.catch) { return; }
    p.catch(function (erro) {
      if (!erro || erro.name !== 'NotAllowedError') { return; }
      // O navegador bloqueou o som: toca mudo e espera o primeiro toque, clique ou tecla.
      somBloqueado = true;
      video.muted = true;
      if (botaoSom) { botaoSom.hidden = false; }
      ouvirGesto();
      mostrarEstado(rotulo() + ' · tocando sem som: toque na tela ou clique em “Ativar som”');
      var mudo = video.play();
      if (mudo && mudo.catch) { mudo.catch(function () {}); }
    });
  }

  function carregar(i) {
    atual = i;
    var item = SEQUENCIA[i];
    var antigas = video.querySelectorAll('track');
    for (var k = 0; k < antigas.length; k++) { video.removeChild(antigas[k]); }
    if (item.legenda) {
      var trilha = document.createElement('track');
      trilha.kind = 'subtitles';
      trilha.src = item.legenda;
      trilha.srclang = 'pt';
      trilha.label = 'Português';
      trilha.default = true;
      video.appendChild(trilha);
    }
    video.poster = item.poster;
    video.src = item.src;
    if (botaoReiniciar) { botaoReiniciar.hidden = true; }
    marcarEtapa(i);
    mostrarEstado(rotulo() + (somBloqueado ? ' · toque na tela para ouvir' : ''));
    tocar();
  }

  video.addEventListener('ended', function () {
    if (atual < SEQUENCIA.length - 1) { carregar(atual + 1); return; }
    if (botaoReiniciar) { botaoReiniciar.hidden = false; }
    mostrarEstado('Sequência concluída. Use “Assistir de novo” para rever.');
  });

  if (botaoSom) { botaoSom.addEventListener('click', ativarSom); }
  if (botaoReiniciar) { botaoReiniciar.addEventListener('click', function () { carregar(0); }); }
  for (var n = 0; n < botoesEtapa.length; n++) {
    botoesEtapa[n].addEventListener('click', function (ev) {
      carregar(Number(ev.currentTarget.getAttribute('data-player-etapa')));
    });
  }

  video.muted = false;
  carregar(0);
})();
