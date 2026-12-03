// Filmes e pessoas vêm de dados.js (FILMES e PESSOAS). Aqui só fica a tela.
const parametrosElenco = new URLSearchParams(window.location.search);
const idPessoa = parametrosElenco.get('id');
const filmeSelecionado = parametrosElenco.get('filme');
const vistaIndice = document.getElementById('vista-indice');
const vistaPessoa = document.getElementById('vista-pessoa');
const vistaFilme = document.getElementById('vista-filme');
const naoEncontrado = document.getElementById('nao-encontrado');
const migalhas = document.getElementById('migalhas');

function criarCartaoPessoa(pessoa, papel) {
  const cartao = document.createElement('a');
  cartao.className = 'card-pessoa';
  cartao.href = 'elenco.html?id=' + encodeURIComponent(pessoa.id);
  const avatar = document.createElement('span');
  avatar.className = 'elenco-avatar';
  avatar.setAttribute('aria-hidden', 'true');
  if (pessoa.foto) {
    avatar.style.backgroundImage = 'url("' + pessoa.foto.replace(/"/g, '%22') + '")';
    avatar.style.backgroundSize = 'cover';
    avatar.style.backgroundPosition = 'center';
  } else {
    avatar.textContent = pessoa.nome.charAt(0);
  }
  const info = document.createElement('span');
  info.className = 'card-pessoa-info';
  const nome = document.createElement('strong');
  nome.textContent = pessoa.nome;
  const funcao = document.createElement('span');
  funcao.className = 'papel';
  funcao.textContent = papel || pessoa.funcao;
  info.append(nome, funcao);
  cartao.append(avatar, info);
  return cartao;
}

function definirMigalhas(itens) {
  migalhas.replaceChildren();
  const catalogo = document.createElement('a');
  catalogo.href = 'catalogo.html';
  catalogo.textContent = 'Catálogo';
  migalhas.appendChild(catalogo);
  itens.forEach(function (item) {
    const separador = document.createElement('span');
    separador.setAttribute('aria-hidden', 'true');
    separador.textContent = '›';
    const texto = document.createElement('span');
    texto.textContent = item;
    migalhas.append(separador, texto);
  });
}

function mostrarIndice() {
  vistaIndice.classList.remove('oculto');
  document.title = 'Elenco e direção — CinePoca';
  definirMigalhas(['Elenco e direção']);
  const grade = document.getElementById('grid-indice');
  // Só aparecem pessoas que têm pelo menos um filme no catálogo atual.
  Object.keys(PESSOAS).forEach(function (id) {
    if (filmografiaDe(id).length === 0) return;
    const pessoa = pessoaPorId(id);
    const cartao = criarCartaoPessoa(pessoa);
    cartao.dataset.funcao = pessoa.funcao === 'Direção' ? 'diretores' : 'atores';
    cartao.dataset.nome = pessoa.nome;
    grade.appendChild(cartao);
  });

  const campoBusca = document.getElementById('busca-elenco');
  const statusBusca = document.getElementById('busca-elenco-status');
  const vazio = textoVazio('Nenhuma pessoa encontrada com esse filtro.');
  vazio.hidden = true;
  grade.after(vazio);
  let filtroAtivo = 'todos';

  // Combina o filtro por função com o texto digitado (sem diferenciar acento ou maiúscula).
  function aplicarFiltros() {
    const texto = normalizar(campoBusca.value.trim());
    let visiveis = 0;
    grade.querySelectorAll('.card-pessoa').forEach(function (cartao) {
      const funcaoCerta = filtroAtivo === 'todos' || cartao.dataset.funcao === filtroAtivo;
      const nomeCerto = normalizar(cartao.dataset.nome).includes(texto);
      cartao.hidden = !(funcaoCerta && nomeCerto);
      if (!cartao.hidden) visiveis += 1;
    });
    vazio.hidden = visiveis > 0;
    statusBusca.textContent = visiveis + (visiveis === 1 ? ' pessoa encontrada.' : ' pessoas encontradas.');
  }

  campoBusca.addEventListener('input', aplicarFiltros);
  document.getElementById('filtros-elenco').addEventListener('click', function (evento) {
    const botao = evento.target.closest('button[data-filtro]');
    if (!botao) return;
    filtroAtivo = botao.dataset.filtro;
    document.querySelectorAll('#filtros-elenco button').forEach(function (item) {
      const ativo = item === botao;
      item.classList.toggle('ativo', ativo);
      item.setAttribute('aria-pressed', String(ativo));
    });
    aplicarFiltros();
  });
  aplicarFiltros();
}

// Tira acento e maiúscula: "joao" encontra "João".
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function criarCartaoFilme(filme, papel) {
  const cartao = document.createElement('a');
  cartao.className = 'card-filme';
  cartao.href = 'filme.html?filme=' + encodeURIComponent(filme.id);
  const poster = document.createElement('div');
  poster.className = 'card-poster';
  const classificacao = document.createElement('span');
  classificacao.className = 'badge-class cl-' + filme.classificacao;
  classificacao.textContent = filme.classificacao;
  poster.append(criarArtePoster(filme), classificacao);
  const info = document.createElement('div');
  info.className = 'card-info';
  const titulo = document.createElement('h3');
  titulo.className = 'card-titulo';
  titulo.textContent = filme.titulo;
  const meta = document.createElement('p');
  meta.className = 'card-meta';
  meta.textContent = filme.ano + ' · ' + filme.generos.join(', ');
  const funcao = document.createElement('p');
  funcao.className = 'card-extra';
  funcao.textContent = papel;
  info.append(titulo, meta, funcao);
  cartao.append(poster, info);
  return cartao;
}

function mostrarPerfil(pessoa) {
  vistaPessoa.classList.remove('oculto');
  document.title = pessoa.nome + ' — CinePoca';
  definirMigalhas(['Elenco', pessoa.nome]);
  document.getElementById('nome-pessoa').textContent = pessoa.nome;
  document.getElementById('pessoa-funcao').textContent = pessoa.funcao;

  const filmografia = filmografiaDe(pessoa.id);
  const generos = [];
  filmografia.forEach(function (item) {
    item.filme.generos.forEach(function (genero) {
      if (generos.indexOf(genero) === -1) generos.push(genero);
    });
  });

  // Só mostramos o que o catálogo realmente sabe: nada de datas ou biografias inventadas.
  const resumo = filmografia.length === 1 ? '1 filme' : filmografia.length + ' filmes';
  document.getElementById('pessoa-bio').textContent = filmografia.length
    ? pessoa.nome + ' aparece no catálogo do CinePoca em ' + resumo + ', incluindo ' + filmografia[0].filme.titulo + '.'
    : pessoa.nome + ' ainda não tem filmes no catálogo.';

  const foto = document.getElementById('pessoa-foto-img');
  const inicial = pessoa.nome.charAt(0).replace(/[<>&"']/g, '');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5a3a33"/><stop offset="1" stop-color="#2f2829"/></linearGradient></defs><rect width="400" height="400" fill="url(#f)"/><circle cx="200" cy="165" r="105" fill="#ffd21a" fill-opacity=".14"/><text x="200" y="255" fill="#ffd21a" font-size="210" font-weight="700" text-anchor="middle" font-family="Arial">' + inicial + '</text></svg>';
  if (pessoa.foto) {
    foto.src = pessoa.foto;
    foto.alt = 'Foto de ' + pessoa.nome;
  } else {
    foto.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
    foto.alt = 'Retrato ilustrado de ' + pessoa.nome;
  }

  const dados = document.getElementById('pessoa-dados');
  dados.replaceChildren();
  [['Função', pessoa.funcao], ['Filmes no catálogo', String(filmografia.length)], ['Gêneros', generos.join(', ') || '—']].forEach(function (dado) {
    const termo = document.createElement('dt');
    termo.textContent = dado[0];
    const descricao = document.createElement('dd');
    descricao.textContent = dado[1];
    dados.append(termo, descricao);
  });

  document.getElementById('contagem-filmografia').textContent = resumo;
  const grade = document.getElementById('grid-filmografia');
  grade.replaceChildren();
  filmografia.forEach(function (item) {
    grade.appendChild(criarCartaoFilme(item.filme, item.papel));
  });
}

function mostrarElencoDoFilme(filme) {
  vistaFilme.classList.remove('oculto');
  document.title = 'Elenco de ' + filme.titulo + ' — CinePoca';
  definirMigalhas(['Elenco de ' + filme.titulo]);
  document.getElementById('titulo-vista-filme').textContent = filme.titulo;
  document.getElementById('subtitulo-vista-filme').textContent = filme.ano + ' · ' + filme.generos.join(' · ');
  const poster = document.getElementById('elenco-poster');
  poster.replaceChildren(criarArtePoster(filme));
  document.getElementById('link-voltar-filme').href = 'filme.html?filme=' + encodeURIComponent(filme.id);

  const diretor = pessoaPorId(filme.diretor);
  const direcao = document.getElementById('grid-direcao');
  direcao.replaceChildren();
  if (diretor) {
    direcao.appendChild(criarCartaoPessoa(diretor, 'Direção'));
  } else {
    direcao.appendChild(textoVazio('A direção deste filme ainda não foi divulgada.'));
  }

  const grade = document.getElementById('grid-elenco-filme');
  grade.replaceChildren();
  const atores = (filme.elenco || []).map(function (membro) {
    const pessoa = pessoaPorId(membro[0]);
    return pessoa ? criarCartaoPessoa(pessoa, membro[1]) : null;
  }).filter(Boolean);
  if (atores.length === 0) grade.appendChild(textoVazio('O elenco deste filme ainda não foi divulgado.'));
  else grade.append(...atores);
}

function textoVazio(mensagem) {
  const aviso = document.createElement('p');
  aviso.className = 'texto-suave';
  aviso.textContent = mensagem;
  return aviso;
}

if (idPessoa) {
  const pessoa = pessoaPorId(idPessoa);
  if (pessoa) mostrarPerfil(pessoa);
  else naoEncontrado.classList.remove('oculto');
} else if (filmeSelecionado) {
  const filme = FILMES.find(function (item) { return item.id === filmeSelecionado; });
  if (filme) mostrarElencoDoFilme(filme);
  else naoEncontrado.classList.remove('oculto');
} else {
  mostrarIndice();
}