// Filmes e pessoas vêm de dados.js (FILMES e PESSOAS).
const parametros = new URLSearchParams(window.location.search);
const filmeId = parametros.get('filme') || FILMES[0].id;
const filme = FILMES.find(function (item) {
  return item.id === filmeId;
});
const secaoElenco = document.getElementById('secao-elenco');
const secaoAvaliacoes = document.getElementById('secao-avaliacoes');
const avisoAvaliacao = document.getElementById('aviso-avaliacao');
const listaAvaliacoes = document.getElementById('lista-avaliacoes');
const formulario = document.getElementById('form-avaliacao');
const campoNota = document.getElementById('nota-avaliacao');
const campoNome = document.getElementById('nome-avaliacao');
const campoComentario = document.getElementById('texto-avaliacao');
let avaliacoes = [];

function criarCartaoPessoa(id, papel) {
  const pessoa = pessoaPorId(id);
  if (!pessoa) return null;
  const cartao = document.createElement('a');
  cartao.className = 'card-pessoa';
  cartao.href = 'elenco.html?id=' + encodeURIComponent(id);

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

function criarPoster() {
  const poster = document.createElement('div');
  poster.className = 'filme-poster';
  if (!filme.imagem) {
    poster.setAttribute('role', 'img');
    poster.setAttribute('aria-label', 'Pôster ilustrado de ' + filme.titulo);
  }
  poster.appendChild(criarArtePoster(filme));
  return poster;
}

function exibirFilme() {
  if (!filme) {
    document.getElementById('nao-encontrado').classList.remove('oculto');
    document.getElementById('filme-topo').classList.add('oculto');
    return;
  }

  document.title = filme.titulo + ' — CinePoca';
  document.getElementById('migalha-titulo').textContent = filme.titulo;
  document.getElementById('link-elenco-completo').href = 'elenco.html?filme=' + filmeId;

  const topo = document.getElementById('filme-topo');
  const poster = criarPoster();
  const info = document.createElement('div');
  info.className = 'filme-info';
  info.innerHTML = '<h1></h1><div class="filme-meta"></div><div class="classificacao-bloco"><span class="badge-class badge-grande"></span><div><strong>Classificação indicativa</strong><p></p></div></div><div class="nota-bloco"><span class="nota-numero"></span><span class="texto-suave">Nota da crítica</span></div><div><h2 class="sinopse-titulo">Sinopse</h2><p class="sinopse"></p></div><p class="filme-direcao"></p><div class="filme-acoes"><a class="btn btn-primario" href="catalogo.html">Voltar ao catálogo</a><a class="btn btn-contorno" id="botao-ver-elenco" href="elenco.html">Ver elenco</a></div>';
  info.querySelector('#botao-ver-elenco').href = 'elenco.html?filme=' + encodeURIComponent(filme.id);
  info.querySelector('h1').textContent = filme.titulo + ' (' + filme.ano + ')';
  const meta = info.querySelector('.filme-meta');
  [...filme.generos, filme.duracao].forEach(function (item, indice) {
    if (indice > 0) {
      const separador = document.createElement('span');
      separador.setAttribute('aria-hidden', 'true');
      separador.textContent = '·';
      meta.appendChild(separador);
    }
    const texto = document.createElement('span');
    texto.textContent = item;
    meta.appendChild(texto);
  });
  const badge = info.querySelector('.badge-class');
  badge.textContent = filme.classificacao;
  badge.title = rotuloClassificacao(filme.classificacao);
  badge.classList.add('cl-' + filme.classificacao);
  info.querySelector('.classificacao-bloco p').textContent = filme.aviso;
  info.querySelector('.nota-numero').textContent = formatarNota(filme.nota);
  info.querySelector('.sinopse').textContent = filme.sinopse;
  const direcao = info.querySelector('.filme-direcao');
  const diretor = pessoaPorId(filme.diretor);
  if (diretor) {
    direcao.append('Direção: ');
    const linkDiretor = document.createElement('a');
    linkDiretor.href = 'elenco.html?id=' + encodeURIComponent(diretor.id);
    linkDiretor.textContent = diretor.nome;
    direcao.appendChild(linkDiretor);
  } else {
    direcao.textContent = 'Direção: a divulgar';
  }
  topo.replaceChildren(poster, info);

  const grade = document.getElementById('grid-elenco');
  grade.replaceChildren();
  const cartoes = [];
  if (diretor) cartoes.push(criarCartaoPessoa(diretor.id, 'Direção'));
  (filme.elenco || []).forEach(function (membro) {
    cartoes.push(criarCartaoPessoa(membro[0], membro[1]));
  });
  const validos = cartoes.filter(Boolean);
  if (validos.length === 0) {
    const aviso = document.createElement('p');
    aviso.className = 'texto-suave';
    aviso.textContent = 'O elenco deste filme ainda não foi divulgado.';
    grade.appendChild(aviso);
  } else {
    grade.append(...validos);
  }
  secaoElenco.classList.remove('oculto');
  secaoAvaliacoes.classList.remove('oculto');
}

// Chave nova (notas de 0 a 10), para não misturar com avaliações antigas de 1 a 5 estrelas.
function chaveAvaliacoes() {
  return 'cinepoca-notas-' + filmeId;
}

function carregarAvaliacoes() {
  // Filmes cadastrados por produtores começam sem comentários; só o catálogo original traz exemplos.
  const iniciais = filme.cadastrado ? [] : [
    { nome: 'Camila', nota: 9.5, comentario: 'Uma história envolvente, com personagens que ficam na memória.' },
    { nome: 'João', nota: 8, comentario: 'Gostei da história e da produção. Recomendo!' }
  ];
  try {
    const salvas = JSON.parse(localStorage.getItem(chaveAvaliacoes()));
    return Array.isArray(salvas) ? salvas.concat(iniciais) : iniciais;
  } catch (erro) {
    return iniciais;
  }
}

// Média das notas do público (a nota da crítica fica em dados.js)
function atualizarResumo() {
  const soma = avaliacoes.reduce(function (total, avaliacao) {
    return total + avaliacao.nota;
  }, 0);
  const resumo = document.getElementById('resumo-notas');
  resumo.replaceChildren();
  const numero = document.createElement('strong');
  numero.className = 'resumo-media';
  numero.classList.toggle('vazia', avaliacoes.length === 0);
  numero.textContent = avaliacoes.length ? formatarNota(soma / avaliacoes.length) : '—';
  const descricao = document.createElement('span');
  descricao.className = 'texto-suave';
  descricao.textContent = 'Nota do público';
  const total = document.createElement('span');
  total.textContent = avaliacoes.length + (avaliacoes.length === 1 ? ' avaliação' : ' avaliações');
  resumo.append(numero, descricao, total);
  document.getElementById('contagem-comentarios').textContent = total.textContent;
}

function mostrarAvaliacao(avaliacao) {
  const item = document.createElement('li');
  item.className = 'avaliacao';
  const topo = document.createElement('div');
  topo.className = 'avaliacao-topo';
  const avatar = document.createElement('span');
  avatar.className = 'avaliacao-avatar';
  avatar.setAttribute('aria-hidden', 'true');
  avatar.textContent = avaliacao.nome.charAt(0).toUpperCase();
  const pessoa = document.createElement('div');
  pessoa.className = 'avaliacao-quem';
  const nome = document.createElement('strong');
  nome.textContent = avaliacao.nome;
  const detalhes = document.createElement('small');
  detalhes.textContent = avaliacao.data || 'avaliação da comunidade';
  const nota = document.createElement('span');
  nota.className = 'avaliacao-nota';
  nota.textContent = formatarNota(avaliacao.nota);
  nota.setAttribute('aria-label', 'Nota ' + formatarNota(avaliacao.nota) + ' de 10');
  const texto = document.createElement('p');
  texto.className = 'avaliacao-texto';
  texto.textContent = avaliacao.comentario;
  pessoa.append(nome, detalhes);
  topo.append(avatar, pessoa, nota);
  item.append(topo, texto);
  listaAvaliacoes.appendChild(item);
}

function desenharAvaliacoes() {
  listaAvaliacoes.replaceChildren();
  avaliacoes.forEach(mostrarAvaliacao);
  if (avaliacoes.length === 0) {
    const vazio = document.createElement('li');
    vazio.className = 'avaliacao texto-suave';
    vazio.textContent = 'Ainda não há avaliações para este filme. Seja a primeira pessoa a avaliar.';
    listaAvaliacoes.appendChild(vazio);
  }
  atualizarResumo();
}

campoComentario.addEventListener('input', function () {
  document.getElementById('contador').textContent = campoComentario.value.length;
});

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  if (!formulario.reportValidity()) return;

  const novaAvaliacao = {
    nome: campoNome.value.trim(),
    nota: Math.round(campoNota.valueAsNumber * 10) / 10,
    comentario: campoComentario.value.trim(),
    data: new Date().toLocaleDateString('pt-BR')
  };
  avaliacoes.unshift(novaAvaliacao);
  try {
    const salvas = lerLocal(chaveAvaliacoes(), []);
    localStorage.setItem(chaveAvaliacoes(), JSON.stringify([novaAvaliacao].concat(Array.isArray(salvas) ? salvas : [])));
    avisoAvaliacao.textContent = 'Sua avaliação foi publicada e ficará salva neste navegador.';
    avisoAvaliacao.className = 'alerta alerta-ok';
  } catch (erro) {
    avisoAvaliacao.textContent = 'Avaliação adicionada nesta sessão; o navegador não permitiu salvá-la.';
    avisoAvaliacao.className = 'alerta alerta-info';
  }
  formulario.reset();
  document.getElementById('contador').textContent = '0';
  desenharAvaliacoes();
});

exibirFilme();
if (filme) {
  avaliacoes = carregarAvaliacoes();
  desenharAvaliacoes();
}