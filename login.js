(function () {
  'use strict';

  const parametros = new URLSearchParams(window.location.search);
  const cadastro = parametros.get('modo') === 'registro';
  const loginForm = document.getElementById('form-login');
  const registroForm = document.getElementById('form-registro');
  const titulo = document.getElementById('login-titulo');
  const subtitulo = document.getElementById('login-subtitulo');
  const alerta = document.getElementById('login-alerta');

  loginForm.classList.toggle('oculto', cadastro);
  registroForm.classList.toggle('oculto', !cadastro);
  titulo.textContent = cadastro ? 'Criar conta' : 'Entrar no CinePoca';
  subtitulo.textContent = cadastro
    ? 'Cadastro demonstrativo: nenhum dado será salvo.'
    : 'Escolha um perfil para acessar a página correspondente.';
  document.title = (cadastro ? 'Criar conta' : 'Entrar') + ' — CinePoca';

  function mostrarAviso(mensagem, tipo) {
    alerta.textContent = mensagem;
    alerta.className = 'alerta alerta-' + tipo;
  }

  loginForm.addEventListener('submit', function (evento) {
    evento.preventDefault();
    const perfil = document.getElementById('login-perfil').value;
    const destinos = {
      usuario: 'catalogo.html',
      produtor: 'produtor.html',
      adm: 'adm.html'
    };

    if (!destinos[perfil]) {
      mostrarAviso('Selecione um perfil para entrar.', 'erro');
      return;
    }

    const email = document.getElementById('login-email').value.trim();
    try {
      sessionStorage.setItem('cinepoca-sessao', JSON.stringify({ nome: email.split('@')[0] || 'visitante', perfil: perfil }));
    } catch (erro) {
      /* sem sessionStorage: o site funciona do mesmo jeito, só sem o nome no menu */
    }
    window.location.href = destinos[perfil];
  });

  registroForm.addEventListener('submit', function (evento) {
    evento.preventDefault();
    const senha = document.getElementById('reg-senha').value;
    const confirmar = document.getElementById('reg-confirmar').value;

    if (senha !== confirmar) {
      mostrarAviso('As senhas não coincidem.', 'erro');
      return;
    }

    mostrarAviso('Cadastro demonstrativo concluído. Nenhum dado foi salvo.', 'ok');
    registroForm.reset();
  });
})();
