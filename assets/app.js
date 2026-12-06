/* ==========================================================================
 * Chapa 99 — Diálogo e Ação · Interatividade, Filtros e Busca Documental
 * 100% Client-Side (Zero backend externo / Zero rastreamento de terceiros)
 * ========================================================================== */

(function () {
  const cfg = window.CHAPA99_CONFIG;
  if (!cfg) return;

  // 1. Preenchimento automático de todos os links contextuais de WhatsApp
  document.querySelectorAll('[data-wa-origem]').forEach((el) => {
    const origem = el.getAttribute('data-wa-origem') || 'Site Oficial';
    const assunto = el.getAttribute('data-wa-assunto') || '';
    el.setAttribute('href', cfg.buildWaLink(origem, assunto));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  // 2. Ocultar botões de Instagram enquanto não houver URL confirmada
  document.querySelectorAll('[data-instagram-link]').forEach((el) => {
    if (cfg.instagramUrl) {
      el.setAttribute('href', cfg.instagramUrl);
      el.style.display = '';
    } else {
      el.style.display = 'none';
    }
  });

  // 3. Menu Mobile acessível
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // 4. Botão Copiar Link Oficial
  document.querySelectorAll('[data-copy-url]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy-url') || cfg.siteUrl;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Link copiado!';
        setTimeout(() => { btn.textContent = orig; }, 2200);
      } catch (_) {
        window.prompt('Copie o endereço oficial:', text);
      }
    });
  });

  // 5. Filtros de Segmentos, Cursos e Setores
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const filterCards = document.querySelectorAll('[data-filter-tags]');
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-filter-btn');
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        filterCards.forEach((card) => {
          const tags = (card.getAttribute('data-filter-tags') || '').split(',');
          const show = key === 'todos' || tags.includes(key);
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // 6. Base de Busca Documental (Carta à Comunidade + Edital nº 02/CRM/UNIR/2026)
  const DOC_INDEX = [
    {
      titulo: 'Calendário e Horário da Votação Online (SiE)',
      fonte: 'Edital nº 02/CRM/UNIR/2026 + Retificação 01 + Comunicado nº 14',
      trecho: 'A consulta à comunidade ocorre na terça-feira, 08/12/2026, das 09h às 21h (horário de Rondônia), pelo Sistema Integrado de Eleições (SiE) em sistemas.unir.br/eleicao. A campanha encerra-se na segunda-feira, 07/12/2026, e o resultado preliminar sai em 09/12/2026.',
      tags: 'votacao votar data horario 08/12 sie sistema eleicao calendario edital',
      link: 'como-votar-e-documentos.html'
    },
    {
      titulo: 'Paridade de Votos (1/3 Docentes, 1/3 TAEs, 1/3 Discentes)',
      fonte: 'Edital nº 02/CRM/UNIR/2026 · Regras da Consulta',
      trecho: 'A votação adota ponderação paritária entre os três segmentos da comunidade acadêmica do Campus de Rolim de Moura: 1/3 Docentes efetivos, 1/3 Técnicos-Administrativos em Educação (TAEs) efetivos e 1/3 Discentes regularmente matriculados.',
      tags: 'paridade peso voto docente tae tecnico discente estudante segmento',
      link: 'como-votar-e-documentos.html'
    },
    {
      titulo: 'Restaurante Universitário (RU) — Conclusão da Obra',
      fonte: 'Carta à Comunidade · Eixo 4 (Infraestrutura) + Vídeo Oficial',
      trecho: 'Articulação junto à Reitoria, Governo Federal e parlamentares para concluir as obras já iniciadas no Campus, com destaque prioritário para o Restaurante Universitário (RU), garantindo assistência estudantil e permanência.',
      tags: 'ru restaurante universitario obra alimentacao permanencia estudantil infraestrutura',
      link: 'propostas.html#eixo-4'
    },
    {
      titulo: 'Fazenda Experimental (Km 15) — Reestruturação',
      fonte: 'Carta à Comunidade · Eixo 3 e Eixo 4 + Vídeo Oficial',
      trecho: 'Reestruturação contínua da Fazenda Experimental (Km 15), com apoio às aulas práticas, pesquisa de campo, extensão rural e atendimento integrado aos cursos de Agronomia, Engenharia Florestal, Medicina Veterinária e Pós-Graduação.',
      tags: 'fazenda experimental km 15 escola agronomia florestal veterinaria aulas praticas',
      link: 'propostas.html#eixo-4'
    },
    {
      titulo: 'Clínica Escola Veterinária (CEV–UNIR) e Residência Remunerada',
      fonte: 'Carta à Comunidade · Eixo 3 e Eixo 4 + Trajetória Prof. Ivan',
      trecho: 'Articulação de parcerias públicas e privadas para equipar continuamente a Clínica Escola Veterinária (CEV–UNIR), recentemente inaugurada, e fortalecer o programa de residência/aprimoramento remunerado, pesquisa e extensão na Zona da Mata.',
      tags: 'clinica escola veterinaria cev residencia remunerada aprimoramento parcerias',
      link: 'propostas.html#eixo-4'
    },
    {
      titulo: 'Prédio de Agronomia, Auditórios, Centro de Vivência e Casa do Estudante',
      fonte: 'Carta à Comunidade · Eixo 4 (Infraestrutura e Expansão)',
      trecho: 'Compromisso com novas estruturas para os cursos do campus, incluindo o Prédio de Agronomia, Auditório da Biblioteca Setorial, Auditório de Eventos, Centro de Vivência, laboratórios e apoio à Casa do Estudante da Educação do Campo.',
      tags: 'agronomia auditorio biblioteca centro vivencia casa estudante educacao campo laboratorios',
      link: 'propostas.html#eixo-4'
    },
    {
      titulo: 'Transparência Ativa e Informe Periódico de Gestão',
      fonte: 'Carta à Comunidade · Eixo 1 (Gestão Democrática e Transparente)',
      trecho: 'Criação de um informe periódico aberto a discentes, TAEs e docentes, detalhando decisões, orçamento, obras, reuniões de colegiados e demandas encaminhadas à Reitoria, assegurando diálogo permanente.',
      tags: 'transparencia informe periodico comunicacao gestao democratica conselho orcamento',
      link: 'propostas.html#eixo-1'
    },
    {
      titulo: 'Valorização de Servidores, Fluxos (SERCA/CADM), Saúde e Reposição EBTT',
      fonte: 'Carta à Comunidade · Eixo 2 (Valorização das Pessoas e Fluxos)',
      trecho: 'Melhoria dos fluxos administrativos (incluindo SERCA e CADM), capacitação profissional contínua, ações de saúde física e mental para docentes e TAEs e defesa da reposição do quadro de docentes e servidores (incluindo EBTTs).',
      tags: 'servidores tae docente saude mental capacitacao serca cadm ebtt reposicao fluxos',
      link: 'propostas.html#eixo-2'
    },
    {
      titulo: 'Pós-Graduação (PGCA e PPGAA) e Fortalecimento da Pesquisa',
      fonte: 'Carta à Comunidade · Trajetória Prof.ª Sylviane e Eixo 3',
      trecho: 'Apoio estratégico aos programas Stricto Sensu do Campus — PGCA (Programa de Pós-Graduação em Ciências Ambientais, que avançou de conceito CAPES 3 para 4 durante a coordenação da Prof.ª Sylviane entre 2021 e 2025) e PPGAA (Agroecossistemas Amazônicos).',
      tags: 'pos graduacao pgca ppgaa capes pesquisa extensao mestrado ciencias ambientais',
      link: 'trajetorias.html'
    },
    {
      titulo: '6 Cursos de Graduação do Campus Rolim de Moura',
      fonte: 'Carta à Comunidade · Compromisso com Todo o Campus',
      trecho: 'Gestão inclusiva que atende todos os cursos do Campus: Engenharia Florestal, Medicina Veterinária, Agronomia, Pedagogia, História e Educação do Campo — respeitando as especificidades acadêmicas e estruturais de cada departamento.',
      tags: 'cursos graduacao engenharia florestal medicina veterinaria agronomia pedagogia historia educacao campo',
      link: 'propostas.html#cursos'
    },
    {
      titulo: 'Conformidade Legal da Divulgação (Art. 12 e Art. 13)',
      fonte: 'Edital nº 02/CRM/UNIR/2026',
      trecho: 'Este portal é mantido sob responsabilidade dos integrantes da Chapa 99 (Art. 13), sem financiamento ou patrocínio de pessoa jurídica (Art. 12 II) e sem uso de páginas, e-mails institucionais ou perfis oficiais da UNIR (Art. 12 IV).',
      tags: 'edital legalidade art 12 art 13 cnpj email unir regra campanha transparencia',
      link: 'como-votar-e-documentos.html#conformidade'
    }
  ];

  const searchInput = document.getElementById('doc-search-input');
  const resultsBox = document.getElementById('doc-search-results');

  function renderResults(query) {
    if (!resultsBox) return;
    const q = (query || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const items = !q
      ? DOC_INDEX.slice(0, 4)
      : DOC_INDEX.filter((item) => {
          const hay = (item.titulo + ' ' + item.fonte + ' ' + item.trecho + ' ' + item.tags)
            .toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          return q.split(/\s+/).every((word) => hay.includes(word));
        });

    if (!items.length) {
      resultsBox.innerHTML =
        '<div class="result-item">' +
        '<h4>Nenhum trecho exato encontrado para "' + query.replace(/</g, '&lt;') + '"</h4>' +
        '<p>Envie essa pergunta diretamente para a Chapa 99 no WhatsApp para dialogarmos sobre esse tema:</p>' +
        '<p style="margin-top:.6rem"><a class="btn btn-wa btn-sm" target="_blank" rel="noopener noreferrer" href="' +
        cfg.buildWaLink('Busca Documental', 'Pergunta sobre: ' + query) +
        '">Perguntar no WhatsApp (69) 98449-8696</a></p></div>';
      return;
    }

    resultsBox.innerHTML = items.map((it) => (
      '<article class="result-item">' +
      '<div class="result-source">' + it.fonte + '</div>' +
      '<h4>' + it.titulo + '</h4>' +
      '<p>' + it.trecho + '</p>' +
      '<div style="margin-top:.65rem;display:flex;flex-wrap:wrap;gap:.5rem">' +
      '<a class="btn btn-outline btn-sm" href="' + it.link + '">Ver detalhes na página</a>' +
      '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener noreferrer" href="' +
      cfg.buildWaLink('Busca Documental', it.titulo) + '">Dialogar no WhatsApp</a>' +
      '</div></article>'
    )).join('');
  }

  if (searchInput && resultsBox) {
    renderResults('');
    searchInput.addEventListener('input', (e) => renderResults(e.target.value));
    document.querySelectorAll('[data-quick-query]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const val = chip.getAttribute('data-quick-query') || '';
        searchInput.value = val;
        renderResults(val);
      });
    });
  }
})();
