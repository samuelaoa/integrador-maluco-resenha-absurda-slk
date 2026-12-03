// Painel do produtor. Filmes cadastrados, sinopses editadas, pessoas novas e fotos ficam no
// localStorage (ver dados.js) e aparecem no catálogo, na ficha do filme e no painel do administrador.
// O produtor só vê e gerencia os filmes que ele mesmo cadastrou.

const ABAS = ['aba-painel', 'aba-novo', 'aba-editar'];
const CLASSIFICACOES = ['L', '10', '12', '14', '16', '18'];
const GENEROS = ['Ação', 'Animação', 'Aventura', 'Comédia', 'Crime', 'Drama', 'Fantasia', 'Ficção científica', 'Musical', 'Mistério', 'Romance', 'Suspense', 'Terror'];
const PALETAS = [
  ['Vermelho cinema', '#8e2430'],
  ['Azul noite', '#23395d'],
  ['Terra do cerrado', '#8d431e'],
  ['Vinho', '#6d3025'],
  ['Verde floresta', '#25583d'],
  ['Roxo', '#4b2a6b'],
  ['Âmbar', '#b9791f']
];
const LIMITE_POSTER = { largura: 400, altura: 600 };
const LIMITE_FOTO_PESSOA = 240;
const TIPOS_IMAGEM = ['image/png', 'image/jpeg', 'image/webp'];

const corpoFilmes = document.getElementById('corpo-filmes');
const tabelaWrap = document.getElementById('tabela-filmes-wrap');
const vazioFilmes = document.getElementById('vazio-filmes');
const avisoPainel = document.getElementById('aviso-painel');
const alertaFilme = document.getElementById('alerta-filme');
const alertaSinopse = document.getElementById('alerta-sinopse');
const formularioFilme = document.getElementById('form-filme');
const formularioSinopse = document.getElementById('form-sinopse');
const selecaoEdicao = document.getElementById('e-filme');
const campoSinopseEdicao = document.getElementById('e-sinopse');
const campoSinopseNovo = document.getElementById('f-sinopse');
const campoDiretor = document.getElementById('f-diretor');
const listaElenco = document.getElementById('f-elenco');
const campoPaleta = document.getElementById('f-paleta');
const previaPoster = document.getElementById('poster-previa');
const caixaPrevia = previaPoster.parentElement;
const campoArquivo = document.getElementById('f-poster-arquivo');
const botaoRemoverPoster = document.getElementById('btn-remover-poster');
const botaoSalvarSinopse = document.getElementById('btn-salvar-sinopse');
const botaoDesfazerSinopse = document.getElementById('btn-desfazer-sinopse');

// Só os filmes cadastrados por este produtor.
function meusFilmes() {
  return carregarFilmes(false).filter(function (filme) { return filme.cadastrado; });
}

let filmes = meusFilmes();
let imagemEnviada = '';
let linhasElenco = [];
let campoFotoDiretor = null;
let contadorFotos = 0;

// ---------- Utilitários ----------
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

function mostrarAlerta(caixa, mensagem, tipo) {
  caixa.textContent = mensagem;
  caixa.className = 'alerta alerta-' + tipo;
  caixa.classList.remove('oculto');
}

function esconderAlerta(caixa) {
  caixa.textContent = '';
  caixa.className = 'alerta oculto';
}

function criarCelula(linha, rotulo, conteudo) {
  const celula = document.createElement('td');
  celula.dataset.rotulo = rotulo;
  if (conteudo instanceof Node) celula.appendChild(conteudo);
  else celula.textContent = conteudo;
  linha.appendChild(celula);
  return celula;
}

function opcao(valor, texto) {
  const item = document.createElement('option');
  item.value = valor;
  item.textContent = texto;
  return item;
}

function criarSlug(texto, padrao) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || padrao;
}

function gerarId(titulo) {
  const base = criarSlug(titulo, 'filme');
  const usados = carregarFilmes(true).map(function (filme) { return filme.id; });
  let id = base;
  let n = 2;
  while (usados.indexOf(id) !== -1) {
    id = base + '-' + n;
    n += 1;
  }
  return id;
}

function gerarIdPessoa(nome, salvas) {
  const base = 'p-' + criarSlug(nome, 'pessoa');
  let id = base;
  let n = 2;
  while (PESSOAS[id] || salvas[id]) {
    id = base + '-' + n;
    n += 1;
  }
  return id;
}

// Reduz a imagem para caber no localStorage. Com recortar = true, devolve um quadrado centralizado.
function reduzirImagem(arquivo, largura, altura, recortar, aoConcluir, aoFalhar) {
  const leitor = new FileReader();
  leitor.onerror = aoFalhar;
  leitor.onload = function () {
    const imagem = new Image();
    imagem.onerror = aoFalhar;
    imagem.onload = function () {
      const tela = document.createElement('canvas');
      const contexto = tela.getContext('2d');
      if (recortar) {
        const lado = Math.min(imagem.width, imagem.height);
        const tamanho = Math.max(1, Math.min(largura, lado));
        tela.width = tamanho;
        tela.height = tamanho;
        contexto.fillStyle = '#ffffff';
        contexto.fillRect(0, 0, tamanho, tamanho);
        contexto.drawImage(imagem, (imagem.width - lado) / 2, (imagem.height - lado) / 2, lado, lado, 0, 0, tamanho, tamanho);
      } else {
        const escala = Math.min(1, largura / imagem.width, altura / imagem.height);
        tela.width = Math.max(1, Math.round(imagem.width * escala));
        tela.height = Math.max(1, Math.round(imagem.height * escala));
        contexto.fillStyle = '#ffffff';
        contexto.fillRect(0, 0, tela.width, tela.height);
        contexto.drawImage(imagem, 0, 0, tela.width, tela.height);
      }
      aoConcluir(tela.toDataURL('image/jpeg', 0.8));
    };
    imagem.src = leitor.result;
  };
  leitor.readAsDataURL(arquivo);
}

// ---------- Abas (controladas pelo hash da URL) ----------
function mostrarAba() {
  const alvo = ABAS.indexOf(window.location.hash.slice(1)) === -1 ? 'aba-painel' : window.location.hash.slice(1);
  ABAS.forEach(function (id) {
    document.getElementById(id).classList.toggle('oculto', id !== alvo);
  });
  document.querySelectorAll('.abas .aba').forEach(function (aba) {
    const ativa = aba.getAttribute('href') === '#' + alvo;
    aba.classList.toggle('ativo', ativa);
    if (ativa) aba.setAttribute('aria-current', 'page');
    else aba.removeAttribute('aria-current');
  });
}

// ---------- Painel ----------
function mostrarAvisoPainel(mensagem, tipo, linkHref, linkTexto) {
  avisoPainel.replaceChildren();
  avisoPainel.append(mensagem + ' ');
  if (linkHref) {
    const link = document.createElement('a');
    link.className = 'alerta-sucesso-link';
    link.href = linkHref;
    link.textContent = linkTexto;
    avisoPainel.appendChild(link);
  }
  avisoPainel.className = 'alerta alerta-' + tipo;
}

function excluirFilme(filme) {
  if (!window.confirm('Excluir "' + filme.titulo + '" do site? Essa ação não pode ser desfeita.')) return;
  const extras = lerLocal(CHAVE_EXTRAS, []);
  const restantes = (Array.isArray(extras) ? extras : []).filter(function (item) { return item.id !== filme.id; });
  const salvou = gravarLocal(CHAVE_EXTRAS, restantes);

  const sinopses = lerLocal(CHAVE_SINOPSES, {});
  if (sinopses && sinopses[filme.id] !== undefined) {
    delete sinopses[filme.id];
    gravarLocal(CHAVE_SINOPSES, sinopses);
  }
  try {
    localStorage.removeItem('cinepoca-notas-' + filme.id);
  } catch (erro) {
    /* sem acesso ao armazenamento: nada para limpar */
  }

  filmes = meusFilmes();
  atualizarPainel();
  if (salvou) mostrarAvisoPainel('“' + filme.titulo + '” foi excluído do site.', 'ok');
  else mostrarAvisoPainel('“' + filme.titulo + '” foi removido só nesta sessão: o navegador não permitiu salvar a exclusão.', 'info');
}

function atualizarPainel() {
  corpoFilmes.textContent = '';
  const manter = selecaoEdicao.value;
  selecaoEdicao.textContent = '';

  tabelaWrap.classList.toggle('oculto', filmes.length === 0);
  vazioFilmes.classList.toggle('oculto', filmes.length !== 0);

  filmes.forEach(function (filme) {
    const linha = document.createElement('tr');
    let miniatura;
    if (filme.imagem) {
      miniatura = document.createElement('img');
      miniatura.src = filme.imagem;
      miniatura.alt = 'Pôster de ' + filme.titulo;
    } else {
      miniatura = document.createElement('div');
      miniatura.className = 'mini-poster';
      miniatura.style.background = gradientePoster(filme);
      miniatura.setAttribute('role', 'img');
      miniatura.setAttribute('aria-label', 'Pôster ilustrado de ' + filme.titulo);
    }
    criarCelula(linha, 'Pôster', miniatura);
    criarCelula(linha, 'Título', filme.titulo);
    criarCelula(linha, 'Ano', String(filme.ano));
    criarCelula(linha, 'Gêneros', filme.generos.join(', '));
    criarCelula(linha, 'Nota', formatarNota(filme.nota));
    const acoes = criarCelula(linha, 'Ações', '');
    acoes.classList.add('acoes');

    const editar = document.createElement('button');
    editar.type = 'button';
    editar.className = 'btn btn-contorno btn-pequeno';
    editar.textContent = 'Editar';
    editar.addEventListener('click', function () {
      selecaoEdicao.value = filme.id;
      carregarSinopse();
      window.location.hash = 'aba-editar';
    });
    const ver = document.createElement('a');
    ver.className = 'btn btn-contorno btn-pequeno';
    ver.href = 'filme.html?filme=' + encodeURIComponent(filme.id);
    ver.textContent = 'Ver';
    const excluir = document.createElement('button');
    excluir.type = 'button';
    excluir.className = 'btn btn-perigo btn-pequeno';
    excluir.textContent = 'Excluir';
    excluir.addEventListener('click', function () { excluirFilme(filme); });
    const botoes = document.createElement('div');
    botoes.className = 'acoes-botoes';
    botoes.append(editar, ver, excluir);
    acoes.appendChild(botoes);
    corpoFilmes.appendChild(linha);

    selecaoEdicao.appendChild(opcao(filme.id, filme.titulo));
  });

  selecaoEdicao.disabled = filmes.length === 0;
  if (filmes.length === 0) selecaoEdicao.appendChild(opcao('', 'Nenhum filme cadastrado'));
  if (manter && filmes.some(function (filme) { return filme.id === manter; })) selecaoEdicao.value = manter;

  const total = carregarFilmes(false).length;
  const resumo = document.getElementById('cards-resumo');
  resumo.replaceChildren();
  [[filmes.length, 'Seus filmes'], [total, 'Filmes no catálogo do site']].forEach(function (item) {
    const card = document.createElement('div');
    card.className = 'card-resumo';
    const numero = document.createElement('span');
    numero.className = 'numero';
    numero.textContent = String(item[0]);
    const rotulo = document.createElement('span');
    rotulo.className = 'rotulo-card';
    rotulo.textContent = item[1];
    card.append(numero, rotulo);
    resumo.appendChild(card);
  });
  carregarSinopse();
}

// ---------- Editar sinopse ----------
function filmeSelecionado() {
  return filmes.find(function (filme) { return filme.id === selecaoEdicao.value; }) || filmes[0];
}

function carregarSinopse() {
  const filme = filmeSelecionado();
  const previa = document.getElementById('editar-previa');
  previa.replaceChildren();
  if (!filme) {
    campoSinopseEdicao.value = '';
    campoSinopseEdicao.disabled = true;
    botaoSalvarSinopse.disabled = true;
    botaoDesfazerSinopse.disabled = true;
    document.getElementById('contador-sinopse-edit').textContent = '0';
    document.getElementById('link-ver-filme').classList.add('oculto');
    document.getElementById('editar-historico').textContent = 'Cadastre um filme para poder editar a sinopse.';
    return;
  }
  campoSinopseEdicao.disabled = false;
  botaoSalvarSinopse.disabled = false;
  campoSinopseEdicao.value = filme.sinopse;
  document.getElementById('contador-sinopse-edit').textContent = String(filme.sinopse.length);
  const linkVer = document.getElementById('link-ver-filme');
  linkVer.classList.remove('oculto');
  linkVer.href = 'filme.html?filme=' + encodeURIComponent(filme.id);

  const poster = document.createElement('div');
  poster.style.cssText = 'width:56px;height:84px;border-radius:6px;overflow:hidden;flex:none';
  if (filme.imagem) {
    const img = document.createElement('img');
    img.src = filme.imagem;
    img.alt = 'Pôster de ' + filme.titulo;
    img.style.cssText = 'width:100%;height:100%;object-fit:cover';
    poster.appendChild(img);
  } else {
    poster.style.background = gradientePoster(filme);
  }
  const textos = document.createElement('div');
  const titulo = document.createElement('strong');
  titulo.textContent = filme.titulo;
  const sub = document.createElement('span');
  sub.textContent = filme.ano + ' · ' + filme.generos.join(', ');
  textos.append(titulo, sub);
  previa.append(poster, textos);

  const editada = filme.sinopse !== filme.sinopseOriginal;
  document.getElementById('editar-historico').textContent = editada
    ? 'Esta sinopse foi editada. Você pode restaurar a versão original.'
    : 'Esta é a sinopse original do filme.';
  botaoDesfazerSinopse.disabled = !editada;
}

campoSinopseEdicao.addEventListener('input', function () {
  document.getElementById('contador-sinopse-edit').textContent = String(campoSinopseEdicao.value.length);
});
selecaoEdicao.addEventListener('change', function () {
  esconderAlerta(alertaSinopse);
  carregarSinopse();
});

formularioSinopse.addEventListener('submit', function (evento) {
  evento.preventDefault();
  const filme = filmeSelecionado();
  if (!filme) return;
  const texto = campoSinopseEdicao.value.trim();
  if (texto.length < 20) {
    mostrarAlerta(alertaSinopse, 'Escreva uma sinopse com pelo menos 20 caracteres.', 'erro');
    return;
  }
  const sinopses = lerLocal(CHAVE_SINOPSES, {});
  sinopses[filme.id] = texto;
  const salvou = gravarLocal(CHAVE_SINOPSES, sinopses);
  filme.sinopse = texto;
  mostrarAlerta(alertaSinopse, salvou
    ? 'Sinopse atualizada. Ela já aparece no catálogo e fica salva neste navegador.'
    : 'Sinopse atualizada nesta sessão; o navegador não permitiu salvá-la.', salvou ? 'ok' : 'info');
  carregarSinopse();
});

botaoDesfazerSinopse.addEventListener('click', function () {
  const filme = filmeSelecionado();
  if (!filme) return;
  const sinopses = lerLocal(CHAVE_SINOPSES, {});
  delete sinopses[filme.id];
  gravarLocal(CHAVE_SINOPSES, sinopses);
  filme.sinopse = filme.sinopseOriginal;
  mostrarAlerta(alertaSinopse, 'Sinopse original restaurada.', 'ok');
  carregarSinopse();
});

// ---------- Pessoas (direção e elenco) ----------
// Procura no catálogo uma pessoa com esse nome (sem diferenciar acento ou maiúscula).
function acharPessoa(nome, tipo) {
  const alvo = normalizar(nome);
  if (!alvo) return null;
  const ids = Object.keys(PESSOAS).filter(function (id) {
    const ehDirecao = PESSOAS[id][1] === 'Direção';
    return ehDirecao === (tipo === 'direcao') && normalizar(PESSOAS[id][0]) === alvo;
  });
  return ids.length ? ids[0] : null;
}

function preencherListas() {
  const diretores = document.getElementById('lista-diretores');
  const atores = document.getElementById('lista-atores');
  diretores.replaceChildren();
  atores.replaceChildren();
  Object.keys(PESSOAS)
    .sort(function (a, b) { return PESSOAS[a][0].localeCompare(PESSOAS[b][0], 'pt-BR'); })
    .forEach(function (id) {
      const item = document.createElement('option');
      item.value = PESSOAS[id][0];
      (PESSOAS[id][1] === 'Direção' ? diretores : atores).appendChild(item);
    });
}

// Campo de foto de uma pessoa: escolhe a imagem, mostra a prévia e guarda a versão reduzida.
function criarCampoFoto() {
  contadorFotos += 1;
  const idCampo = 'foto-pessoa-' + contadorFotos;
  const textoPadrao = 'Opcional. JPG, PNG ou WebP; a imagem é reduzida automaticamente.';
  let valor = '';
  let fotoExistente = '';

  const raiz = document.createElement('div');
  raiz.className = 'foto-pessoa oculto';

  const caixa = document.createElement('div');
  caixa.className = 'foto-pessoa-previa';
  caixa.setAttribute('aria-hidden', 'true');
  const imagem = document.createElement('img');
  imagem.alt = '';
  imagem.className = 'oculto';
  caixa.appendChild(imagem);

  const campos = document.createElement('div');
  campos.className = 'foto-pessoa-campos';
  const rotulo = document.createElement('label');
  rotulo.htmlFor = idCampo;
  rotulo.textContent = 'Foto (opcional)';
  const arquivo = document.createElement('input');
  arquivo.type = 'file';
  arquivo.id = idCampo;
  arquivo.accept = TIPOS_IMAGEM.join(',');
  const remover = document.createElement('button');
  remover.type = 'button';
  remover.className = 'btn btn-contorno btn-pequeno oculto';
  remover.style.justifySelf = 'start';
  remover.textContent = 'Remover foto';
  const aviso = document.createElement('small');
  aviso.textContent = textoPadrao;
  campos.append(rotulo, arquivo, remover, aviso);
  raiz.append(caixa, campos);

  function desenhar() {
    const fonte = fotoExistente || valor;
    if (fonte) {
      imagem.src = fonte;
      imagem.classList.remove('oculto');
    } else {
      imagem.removeAttribute('src');
      imagem.classList.add('oculto');
    }
    const jaTem = Boolean(fotoExistente);
    rotulo.classList.toggle('oculto', jaTem);
    arquivo.classList.toggle('oculto', jaTem);
    remover.classList.toggle('oculto', jaTem || !valor);
    aviso.textContent = jaTem ? 'Esta pessoa já tem foto no catálogo.' : textoPadrao;
  }

  arquivo.addEventListener('change', function () {
    const escolhido = arquivo.files[0];
    if (!escolhido) return;
    if (TIPOS_IMAGEM.indexOf(escolhido.type) === -1) {
      aviso.textContent = 'Use uma imagem JPG, PNG ou WebP.';
      arquivo.value = '';
      return;
    }
    reduzirImagem(escolhido, LIMITE_FOTO_PESSOA, LIMITE_FOTO_PESSOA, true, function (dados) {
      valor = dados;
      desenhar();
    }, function () {
      aviso.textContent = 'Não foi possível ler essa imagem.';
      arquivo.value = '';
    });
  });

  remover.addEventListener('click', function () {
    valor = '';
    arquivo.value = '';
    desenhar();
  });

  return {
    elemento: raiz,
    obter: function () { return valor; },
    limpar: function () {
      valor = '';
      fotoExistente = '';
      arquivo.value = '';
      desenhar();
    },
    // nome vazio: esconde o campo. Pessoa com foto no catálogo: mostra a foto e esconde o envio.
    atualizar: function (nome, tipo) {
      const id = acharPessoa(nome, tipo);
      raiz.classList.toggle('oculto', !nome.trim());
      fotoExistente = id && PESSOAS[id][2] ? PESSOAS[id][2] : '';
      if (fotoExistente) valor = '';
      desenhar();
    }
  };
}

function adicionarLinhaElenco() {
  const item = document.createElement('div');
  item.className = 'elenco-item';
  const linha = document.createElement('div');
  linha.className = 'elenco-linha';

  const nome = document.createElement('input');
  nome.type = 'text';
  nome.maxLength = 80;
  nome.setAttribute('list', 'lista-atores');
  nome.autocomplete = 'off';
  nome.placeholder = 'Nome do ator ou da atriz';
  nome.setAttribute('aria-label', 'Nome do ator ou da atriz');

  const personagem = document.createElement('input');
  personagem.type = 'text';
  personagem.maxLength = 60;
  personagem.placeholder = 'Personagem';
  personagem.setAttribute('aria-label', 'Personagem');

  const remover = document.createElement('button');
  remover.type = 'button';
  remover.className = 'btn btn-contorno btn-pequeno';
  remover.textContent = 'Remover';

  const foto = criarCampoFoto();
  const registro = { item: item, nome: nome, personagem: personagem, foto: foto };

  nome.addEventListener('input', function () { foto.atualizar(nome.value, 'elenco'); });
  nome.addEventListener('change', function () { foto.atualizar(nome.value, 'elenco'); });
  remover.addEventListener('click', function () {
    item.remove();
    linhasElenco = linhasElenco.filter(function (outro) { return outro !== registro; });
    if (linhasElenco.length === 0) adicionarLinhaElenco();
  });

  linha.append(nome, personagem, remover);
  item.append(linha, foto.elemento);
  listaElenco.appendChild(item);
  linhasElenco.push(registro);
}

// ---------- Formulário de novo filme ----------
function montarCampos() {
  CLASSIFICACOES.forEach(function (idade) {
    document.getElementById('f-classificacao').appendChild(opcao(idade, rotuloClassificacao(idade)));
  });

  GENEROS.forEach(function (genero) {
    const rotulo = document.createElement('label');
    rotulo.className = 'check-chip';
    const entrada = document.createElement('input');
    entrada.type = 'checkbox';
    entrada.name = 'genero';
    entrada.value = genero;
    const texto = document.createElement('span');
    texto.textContent = genero;
    rotulo.append(entrada, texto);
    document.getElementById('f-generos').appendChild(rotulo);
  });

  preencherListas();

  campoFotoDiretor = criarCampoFoto();
  document.getElementById('f-diretor-foto').appendChild(campoFotoDiretor.elemento);
  campoDiretor.addEventListener('input', function () { campoFotoDiretor.atualizar(campoDiretor.value, 'direcao'); });
  campoDiretor.addEventListener('change', function () { campoFotoDiretor.atualizar(campoDiretor.value, 'direcao'); });

  PALETAS.forEach(function (paleta) {
    campoPaleta.appendChild(opcao(paleta[1], paleta[0]));
  });
  atualizarPrevia();
}

function atualizarPrevia() {
  if (imagemEnviada) {
    previaPoster.src = imagemEnviada;
    previaPoster.classList.remove('oculto');
    caixaPrevia.style.background = '';
  } else {
    previaPoster.removeAttribute('src');
    previaPoster.classList.add('oculto');
    caixaPrevia.style.background = 'radial-gradient(ellipse at 50% 30%, ' + campoPaleta.value + ', #120a0a 100%)';
  }
  campoPaleta.disabled = Boolean(imagemEnviada);
  botaoRemoverPoster.classList.toggle('oculto', !imagemEnviada);
}

campoPaleta.addEventListener('change', atualizarPrevia);
document.getElementById('btn-add-elenco').addEventListener('click', adicionarLinhaElenco);
campoSinopseNovo.addEventListener('input', function () {
  document.getElementById('contador-sinopse-novo').textContent = String(campoSinopseNovo.value.length);
});

campoArquivo.addEventListener('change', function () {
  const arquivo = campoArquivo.files[0];
  if (!arquivo) return;
  if (TIPOS_IMAGEM.indexOf(arquivo.type) === -1) {
    mostrarAlerta(alertaFilme, 'Use uma imagem JPG, PNG ou WebP.', 'erro');
    campoArquivo.value = '';
    return;
  }
  reduzirImagem(arquivo, LIMITE_POSTER.largura, LIMITE_POSTER.altura, false, function (dados) {
    imagemEnviada = dados;
    esconderAlerta(alertaFilme);
    atualizarPrevia();
  }, function () {
    mostrarAlerta(alertaFilme, 'Não foi possível ler essa imagem.', 'erro');
  });
});

botaoRemoverPoster.addEventListener('click', function () {
  imagemEnviada = '';
  campoArquivo.value = '';
  atualizarPrevia();
});

formularioFilme.addEventListener('reset', function () {
  imagemEnviada = '';
  listaElenco.replaceChildren();
  linhasElenco = [];
  adicionarLinhaElenco();
  campoFotoDiretor.limpar();
  campoFotoDiretor.elemento.classList.add('oculto');
  document.getElementById('contador-sinopse-novo').textContent = '0';
  esconderAlerta(alertaFilme);
  window.setTimeout(atualizarPrevia, 0);
});

formularioFilme.addEventListener('submit', function (evento) {
  evento.preventDefault();
  const erros = [];
  const titulo = document.getElementById('f-titulo').value.trim();
  const ano = Number(document.getElementById('f-ano').value);
  const duracao = Number(document.getElementById('f-duracao').value);
  const classificacao = document.getElementById('f-classificacao').value;
  const sinopse = campoSinopseNovo.value.trim();
  const generos = Array.from(document.querySelectorAll('#f-generos input:checked')).map(function (item) { return item.value; });
  const anoMaximo = new Date().getFullYear() + 5;

  if (titulo.length < 2) erros.push('Informe o título do filme.');
  if (!Number.isInteger(ano) || ano < 1888 || ano > anoMaximo) erros.push('Informe um ano de lançamento entre 1888 e ' + anoMaximo + '.');
  if (!Number.isInteger(duracao) || duracao < 1 || duracao > 600) erros.push('A duração deve estar entre 1 e 600 minutos.');
  if (generos.length < 1 || generos.length > 3) erros.push('Escolha de 1 a 3 gêneros.');
  if (sinopse.length < 20) erros.push('Escreva uma sinopse com pelo menos 20 caracteres.');

  // Elenco digitado: nome + personagem em cada linha, sem repetir o nome.
  const integrantes = [];
  const nomesUsados = [];
  let elencoIncompleto = false;
  linhasElenco.forEach(function (registro) {
    const nome = registro.nome.value.trim();
    const papel = registro.personagem.value.trim();
    if (!nome && !papel) return;
    if (!nome || !papel || nomesUsados.indexOf(normalizar(nome)) !== -1) {
      elencoIncompleto = true;
      return;
    }
    nomesUsados.push(normalizar(nome));
    integrantes.push({ nome: nome, papel: papel, foto: registro.foto.obter() });
  });
  if (elencoIncompleto) erros.push('No elenco, informe o nome e o personagem em cada linha, sem repetir o ator.');
  if (integrantes.length === 0 && !elencoIncompleto) erros.push('Adicione pelo menos um integrante ao elenco.');

  if (erros.length) {
    alertaFilme.replaceChildren();
    const lista = document.createElement('ul');
    erros.forEach(function (erro) {
      const item = document.createElement('li');
      item.textContent = erro;
      lista.appendChild(item);
    });
    alertaFilme.append('Corrija antes de salvar:', lista);
    alertaFilme.className = 'alerta alerta-erro';
    alertaFilme.focus();
    return;
  }

  // Resolve as pessoas: usa a do catálogo (e completa a foto, se faltava) ou cadastra uma nova.
  const pessoasSalvas = lerLocal(CHAVE_PESSOAS, {});
  function resolverPessoa(nome, tipo, foto) {
    let id = acharPessoa(nome, tipo);
    if (!id) {
      id = gerarIdPessoa(nome, pessoasSalvas);
      const funcao = tipo === 'direcao' ? 'Direção' : 'Ator/Atriz';
      pessoasSalvas[id] = { nome: nome, funcao: funcao, foto: foto || '' };
      PESSOAS[id] = [nome, funcao, foto || ''];
    } else if (foto && !PESSOAS[id][2]) {
      pessoasSalvas[id] = Object.assign({}, pessoasSalvas[id], { foto: foto });
      PESSOAS[id][2] = foto;
    }
    return id;
  }

  const nomeDiretor = campoDiretor.value.trim();
  const diretorId = nomeDiretor ? resolverPessoa(nomeDiretor, 'direcao', campoFotoDiretor.obter()) : '';
  const elenco = integrantes.map(function (integrante) {
    return [resolverPessoa(integrante.nome, 'elenco', integrante.foto), integrante.papel];
  });
  const salvouPessoas = gravarLocal(CHAVE_PESSOAS, pessoasSalvas);

  const novo = {
    id: gerarId(titulo),
    titulo: titulo,
    ano: ano,
    generos: generos,
    duracao: duracao + ' min',
    classificacao: classificacao,
    aviso: classificacao === 'L' ? 'Livre para todos os públicos.' : 'Não recomendado para menores de ' + classificacao + ' anos.',
    nota: null,
    sinopse: sinopse,
    selo: 'Novo no CinePoca',
    subtexto: '',
    imagem: imagemEnviada,
    cor: imagemEnviada ? '' : campoPaleta.value,
    destaque: false,
    cadastrado: true,
    diretor: diretorId,
    elenco: elenco
  };

  const extras = lerLocal(CHAVE_EXTRAS, []);
  extras.push(novo);
  const salvouFilme = gravarLocal(CHAVE_EXTRAS, extras);
  const salvou = salvouFilme && salvouPessoas;

  filmes = meusFilmes();
  if (!salvouFilme) filmes.push(Object.assign({ sinopseOriginal: novo.sinopse }, novo));
  formularioFilme.reset();
  preencherListas();
  atualizarPainel();

  window.location.hash = 'aba-painel';
  // O aviso de sucesso aparece no painel, que é a aba exibida agora.
  if (salvou) {
    mostrarAvisoPainel('“' + novo.titulo + '” foi cadastrado e já aparece no catálogo.', 'ok', 'filme.html?filme=' + encodeURIComponent(novo.id), 'Ver ficha do filme');
  } else {
    mostrarAvisoPainel('“' + novo.titulo + '” foi adicionado só nesta sessão: o navegador não permitiu salvar tudo (tente fotos menores).', 'info');
  }
});

// ---------- Início ----------
document.getElementById('saudacao').textContent = 'Cadastre filmes novos, edite sinopses e exclua os filmes que você cadastrou. As mudanças ficam salvas neste navegador.';
montarCampos();
adicionarLinhaElenco();
atualizarPainel();
mostrarAba();
window.addEventListener('hashchange', mostrarAba);