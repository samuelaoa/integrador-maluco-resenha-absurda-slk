// layout.js — cabeçalho e rodapé compartilhados (preenche #cabecalho e #rodape).
(function () {
  'use strict';

  const pagina = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const sessao = lerSessao();

  function lerSessao() {
    try {
      return JSON.parse(sessionStorage.getItem('cinepoca-sessao'));
    } catch (erro) {
      return null;
    }
  }

  function el(tag, classe, texto) {
    const no = document.createElement(tag);
    if (classe) no.className = classe;
    if (texto !== undefined) no.textContent = texto;
    return no;
  }

  function criarLogo() {
    const link = el('a', 'logo');
    link.href = 'catalogo.html';
    link.setAttribute('aria-label', 'CinePoca — início');
    link.innerHTML =
      '<svg class="logo-icone" viewBox="0 0 56 40" aria-hidden="true" focusable="false">' +
      '<polygon points="4,4 26,20 4,36" fill="#ff3038" /><polygon points="30,4 52,20 30,36" fill="#ff3038" /></svg>' +
      '<span class="logo-texto"><span class="logo-cine">CINE</span><span class="logo-poca">POCA</span></span>';
    return link;
  }

  function criarCabecalho() {
    const links = [
      ['catalogo.html', 'Catálogo', ['catalogo.html', 'filme.html']],
      ['elenco.html', 'Elenco', ['elenco.html']]
    ];
    if (sessao && sessao.perfil === 'produtor' || pagina === 'produtor.html') {
      links.push(['produtor.html', 'Painel do produtor', ['produtor.html']]);
    }

    const cabecalho = el('header', 'site-header');
    const interno = el('div', 'container header-inner');

    const botao = el('button', 'menu-toggle');
    botao.type = 'button';
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-controls', 'menu-principal');
    botao.setAttribute('aria-label', 'Abrir menu');
    botao.append(el('span'), el('span'), el('span'));

    const menu = el('div', 'menu');
    menu.id = 'menu-principal';
    const nav = el('nav', 'menu-links');
    nav.setAttribute('aria-label', 'Navegação principal');
    links.forEach(function (item) {
      const a = el('a', '', item[1]);
      a.href = item[0];
      if (item[2].indexOf(pagina) !== -1) {
        a.classList.add('ativo');
        a.setAttribute('aria-current', 'page');
      }
      nav.appendChild(a);
    });
    const sair = el('a', '', 'Sair');
    sair.href = 'Login.html?modo=login';
    sair.addEventListener('click', function () {
      try { sessionStorage.removeItem('cinepoca-sessao'); } catch (erro) { /* sem sessão para limpar */ }
    });
    nav.appendChild(sair);
    menu.appendChild(nav);

    if (sessao && sessao.nome) {
      const usuario = el('div', 'menu-usuario');
      const chip = el('span', 'usuario-chip');
      const avatar = el('span', 'usuario-avatar', sessao.nome.charAt(0).toUpperCase());
      avatar.setAttribute('aria-hidden', 'true');
      const nome = el('span', 'usuario-nome', sessao.nome);
      chip.append(avatar, nome);
      const perfil = el('span', 'usuario-perfil' + (sessao.perfil === 'produtor' ? ' perfil-produtor' : ''), sessao.perfil);
      usuario.append(chip, perfil);
      menu.appendChild(usuario);
    }

    botao.addEventListener('click', function () {
      const aberto = menu.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', String(aberto));
      botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });

    interno.append(criarLogo(), botao, menu);
    cabecalho.appendChild(interno);
    return cabecalho;
  }

  function criarRodape() {
    const rodape = el('footer', 'rodape');
    const interno = el('div', 'container rodape-inner');
    const texto = el('span', '', '© CinePoca — catálogo demonstrativo, sem banco de dados.');
    const voltar = el('a', '', 'Voltar ao login');
    voltar.href = 'Login.html?modo=login';
    interno.append(texto, voltar);
    rodape.appendChild(interno);
    return rodape;
  }

  const ondeCabecalho = document.getElementById('cabecalho');
  if (ondeCabecalho) ondeCabecalho.replaceWith(criarCabecalho());
  const ondeRodape = document.getElementById('rodape');
  if (ondeRodape) ondeRodape.replaceWith(criarRodape());
})();
