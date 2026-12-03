.pagina-admin {
  min-height: 100vh;
  display: flex;
  flex-direction: row;
  margin: 0;
  overflow-x: hidden;
}

.sidebar {
  position: sticky;
  top: 0;
  display: flex;
  flex: 0 0 260px;
  flex-direction: column;
  width: 260px;
  height: 100vh;
  height: 100dvh;
  background: rgba(38, 33, 34, 0.96);
  border-right: 1px solid var(--borda);
  box-shadow: 12px 0 36px rgba(0, 0, 0, 0.2);
  z-index: 5;
}

.sidebar-logo {
  padding: 26px 36px 26px 22px;
  border-bottom: 1px solid var(--borda);
}

.sidebar-logo h2 {
  color: var(--texto);
  margin: 0;
  font-size: 1.45rem;
  letter-spacing: 0.03em;
}

.sidebar-logo span {
  display: inline-block;
  margin-left: 4px;
  padding: 3px 7px;
  border: 1px solid rgba(255, 210, 26, 0.28);
  border-radius: 6px;
  background: rgba(255, 210, 26, 0.1);
  color: var(--amarelo);
  font-size: 0.7rem;
  vertical-align: middle;
}

.sidebar-nav {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  padding: 22px 30px 22px 12px;
}

.nav-btn {
  display: block;
  min-height: 46px;
  text-decoration: none;
  padding: 11px 14px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: var(--texto-2);
  text-align: left;
  font-size: 0.96rem;
  transition: color 0.18s, background 0.18s, border-color 0.18s, transform 0.18s;
}

.nav-btn:hover {
  color: var(--texto);
  background: rgba(255, 255, 255, 0.045);
  transform: translateX(2px);
}

.nav-btn.ativo {
  border-color: rgba(255, 210, 26, 0.2);
  background: linear-gradient(100deg, rgba(255, 210, 26, 0.16), rgba(255, 138, 36, 0.09));
  color: var(--amarelo);
  font-weight: 750;
  box-shadow: inset 3px 0 var(--amarelo), 0 6px 20px rgba(0, 0, 0, 0.16);
}

.sidebar-footer {
  padding: 18px 36px 18px 18px;
  border-top: 1px solid var(--borda);
}

.sidebar-footer p {
  margin-bottom: 12px;
  color: var(--texto);
  font-size: 0.9rem;
  overflow-wrap: anywhere;
}

.sidebar-footer .btn {
  width: 100%;
}

.admin-conteudo {
  flex: 1;
  min-width: 0;
  padding: clamp(22px, 4vw, 48px);
  overflow-y: auto;
}

.admin-secao {
  display: none;
  max-width: 1440px;
  margin-inline: auto;
  animation: admin-entrada 0.25s ease both;
}

.admin-secao.ativa {
  display: block;
}

.admin-secao:target {
  display: block !important;
}

body:has(.admin-secao:target:not(#sec-dashboard)) #sec-dashboard {
  display: none;
}

body:has(#sec-filmes:target) .sidebar-nav a[href="#sec-filmes"],
body:has(#sec-usuarios:target) .sidebar-nav a[href="#sec-usuarios"],
body:has(#sec-sistema:target) .sidebar-nav a[href="#sec-sistema"] {
  border-color: rgba(255, 210, 26, 0.2);
  background: linear-gradient(100deg, rgba(255, 210, 26, 0.16), rgba(255, 138, 36, 0.09));
  color: var(--amarelo);
  font-weight: 750;
  box-shadow: inset 3px 0 var(--amarelo), 0 6px 20px rgba(0, 0, 0, 0.16);
}

body:has(.admin-secao:target:not(#sec-dashboard)) .sidebar-nav a.ativo {
  border-color: transparent;
  background: transparent;
  color: var(--texto-2);
  font-weight: 400;
  box-shadow: none;
}

@keyframes admin-entrada {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.admin-secao h1 {
  margin-bottom: 8px;
  font-size: clamp(1.65rem, 3vw, 2.25rem);
  letter-spacing: -0.035em;
}

.sobretitulo {
  margin-bottom: 7px;
  color: var(--amarelo);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.cabecalho-secao {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 24px;
}

.cabecalho-secao > div > .texto-suave {
  margin-top: 8px;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
  gap: 18px;
  margin-top: 28px;
}

.card-estatistica {
  position: relative;
  min-height: 150px;
  padding: 22px;
  overflow: hidden;
  border: 1px solid rgba(255, 210, 26, 0.17);
  border-radius: 16px;
  background: linear-gradient(140deg, rgba(66, 57, 58, 0.94), rgba(47, 41, 42, 0.96));
  box-shadow: 0 14px 35px rgba(0, 0, 0, 0.2);
}

.card-estatistica::after {
  position: absolute;
  right: -34px;
  bottom: -54px;
  width: 128px;
  height: 128px;
  border: 1px solid rgba(255, 210, 26, 0.13);
  border-radius: 50%;
  box-shadow: 0 0 0 16px rgba(255, 210, 26, 0.025), 0 0 0 34px rgba(255, 138, 36, 0.025);
  content: "";
  pointer-events: none;
}

.card-estatistica h3 {
  color: var(--texto-2);
  font-size: 0.88rem;
  font-weight: 650;
}

.card-estatistica p {
  margin-top: 14px;
  color: var(--amarelo);
  font-size: clamp(2.1rem, 5vw, 2.8rem);
  font-weight: 800;
  line-height: 1;
  text-shadow: 0 0 22px rgba(255, 210, 26, 0.2);
}

.filtro-tabela {
  display: grid;
  grid-template-columns: minmax(0, 420px);
  gap: 7px;
  margin: 0 0 14px;
}

.filtro-tabela label {
  color: var(--texto-2);
  font-size: 0.84rem;
  font-weight: 650;
}

.filtro-tabela input {
  border-color: var(--borda);
  background: rgba(50, 43, 44, 0.92);
}

.tabela-container {
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  border: 1px solid var(--borda);
  border-radius: 14px;
  background: rgba(47, 41, 42, 0.88);
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.2);
  -webkit-overflow-scrolling: touch;
}

.tabela-admin {
  width: 100%;
  min-width: 620px;
  border-collapse: collapse;
  color: var(--texto);
}

.tabela-admin th,
.tabela-admin td {
  padding: 15px 17px;
  border-bottom: 1px solid rgba(99, 57, 43, 0.7);
  text-align: left;
  vertical-align: middle;
}

.tabela-admin th {
  background: rgba(34, 30, 31, 0.78);
  color: var(--amarelo);
  font-size: 0.76rem;
  font-weight: 750;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  white-space: nowrap;
}

.tabela-admin tbody tr:last-child td {
  border-bottom: 0;
}

.tabela-admin tbody tr:hover td {
  background: rgba(255, 210, 26, 0.035);
}

.tabela-admin td strong {
  overflow-wrap: anywhere;
}

.badge {
  display: inline-block;
  padding: 4px 9px;
  border: 1px solid rgba(255, 210, 26, 0.16);
  border-radius: 999px;
  background: rgba(255, 210, 26, 0.1);
  color: #ffe8a3;
  font-size: 0.78rem;
  font-weight: 700;
}

.badge-adm {
  border-color: rgba(255, 48, 56, 0.28);
  background: rgba(255, 48, 56, 0.14);
  color: #ffb0a0;
}

.btn-perigo {
  padding: 9px 13px;
  border: 1px solid rgba(255, 48, 56, 0.54);
  border-radius: 9px;
  background: rgba(255, 48, 56, 0.08);
  color: #ffb0a0;
  font-weight: 700;
  transition: background 0.18s, color 0.18s, transform 0.18s;
}

.btn-perigo:hover {
  transform: translateY(-1px);
  background: var(--vermelho);
  color: #fff;
}

.btn-primario {
  border: 1px solid rgba(255, 210, 26, 0.44);
  border-radius: 10px;
  background: linear-gradient(120deg, #ffd21a, #ff8a24);
  color: #160a00;
  font-weight: 800;
  box-shadow: 0 8px 22px rgba(255, 210, 26, 0.14);
}

.btn-primario:hover {
  background: linear-gradient(120deg, #ffda66, #ff9f57);
}

.card-perigo {
  max-width: 760px;
  margin-top: 22px;
  padding: clamp(18px, 4vw, 26px);
  border: 1px solid rgba(255, 48, 56, 0.3);
  border-radius: 15px;
  background: linear-gradient(135deg, rgba(255, 48, 56, 0.12), rgba(47, 41, 42, 0.9));
}

.card-perigo h3 {
  margin: 0 0 8px;
  color: #ffb0a0;
}

.card-perigo p {
  margin-bottom: 18px;
  color: var(--texto-2);
}

@media (max-width: 760px) {
  .pagina-admin {
    display: block;
    min-height: 100vh;
  }

  .sidebar {
    position: sticky;
    top: 0;
    z-index: 20;
    width: 100%;
    height: auto;
    border-right: 0;
    border-bottom: 1px solid var(--borda);
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.3);
  }

  .sidebar-logo {
    padding: 13px 18px 10px;
    border-bottom: 0;
  }

  .sidebar-logo h2 {
    font-size: 1.2rem;
  }

  .sidebar-nav {
    flex: none;
    flex-direction: row;
    gap: 6px;
    padding: 0 12px 10px;
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    scrollbar-width: thin;
  }

  .nav-btn {
    flex: 0 0 auto;
    min-height: 40px;
    padding: 9px 12px;
    white-space: nowrap;
    font-size: 0.86rem;
  }

  .nav-btn:hover {
    transform: none;
  }

  .nav-btn.ativo {
    box-shadow: inset 0 -2px var(--amarelo);
  }

  .sidebar-footer {
    position: absolute;
    top: 7px;
    right: 12px;
    display: flex;
    align-items: center;
    gap: 9px;
    max-width: 58%;
    padding: 0;
    border: 0;
  }

  .sidebar-footer p {
    max-width: 145px;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 0.78rem;
  }

  .sidebar-footer .btn {
    width: auto;
    min-height: 36px;
    padding: 7px 10px;
    font-size: 0.78rem;
    white-space: nowrap;
  }

  .admin-conteudo {
    padding: 25px 18px 40px;
    overflow: visible;
  }
}

@media (max-width: 480px) {
  .sidebar-footer {
    position: static;
    justify-content: space-between;
    max-width: none;
    padding: 0 14px 10px;
  }

  .sidebar-footer p {
    max-width: 60%;
  }

  .admin-conteudo {
    padding: 22px 13px 32px;
  }

  .cabecalho-secao {
    align-items: flex-start;
    flex-direction: column;
  }

  .cabecalho-secao > .btn,
  .cabecalho-secao > a.btn {
    width: 100%;
  }

  .cards-grid {
    grid-template-columns: 1fr;
    gap: 12px;
    margin-top: 20px;
  }

  .card-estatistica {
    min-height: 125px;
    padding: 18px;
  }

  .tabela-admin th,
  .tabela-admin td {
    padding: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .admin-secao {
    animation: none;
  }
}

/* Fita de filme na lateral da barra (o fundo da página é o mesmo das outras telas) */
.sidebar::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  width: 16px;
  background: var(--fita-v) 0 0 / 16px auto repeat-y;
  pointer-events: none;
}

@media (max-width: 760px) {
  .sidebar::after { display: none; }
}

/* ---------- Formulário de cadastrar filme ---------- */
.form-filme {
  gap: 20px;
}

.grade-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.admin-secao fieldset {
  border: 0;
  min-width: 0;
}

.admin-secao legend.rotulo {
  margin-bottom: 8px;
  padding: 0;
  font-size: 0.9rem;
  font-weight: 600;
}

.admin-secao legend small {
  color: var(--texto-2);
  font-weight: 400;
}

.checks {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.check-chip {
  position: relative;
}

.check-chip input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.check-chip span {
  display: inline-block;
  padding: 8px 14px;
  border: 1.5px solid var(--borda);
  border-radius: 999px;
  background: var(--cinza-2);
  font-size: 0.88rem;
  font-weight: 600;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}

.check-chip input:checked + span {
  border-color: var(--amarelo);
  background: var(--amarelo);
  color: #111;
}

.check-chip input:focus-visible + span {
  outline: 3px solid var(--amarelo);
  outline-offset: 2px;
}

.elenco-linhas {
  display: grid;
  gap: 14px;
  margin-bottom: 10px;
}

.elenco-item {
  display: grid;
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--borda);
  border-radius: 10px;
  background: var(--cinza-2);
}

.elenco-linha {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 10px;
  align-items: center;
}

.foto-pessoa {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.foto-pessoa-previa {
  width: 56px;
  height: 56px;
  flex: none;
  overflow: hidden;
  border: 1px solid var(--borda);
  border-radius: 50%;
  background: var(--cinza-3);
}

.foto-pessoa-previa img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.foto-pessoa-campos {
  display: grid;
  flex: 1 1 220px;
  gap: 6px;
  min-width: 0;
}

.foto-pessoa-campos label {
  font-size: 0.85rem;
  font-weight: 600;
}

.foto-pessoa-campos small {
  color: var(--texto-2);
  font-size: 0.78rem;
}

.poster-editor {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 20px;
  align-items: start;
}

.poster-previa {
  overflow: hidden;
  aspect-ratio: 2 / 3;
  border: 1px solid var(--borda);
  border-radius: 10px;
  background: var(--cinza-3);
}

.poster-previa img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.poster-opcoes {
  display: grid;
  gap: 8px;
}

.poster-opcoes label {
  font-size: 0.9rem;
  font-weight: 600;
}

.form-acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 719px) {
  .grade-2,
  .poster-editor {
    grid-template-columns: 1fr;
  }

  .elenco-linha {
    grid-template-columns: 1fr auto;
  }

  .elenco-linha input[list] {
    grid-column: 1 / -1;
  }

  .poster-previa {
    width: 140px;
  }

  .form-acoes .btn {
    flex: 1 1 100%;
  }
}   