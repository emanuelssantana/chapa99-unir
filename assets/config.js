/* ==========================================================================
 * Chapa 99 — Diálogo e Ação (UNIR Campus Rolim de Moura)
 * Configuração centralizada do website institucional de divulgação de chapa
 * Conforme Edital nº 02/CRM/UNIR/2026 (Art. 12 e Art. 13)
 * ========================================================================== */

window.CHAPA99_CONFIG = {
  chapaNumero: '99',
  chapaNome: 'Chapa 99 — Diálogo e Ação',
  chapaSubtitulo: 'Gestão Participativa e Transparente · UNIR Campus Rolim de Moura',
  siteUrl: 'https://chapa99-unir.pages.dev',
  whatsappNumero: '5569984498696',
  whatsappExibicao: '(69) 98449-8696',
  sieUrl: 'https://sistemas.unir.br/eleicao/pages/login.xhtml',
  unirEditalUrl: 'https://rolimdemoura.unir.br/pagina/exibir/30661',
  instagramUrl: '', // Preencher apenas quando o perfil oficial da Chapa 99 estiver confirmado
  calendario: {
    encerramentoCampanha: '07/12/2026 (segunda-feira)',
    diaVotacao: '08/12/2026 (terça-feira)',
    horarioVotacao: '09h às 21h (horário de Rondônia)',
    resultadoPreliminar: '09/12/2026'
  },
  buildWaLink: function (origem, assunto) {
    const base = 'https://wa.me/' + this.whatsappNumero + '?text=';
    const msg =
      'Olá, Chapa 99 (Diálogo e Ação — UNIR Rolim de Moura)! ' +
      'Vim pelo site oficial [' + origem + ']' +
      (assunto ? ' sobre: ' + assunto : '') +
      '. Gostaria de dialogar e tirar uma dúvida / enviar uma sugestão.';
    return base + encodeURIComponent(msg);
  }
};
