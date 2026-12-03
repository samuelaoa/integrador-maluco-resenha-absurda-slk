const filtroGenero = document.getElementById('filtro-genero');
const busca = document.getElementById('busca-filmes');
const statusBusca = document.getElementById('busca-status');
const destaque = document.querySelector('.hero');
const tituloTodos = document.getElementById('titulo-todos');

// Cada fileira escolhe quais filmes mostrar a partir da lista já filtrada.
// As marcadas com soSemFiltro só aparecem quando nenhum gênero/busca está ativo.
const fileiras = [
  { elemento: document.getElementById('fila-sugestoes'), soSemFiltro: true, escolher: function (lista) {
    return lista.filter(function (filme) { return !filme.destaque; });
  } },
  { elemento: document.getElementById('fila-melhores'), soSemFiltro: true, escolher: function (lista) {
    return lista.slice().sort(function (a, b) { return b.nota - a.nota; }).slice(0, 3);
  } },
  { elemento: document.getElementById('fila-lancamentos'), soSemFiltro: true, escolher: function (lista) {
    return lista.slice().sort(function (a, b) { return b.ano - a.ano; }).slice(0, 3);
  } },
  { elemento: document.getElementById('grid-todos'), escolher: function (lista) {
    return lista;
  } }
];

// Tira acento e maiúscula: "orbita" encontra "Órbita".
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function criarFiltro(id, texto, valor, marcado) {
  const campo = document.createElement('input');
  campo.className = 'sr-only';
  campo.type = 'radio';
  campo.name = 'genero';
  campo.id = 'filtro-' + id;
  campo.value = valor;
  campo.checked = marcado;
  campo.addEventListener('change', atualizarCatalogo);

  const rotulo = document.createElement('label');
  rotulo.className = 'chip';
  rotulo.htmlFor = campo.id;
  rotulo.textContent = texto;

  filtroGenero.append(campo, rotulo);
}

function criarFiltros() {
  const generos = [];
  for (const filme of FILMES) {
    for (const genero of filme.generos) {
      if (!generos.includes(genero)) generos.push(genero);
    }
  }
  generos.sort(function (a, b) { return a.localeCompare(b, 'pt-BR'); });

  criarFiltro('todos', 'Todos', '', true);
  generos.forEach(function (genero, indice) {
    criarFiltro(String(indice), genero, genero, false);
  });
}

function criarCartao(filme) {
  const cartao = document.createElement('article');
  cartao.className = 'card-filme';

  const poster = document.createElement('div');
  poster.className = 'card-poster';
  const classificacao = document.createElement('span');
  classificacao.className = 'badge-class cl-' + filme.classificacao;
  classificacao.textContent = filme.classificacao;
  classificacao.title = rotuloClassificacao(filme.classificacao);
  poster.append(criarArtePoster(filme), classificacao);

  const info = document.createElement('div');
  info.className = 'card-info';

  // O link do título cobre o cartão inteiro (ver .card-link-filme no CSS)
  const titulo = document.createElement('h3');
  titulo.className = 'card-titulo';
  const link = document.createElement('a');
  link.className = 'card-link-filme';
  link.href = 'filme.html?filme=' + filme.id;
  link.textContent = filme.titulo;
  link.title = filme.titulo;
  titulo.appendChild(link);

  const meta = document.createElement('p');
  meta.className = 'card-meta';
  meta.textContent = filme.ano + ' · ' + filme.generos.join(', ');

  const nota = document.createElement('p');
  nota.className = 'card-nota';
  nota.append(formatarNota(filme.nota) + ' ');
  const legenda = document.createElement('span');
  legenda.textContent = '· crítica';
  nota.appendChild(legenda);

  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'abrir-detalhes';
  botao.textContent = 'Ver sinopse +';
  botao.setAttribute('aria-expanded', 'false');

  info.append(titulo, meta, nota, botao);

  const detalhe = document.createElement('div');
  detalhe.className = 'card-detalhe';
  detalhe.hidden = true;
  const sinopse = document.createElement('p');
  sinopse.textContent = filme.sinopse;
  detalhe.appendChild(sinopse);

  botao.addEventListener('click', function () {
    const abrir = detalhe.hidden;
    detalhe.hidden = !abrir;
    botao.textContent = abrir ? 'Fechar sinopse −' : 'Ver sinopse +';
    botao.setAttribute('aria-expanded', String(abrir));
  });

  cartao.append(poster, info, detalhe);
  return cartao;
}

function preencherDestaque() {
  const filme = FILMES.find(function (item) { return item.destaque; }) || FILMES[0];
  const poster = document.getElementById('destaque-poster');
  poster.appendChild(criarArtePoster(filme));
  document.getElementById('destaque-titulo').textContent = filme.titulo;
  document.getElementById('destaque-sinopse').textContent = filme.sinopse;
  document.getElementById('destaque-link').href = 'filme.html?filme=' + filme.id;

  const meta = document.getElementById('destaque-meta');
  [filme.ano, filme.generos.join(' · '), 'Nota da crítica ' + formatarNota(filme.nota)].forEach(function (texto) {
    const item = document.createElement('span');
    item.textContent = texto;
    meta.appendChild(item);
  });
}

function atualizarCatalogo() {
  const texto = normalizar(busca.value.trim());
  const genero = document.querySelector('input[name="genero"]:checked').value;

  // Lista única: cada filme aparece uma vez aqui, então a contagem nunca se repete.
  const lista = FILMES.filter(function (filme) {
    const generoCerto = genero === '' || filme.generos.includes(genero);
    return generoCerto && normalizar(filme.titulo).includes(texto);
  });

  const filtrando = genero !== '' || texto.length > 0;

  fileiras.forEach(function (fileira) {
    const filmes = filtrando && fileira.soSemFiltro ? [] : fileira.escolher(lista);
    fileira.elemento.replaceChildren();
    for (const filme of filmes) {
      fileira.elemento.appendChild(criarCartao(filme));
    }
    fileira.elemento.closest('.secao').classList.toggle('oculto', filmes.length === 0);
  });

  destaque.classList.toggle('oculto', filtrando || FILMES.length === 0);
  tituloTodos.textContent = genero !== '' ? genero : (texto.length > 0 ? 'Resultados da busca' : 'Todos os filmes');
  statusBusca.textContent = lista.length + (lista.length === 1 ? ' filme encontrado.' : ' filmes encontrados.');
  if (FILMES.length === 0) statusBusca.textContent = 'Nenhum filme disponível no catálogo.';
}

busca.addEventListener('input', atualizarCatalogo);

criarFiltros();
if (FILMES.length > 0) preencherDestaque();
atualizarCatalogo();