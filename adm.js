// Painel do administrador. Os filmes vêm de dados.js (mesma fonte do catálogo):
// remover um filme aqui o tira do catálogo (fica salvo neste navegador).

const usuariosDemo = [
  { nome: 'Rafael Tavares Viana', email: 'rafael.viana@estudante.iftm.edu.br', perfil: 'Usuário' },
  { nome: 'Bebeca', email: 'eusoubebecaeueusoubebeca@gmail.com', perfil: 'Produtor' },
  { nome: 'Cricia', email: 'criciafelicio@gmail.com', perfil: 'Administrador' }
];

const SECOES = ['sec-dashboard', 'sec-filmes', 'sec-cadastrar', 'sec-usuarios', 'sec-sistema'];
const corpoFilmes = document.getElementById('tabela-filmes-body');
const corpoUsuarios = document.getElementById('tabela-usuarios-body');
let filmesAtuais = carregarFilmes(false);

// ---------- Navegação por hash ----------
function mostrarSecao() {
  const hash = window.location.hash.slice(1);
  const alvo = SECOES.indexOf(hash) === -1 ? 'sec-dashboard' : hash;
  SECOES.forEach(function (id) {
    const secao = document.getElementById(id);
    secao.classList.toggle('ativa', id === alvo);
    secao.classList.toggle('oculto', id !== alvo);
  });
  // "Cadastrar filme" faz parte de Gerenciar Filmes, então esse item do menu continua marcado.
  const itemMenu = alvo === 'sec-cadastrar' ? 'sec-filmes' : alvo;
  document.querySelectorAll('.sidebar-nav .nav-btn').forEach(function (link) {
    const ativo = link.getAttribute('href') === '#' + itemMenu;
    link.classList.toggle('ativo', ativo);
    if (ativo) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

// ---------- Tabelas ----------
function celulaTexto(linha, valor) {
  const celula = document.createElement('td');
  celula.textContent = valor;
  linha.appendChild(celula);
}

function botaoRemover(aoConfirmar, mensagem) {
  const celula = document.createElement('td');
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'btn btn-perigo';
  botao.textContent = 'Remover';
  botao.addEventListener('click', function () {
    if (window.confirm(mensagem)) aoConfirmar();
  });
  celula.appendChild(botao);
  return celula;
}

function mostrarFilmes(lista) {
  corpoFilmes.textContent = '';
  if (lista.length === 0) {
    const linha = document.createElement('tr');
    const celula = document.createElement('td');
    celula.colSpan = 5;
    celula.textContent = 'Nenhum filme encontrado.';
    linha.appendChild(celula);
    corpoFilmes.appendChild(linha);
    return;
  }
  lista.forEach(function (filme) {
    const linha = document.createElement('tr');
    celulaTexto(linha, filme.id);
    celulaTexto(linha, filme.titulo);
    celulaTexto(linha, String(filme.ano));
    celulaTexto(linha, rotuloClassificacao(filme.classificacao));
    linha.appendChild(botaoRemover(function () {
      const removidos = lerLocal(CHAVE_REMOVIDOS, []);
      if (removidos.indexOf(filme.id) === -1) removidos.push(filme.id);
      gravarLocal(CHAVE_REMOVIDOS, removidos);
      filmesAtuais = carregarFilmes(false);
      atualizarAdmin();
    }, 'Remover "' + filme.titulo + '" do catálogo? Você pode restaurar em Sistema.'));
    corpoFilmes.appendChild(linha);
  });
}

function mostrarUsuarios(lista) {
  corpoUsuarios.textContent = '';
  lista.forEach(function (usuario) {
    const linha = document.createElement('tr');
    celulaTexto(linha, usuario.nome);
    celulaTexto(linha, usuario.email);
    const celulaPerfil = document.createElement('td');
    const perfil = document.createElement('span');
    perfil.className = usuario.perfil === 'Administrador' ? 'badge badge-adm' : 'badge';
    perfil.textContent = usuario.perfil;
    celulaPerfil.appendChild(perfil);
    linha.appendChild(celulaPerfil);
    linha.appendChild(botaoRemover(function () {
      usuariosDemo.splice(usuariosDemo.indexOf(usuario), 1);
      atualizarAdmin();
    }, 'Remover este usuário da lista demonstrativa?'));
    corpoUsuarios.appendChild(linha);
  });
}

// Avaliações: 2 iniciais por filme do catálogo original (os cadastrados por produtores
// começam sem comentários) + as que o público salvou neste navegador.
function contarAvaliacoes() {
  let total = filmesAtuais.filter(function (filme) { return !filme.cadastrado; }).length * 2;
  filmesAtuais.forEach(function (filme) {
    const salvas = lerLocal('cinepoca-notas-' + filme.id, []);
    if (Array.isArray(salvas)) total += salvas.length;
  });
  return total;
}

function atualizarAdmin() {
  const buscaFilmes = document.getElementById('busca-filmes').value.toLowerCase();
  const buscaUsuarios = document.getElementById('busca-usuarios').value.toLowerCase();
  mostrarFilmes(filmesAtuais.filter(function (filme) {
    return (filme.titulo + ' ' + filme.ano + ' ' + filme.id).toLowerCase().includes(buscaFilmes);
  }));
  mostrarUsuarios(usuariosDemo.filter(function (usuario) {
    return (usuario.nome + ' ' + usuario.email + ' ' + usuario.perfil).toLowerCase().includes(buscaUsuarios);
  }));
  document.getElementById('est-filmes').textContent = String(filmesAtuais.length);
  document.getElementById('est-usuarios').textContent = String(usuariosDemo.length);
  document.getElementById('est-pessoas').textContent = String(Object.keys(PESSOAS).filter(function (id) { return filmografiaDe(id).length > 0; }).length);
  document.getElementById('est-avaliacoes').textContent = String(contarAvaliacoes());
}

document.getElementById('busca-filmes').addEventListener('input', atualizarAdmin);
document.getElementById('busca-usuarios').addEventListener('input', atualizarAdmin);

document.getElementById('btn-restaurar').addEventListener('click', function () {
  if (!window.confirm('Apagar filmes cadastrados, sinopses editadas, filmes removidos e avaliações salvas neste navegador?')) return;
  try {
    Object.keys(localStorage).filter(function (chave) {
      return chave === CHAVE_EXTRAS || chave === CHAVE_SINOPSES || chave === CHAVE_REMOVIDOS || chave === CHAVE_PESSOAS || chave.indexOf('cinepoca-notas-') === 0;
    }).forEach(function (chave) { localStorage.removeItem(chave); });
  } catch (erro) {
    /* sem acesso ao armazenamento: nada para limpar */
  }
  filmesAtuais = carregarFilmes(false);
  atualizarAdmin();
  const aviso = document.getElementById('aviso-sistema');
  aviso.textContent = 'Dados de demonstração restaurados.';
  aviso.className = 'alerta alerta-ok';
});

// O formulário de cadastro (adm-cadastro.js) avisa quando um filme novo é salvo.
window.addEventListener('cinepoca:filmes-alterados', function () {
  filmesAtuais = carregarFilmes(false);
  atualizarAdmin();
});

atualizarAdmin();
mostrarSecao();
window.addEventListener('hashchange', mostrarSecao);