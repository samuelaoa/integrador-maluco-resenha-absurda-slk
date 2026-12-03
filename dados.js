// ==========================================================================
// dados.js — CinePoca
// FONTE ÚNICA de filmes e pessoas. Todas as páginas leem daqui.
//
// FILMES_BASE — campos de cada filme:
//   id            identificador usado na URL (filme.html?filme=ID)
//   classificacao 'L', '10', '12', '14', '16', '18' ou 'ND' (não classificado)
//   nota          nota da crítica, de 0 a 10
//   imagem        caminho do pôster (ex.: 'img/orbita.jpg'); '' usa o pôster desenhado
//   destaque      true no filme do banner do catálogo (só um)
//   diretor       id em PESSOAS ('' se ainda não houver)
//   elenco        [[idEmPESSOAS, 'Personagem'], ...]
//
// Todo id usado em diretor/elenco precisa existir em PESSOAS.
// ==========================================================================

const FILMES_BASE = [
  // AÇÃO / FICÇÃO CIENTÍFICA / AVENTURA
  {
    id: 'vingadores-ultimato',
    titulo: 'Vingadores: Ultimato',
    ano: 2019,
    generos: ['Ação', 'Aventura', 'Ficção científica'],
    duracao: '181 min',
    classificacao: '12',
    aviso: 'Não recomendado para menores de 12 anos.',
    nota: 8.4,
    sinopse: 'Após os eventos devastadores de Vingadores: Guerra Infinita, o universo está em ruínas. Com a ajuda de aliados, os Vingadores se reúnem para desfazer as ações de Thanos e restaurar a ordem.',
    selo: 'O fim de uma era',
    subtexto: 'Vingadores, avante!',
    imagem: 'https://media.vogue.mx/photos/5cc326b7224e5635d0ca74b9/master/pass/avengers-endgame.jpg',
    destaque: true,
    diretor: 'russos',
    elenco: [['robert', 'Tony Stark'], ['chris', 'Steve Rogers'], ['scarlett', 'Natasha Romanoff'], ['mark', 'Bruce Banner']]
  },
  {
    id: 'pulp-fiction',
    titulo: 'Pulp Fiction: Tempo de Violência',
    ano: 1994,
    generos: ['Crime', 'Drama'],
    duracao: '154 min',
    classificacao: '18',
    aviso: 'Não recomendado para menores de 18 anos.',
    nota: 8.8,
    sinopse: 'As vidas de dois assassinos da máfia, um boxeador, um gângster e sua esposa, e um par de bandidos se entrelaçam em quatro histórias de violência e redenção.',
    selo: 'Uma obra de Quentin Tarantino',
    subtexto: 'Histórias que se cruzam',
    imagem: 'https://movieposterhub.com/cdn/shop/files/PulpFictionMiramax_1994RolledU.SOneSheet.jpg?v=1706589911&width=1024',
    destaque: false,
    diretor: 'tarantino',
    elenco: [['travolta', 'Vincent Vega'], ['samuel', 'Jules Winnfield'], ['uma', 'Mia Wallace'], ['bruce', 'Butch Coolidge']]
  },
  {
    id: 'batman-cavaleiro',
    titulo: 'Batman: O Cavaleiro das Trevas',
    ano: 2008,
    generos: ['Ação', 'Crime', 'Drama'],
    duracao: '152 min',
    classificacao: '12',
    aviso: 'Não recomendado para menores de 12 anos.',
    nota: 9.1,
    sinopse: 'Com a ajuda do tenente Jim Gordon e do promotor público Harvey Dent, Batman tenta acabar com o crime de Gotham. Mas o Coringa lança a cidade no caos e ameaça destruir a ordem que os três tentam manter.',
    selo: 'Por Christopher Nolan',
    subtexto: 'Por que tão sério?',
    imagem: 'https://filmartgallery.com/cdn/shop/files/The-Dark-Knight-Vintage-Movie-Poster-Original_96d3cfa1_5000x.jpg?v=1773198168',
    destaque: false,
    diretor: 'nolan',
    elenco: [['christian', 'Bruce Wayne'], ['heath', 'Coringa'], ['eckhart', 'Harvey Dent'], ['gary', 'Jim Gordon']]
  },
  {
    id: 'matrix',
    titulo: 'Matrix',
    ano: 1999,
    generos: ['Ação', 'Ficção científica'],
    duracao: '136 min',
    classificacao: '14',
    aviso: 'Não recomendado para menores de 14 anos.',
    nota: 8.7,
    sinopse: 'Um hacker aprende com misteriosos rebeldes a verdadeira natureza de sua realidade e seu papel na guerra contra aqueles que a controlam.',
    selo: 'Desperte para a realidade',
    subtexto: 'A escolha é sua',
    imagem: 'https://filmartgallery.com/cdn/shop/files/The-Matrix-Vintage-Movie-Poster-Original_47d8b027.jpg?v=1741771582&width=1200',
    destaque: false,
    diretor: 'wachowski',
    elenco: [['keanu', 'Neo'], ['laurence', 'Morpheus'], ['carrie', 'Trinity'], ['hugo', 'Agente Smith']]
  },
  {
    id: 'odisseia',
    titulo: 'A Odisseia',
    ano: 2026,
    generos: ['Ação', 'Aventura', 'Fantasia'],
    duracao: '172 min',
    classificacao: '18',
    aviso: 'Não recomendado para menores de 18 anos.',
    nota: 8.4,
    sinopse: 'Após a Guerra de Troia, Odisseu enfrenta uma perigosa viagem de volta a Ítaca, encontrando criaturas como o Ciclope Polifemo, as sereias e Calipso pelo caminho.',
    selo: 'De Christopher Nolan',
    subtexto: 'Uma jornada lendária',
    imagem: 'https://dx35vtwkllhj9.cloudfront.net/universalstudios/the-odyssey/images/regions/ca/onesheet.jpg',
    destaque: false,
    diretor: 'nolan',
    elenco: [['matt', 'Odisseu'], ['anne', 'Penélope'], ['tom', 'Telêmaco']]
  },

  // TERROR / SUSPENSE
  {
    id: 'obsessao',
    titulo: 'Obsessão',
    ano: 2025,
    generos: ['Terror', 'Suspense'],
    duracao: '109 min',
    classificacao: '18',
    aviso: 'Não recomendado para menores de 18 anos.',
    nota: 7.8,
    sinopse: 'Quando um romântico incurável faz um pedido para que sua paixão de longa data se apaixone por ele, um encantamento sinistro se desencadeia.',
    selo: 'O medo tem muitas formas',
    subtexto: 'Nem todo desejo deve ser realizado',
    imagem: 'https://images.contentstack.io/v3/assets/blt223a4a92692ca457/blt266ea84379938936/69b0b06de361980008b94081/GS_FOCUS_OBS_1080x1600_PAYOFF_DIGI_FIN01_Sm.jpg?branch=production',
    destaque: false,
    diretor: '',
    elenco: []
  },
  {
    id: 'hereditario',
    titulo: 'Hereditário',
    ano: 2018,
    generos: ['Terror', 'Drama'],
    duracao: '127 min',
    classificacao: '16',
    aviso: 'Não recomendado para menores de 16 anos.',
    nota: 7.3,
    sinopse: 'Após a morte da matriarca da família, os Graham começam a se desintegrar. Mesmo depois de sua morte, ela continua lançando uma sombra sobre a família, enquanto acontecimentos perturbadores tomam conta da casa.',
    selo: 'Uma experiência perturbadora',
    subtexto: 'Algumas coisas são inevitáveis',
    imagem: 'https://m.media-amazon.com/images/M/MV5BNTEyZGQwODctYWJjZi00NjFmLTg3YmEtMzlhNjljOGZhMWMyXkEyXkFqcGc%40._V1_.jpg',
    destaque: false,
    diretor: 'ari',
    elenco: [['toni', 'Annie Graham'], ['alex', 'Peter Graham'], ['gabriel', 'Steve Graham'], ['milly', 'Charlie Graham']]
  },
  {
    id: 'midsommar',
    titulo: 'Midsommar: O Mal Não Espera a Noite',
    ano: 2019,
    generos: ['Terror', 'Drama'],
    duracao: '148 min',
    classificacao: '18',
    aviso: 'Não recomendado para menores de 18 anos.',
    nota: 7.1,
    sinopse: 'Uma jovem acompanha o namorado em uma viagem de verão à Suécia, onde as coisas rapidamente saem do controle durante a visita a um festival em uma vila rural.',
    selo: 'O terror à luz do dia',
    subtexto: 'Bem-vindos ao festival',
    imagem: 'https://images.fandango.com/ImageRenderer/0/0/redesign/static/img/default_poster--dark-mode.png/0/images/masterrepository/Fandango/217742/Midsommar2019.jpg',
    destaque: false,
    diretor: 'ari',
    elenco: [['florence', 'Dani Ardor'], ['jack', 'Christian'], ['will', 'Josh'], ['vilhelm', 'Pelle']]
  },
  {
    id: 'resident-evil',
    titulo: 'Resident Evil: O Hóspede Maldito',
    ano: 2002,
    generos: ['Terror', 'Ação'],
    duracao: '100 min',
    classificacao: '16',
    aviso: 'Não recomendado para menores de 16 anos.',
    nota: 6.6,
    sinopse: 'Uma unidade militar especial luta contra um supercomputador poderoso e fora de controle e contra cientistas que se transformaram em criaturas após um acidente em um laboratório.',
    selo: 'O mal está dentro',
    subtexto: 'Sobreviva ao pesadelo',
    imagem: 'https://i.ebayimg.com/images/g/XKsAAOSwhENhh3S5/s-l1200.jpg',
    destaque: false,
    diretor: 'anderson',
    elenco: [['milla', 'Alice'], ['michelle', 'Rain'], ['eric', 'Matt'], ['colin', 'One']]
  },
  {
    id: 'jogos-mortais',
    titulo: 'Jogos Mortais',
    ano: 2004,
    generos: ['Terror', 'Suspense', 'Mistério'],
    duracao: '103 min',
    classificacao: '18',
    aviso: 'Não recomendado para menores de 18 anos.',
    nota: 7.6,
    sinopse: 'Dois homens acordam presos em um banheiro e descobrem que estão no centro de um jogo macabro criado por um assassino conhecido como Jigsaw.',
    selo: 'Que comecem os jogos',
    subtexto: 'Você valoriza sua vida?',
    imagem: 'https://m.media-amazon.com/images/M/MV5BYzE0MjQwN2EtM2VhMS00YTA1LWEzNTYtNGZjMGYzNmMwMTlkXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg',
    destaque: false,
    diretor: 'wan',
    elenco: [['cary', 'Lawrence Gordon'], ['leigh', 'Adam'], ['danny', 'David Tapp'], ['monica', 'Alison Gordon']]
  },
  {
    id: 'panico',
    titulo: 'Pânico',
    ano: 1996,
    generos: ['Terror', 'Suspense', 'Mistério'],
    duracao: '111 min',
    classificacao: '16',
    aviso: 'Não recomendado para menores de 16 anos.',
    nota: 7.5,
    sinopse: 'Na pequena cidade de Woodsboro, um assassino mascarado conhecido como Ghostface começa a perseguir estudantes. Um grupo de amigos precisa usar seu conhecimento sobre filmes de terror para descobrir quem está por trás da máscara.',
    selo: 'Qual é seu filme de terror favorito?',
    subtexto: 'Não atenda ao telefone',
    imagem: 'https://filmartgallery.com/cdn/shop/files/Scream-Vintage-Movie-Poster-Original_64ef2d9f.jpg?v=1741768211',
    destaque: false,
    diretor: 'craven',
    elenco: [['neve', 'Sidney Prescott'], ['courteney', 'Gale Weathers'], ['david', 'Dewey Riley'], ['skeet', 'Billy Loomis']]
  },

  // COMÉDIA
  {
    id: 'shrek',
    titulo: 'Shrek',
    ano: 2001,
    generos: ['Animação', 'Aventura', 'Comédia'],
    duracao: '90 min',
    classificacao: 'L',
    aviso: 'Livre para todos os públicos.',
    nota: 7.9,
    sinopse: 'Um lorde cruel expulsa criaturas de contos de fadas para o pântano de um ogro mal-humorado, que precisa partir em uma missão e resgatar uma princesa para recuperar sua terra.',
    selo: 'Uma aventura nada convencional',
        subtexto: 'O ogro mais famoso do cinema',
    imagem: 'https://www.posterpalace.com/cdn/shop/products/shrek-posterpalacecom-365199.jpg?v=1679247982',
    destaque: false,
    diretor: 'adamson',
    elenco: [['mike', 'Shrek'], ['eddie', 'Burro'], ['cameron', 'Princesa Fiona'], ['lithgow', 'Lord Farquaad']]
  },
  {
    id: 'spermageddon',
    titulo: 'Spermageddon',
    ano: 2024,
    generos: ['Animação', 'Comédia', 'Musical'],
    duracao: '80 min',
    classificacao: 'ND',
    aviso: 'Sem classificação indicativa disponível.',
    nota: 5.3,
    sinopse: 'Uma animação norueguesa de comédia que acompanha duas histórias paralelas em uma aventura de humor adulto e absurdo.',
    selo: 'Uma animação diferente',
    subtexto: 'Uma corrida extraordinária',
    imagem: 'https://m.media-amazon.com/images/M/MV5BY2Y0YjU2YTEtZjAyNi00Njg2LWIxNWEtOWE3ZTQwYWJiYTY0XkEyXkFqcGc%40._V1_.jpg',
    destaque: false,
    diretor: '',
    elenco: []
  },
  {
    id: 'kick-ass',
    titulo: 'Kick-Ass: Quebrando Tudo',
    ano: 2010,
    generos: ['Ação', 'Comédia', 'Crime'],
    duracao: '117 min',
    classificacao: '18',
    aviso: 'Não recomendado para menores de 18 anos.',
    nota: 7.6,
    sinopse: 'Dave Lizewski é um estudante do ensino médio e fã de quadrinhos que decide se tornar um super-herói, mesmo sem ter poderes, treinamento ou experiência.',
    selo: 'Heróis sem superpoderes',
    subtexto: 'Sem poderes. Sem limites.',
    imagem: 'https://artofthemovies.co.uk/cdn/shop/products/IMG_8140_Edited_2-137946.jpg?v=1611688138',
    destaque: false,
    diretor: 'vaughn',
    elenco: [['aaron-taylor', 'Dave Lizewski'], ['chloe', 'Hit-Girl'], ['nicholas', 'Big Daddy'], ['christopher', 'Red Mist']]
  },
  {
    id: 'branquelas',
    titulo: 'As Branquelas',
    ano: 2004,
    generos: ['Comédia', 'Crime'],
    duracao: '109 min',
    classificacao: '12',
    aviso: 'Não recomendado para menores de 12 anos.',
    nota: 6.0,
    sinopse: 'Dois agentes do FBI se disfarçam como duas socialites para proteger as irmãs Wilson de um plano de sequestro.',
    selo: 'Uma comédia inesquecível',
    subtexto: 'Alguém chamou a polícia?',
    imagem: 'https://www.moviemeter.com/images/cover/19000/19929.jpg?cb=1363640366',
    destaque: false,
    diretor: 'wayans',
    elenco: [['marlon', 'Marcus Copeland'], ['shawn', 'Kevin Copeland'], ['jaime', 'Heather Vandergeld'], ['maitland', 'Tiffany Wilson']]
  },
  {
    id: 'superbad',
    titulo: 'Superbad: É Hoje',
    ano: 2007,
    generos: ['Comédia'],
    duracao: '113 min',
    classificacao: '16',
    aviso: 'Não recomendado para menores de 16 anos.',
    nota: 7.6,
    sinopse: 'Dois estudantes inseparáveis precisam lidar com a ansiedade da separação depois que o plano de organizar uma festa dá errado.',
    selo: 'Uma noite inesquecível',
    subtexto: 'A última grande aventura',
    imagem: 'https://www.originalfilmart.com/cdn/shop/products/superbad_2007_original_film_art_5000x.jpg?v=1551806295',
    destaque: false,
    diretor: 'mottola',
    elenco: [['jonah', 'Seth'], ['michael', 'Evan'], ['christopher', 'McLovin']]
  },

  // ROMANCE / DRAMA
  {
    id: 'la-la-land',
    titulo: 'La La Land',
    ano: 2016,
    generos: ['Romance', 'Comédia', 'Drama'],
    duracao: '128 min',
    classificacao: '12',
    aviso: 'Não recomendado para menores de 12 anos.',
    nota: 8.0,
    sinopse: 'Um pianista de jazz e uma aspirante a atriz se apaixonam em Los Angeles enquanto perseguem seus sonhos e precisam lidar com as escolhas que moldam suas carreiras e seu relacionamento.',
    selo: 'Um sonho em Los Angeles',
    subtexto: 'A cidade das estrelas',
    imagem: 'https://cdn.posteritati.com/posters/000/000/068/608/la-la-land-md-web.jpg',
    destaque: false,
    diretor: 'chazelle',
    elenco: [['ryan', 'Sebastian'], ['emma', 'Mia'], ['legend', 'Keith'], ['rose', 'Laura']]
  },
  {
    id: 'como-eu-era-antes-de-voce',
    titulo: 'Como Eu Era Antes de Você',
    ano: 2016,
    generos: ['Romance', 'Drama'],
    duracao: '110 min',
    classificacao: '12',
    aviso: 'Não recomendado para menores de 12 anos.',
    nota: 7.4,
    sinopse: 'Uma jovem de uma pequena cidade começa a trabalhar como cuidadora e acompanhante de um banqueiro que ficou tetraplégico após um acidente. A convivência entre os dois transforma suas perspectivas sobre a vida.',
    selo: 'Uma história emocionante',
    subtexto: 'Você mudou minha vida',
    imagem: 'https://www.broadway-trier.de/fileadmin/broadway/import/_processed_/3/f/csm_fw7big_03_e84ad0f698.jpg',
    destaque: false,
    diretor: 'sharrock',
    elenco: [['emilia', 'Louisa Clark'], ['sam', 'Will Traynor'], ['stephen', 'Nathan'], ['janet', 'Camilla Traynor']]
  },
  {
    id: 'cinco-passos',
    titulo: 'A Cinco Passos de Você',
    ano: 2019,
    generos: ['Romance', 'Drama'],
    duracao: '116 min',
    classificacao: '12',
    aviso: 'Não recomendado para menores de 12 anos.',
    nota: 7.2,
    sinopse: 'Stella passa grande parte do tempo no hospital devido à fibrose cística e conhece Will, um jovem que tem a mesma doença. A aproximação entre os dois é limitada pelas regras necessárias para proteger sua saúde.',
    selo: 'Uma história de amor',
    subtexto: 'Um passo pode mudar tudo',
    imagem: 'https://tr.web.img4.acsta.net/img/a9/9e/a99ed0f54ddf92052e954c1262ab95a5.jpg',
    destaque: false,
    diretor: 'baldoni',
    elenco: [['haley', 'Stella Grant'], ['cole', 'Will Newman'], ['moises', 'Poe Ramirez'], ['kimberly', 'Barb']]
  },
  {
    id: '500-dias',
    titulo: '500 Dias com Ela',
    ano: 2009,
    generos: ['Romance', 'Comédia', 'Drama'],
    duracao: '95 min',
    classificacao: '12',
    aviso: 'Não recomendado para menores de 12 anos.',
    nota: 7.6,
    sinopse: 'Depois de ser deixado pela garota que considera sua alma gêmea, Tom Hansen relembra o relacionamento e tenta entender onde as coisas deram errado.',
    selo: 'Uma história sobre o amor',
    subtexto: 'Não é um conto de fadas',
    imagem: 'https://image.tmdb.org/t/p/original/28USFBOnuqqtRkL8ovly99L4ROD.jpg',
    destaque: false,
    diretor: 'webb',
    elenco: [['joseph', 'Tom Hansen'], ['zooey', 'Summer Finn'], ['geoffrey', 'McKenzie']]
  },
  {
    id: 'como-se-fosse-primeira-vez',
    titulo: 'Como Se Fosse a Primeira Vez',
    ano: 2004,
    generos: ['Romance', 'Comédia', 'Drama'],
    duracao: '99 min',
    classificacao: '12',
    aviso: 'Não recomendado para menores de 12 anos.',
    nota: 6.8,
    sinopse: 'Um veterinário se apaixona por uma mulher que tem perda de memória de curto prazo e, a cada dia, precisa encontrar uma nova maneira de fazê-la se apaixonar por ele.',
    selo: 'O amor recomeça todos os dias',
    subtexto: 'Todo dia é o primeiro encontro',
    imagem: 'https://www.originalfilmart.com/cdn/shop/products/50FirstDates_2004_original_film_art_97287c44-3a49-40fa-aa70-2eb4da5c66e0_5000x.jpg?v=1655320593',
    destaque: false,
    diretor: 'segal',
    elenco: [['adam', 'Henry Roth'], ['drew', 'Lucy Whitmore'], ['rob', 'Ula'], ['sean', 'Doug Whitmore']]
  }
];

const PESSOAS = {
  // Direção
  russos: ['Anthony e Joe Russo', 'Direção', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQhsQjRVJqa0AQRo0M8hsGGCj2G7ThBYR0BTkWPp_6CfMubfwXDHUaf9YYtyA9cMLPw5PvjQ5eus0Zln4w'],
  tarantino: ['Quentin Tarantino', 'Direção', 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Quentin_Tarantino_by_Gage_Skidmore.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  nolan: ['Christopher Nolan', 'Direção', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/ChristopherNolan-byPhilipRomano.jpg/960px-ChristopherNolan-byPhilipRomano.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail'],
  wachowski: ['Lilly e Lana Wachowski', 'Direção', 'https://grupogaydabahia.com.br/wp-content/uploads/2025/10/wachowski-lENA-LILLY.png'],
  ari: ['Ari Aster', 'Direção', 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSm-6MLfc4Mr0A8fv5cKx2tH9sU7DLZgRPYDU-ubkW01MLA7J-wBWce3HUDAJJpOkUuVVRCmo93pek3O3Q'],
  anderson: ['Paul W. S. Anderson', 'Direção', 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSL1VfxIiBndHdB_WEMZy6RoaKIyvt_jkcd75mls67xxoIRe9KR9FJfhxEhjD06ELjk3KklVFuy-RnbwtU'],
  wan: ['James Wan', 'Direção', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRbzKNVHxQH9SPfTpScUaS_XKL4F1mSyjA3EdnPpyv0ydBZXHgLFPjHMXe_irG1UJ0YYKE6ubX6n22msWE'],
  craven: ['Wes Craven', 'Direção', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSKFC0d22mxOFlxnGphZ7KyUcHxDgRmTG2M6l13EoL1wmvZIlYBr9kTnmMHlGUyDspdfM-qU4vzq62CkLg'],
  adamson: ['Andrew Adamson', 'Direção', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSjm-dQlBfRZr6C1V1ximYV7SWvMx1MRAy2Z-45sm5JcJZEW8wfH33CZRg7Nk3Lvkh3bWakTJHvQBrufJU'],
  vaughn: ['Matthew Vaughn', 'Direção', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Matthew_Vaughn_%2848017198166%29_CROPPED.jpg/960px-Matthew_Vaughn_%2848017198166%29_CROPPED.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail'],
  wayans: ['Keenen Ivory Wayans', 'Direção', 'https://upload.wikimedia.org/wikipedia/commons/c/c6/KeenenIvoryWayansHWOFMay2013.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  mottola: ['Greg Mottola', 'Direção', 'https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/65/20/55/19682539.jpg'],
  chazelle: ['Damien Chazelle', 'Direção', 'https://upload.wikimedia.org/wikipedia/commons/5/54/Damien_Chazelle_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  sharrock: ['Thea Sharrock', 'Direção', 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Thea_Sharrock_in_2016_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  baldoni: ['Justin Baldoni', 'Direção', 'https://br.web.img2.acsta.net/c_310_420/pictures/19/02/20/23/47/2495436.jpg'],
  webb: ['Marc Webb', 'Direção', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSzYye43EBfc2Sgu9zhB-QnQXhqC1-h6y4mPlFzPxhpI1mwJvpfyoOnzkEvBf1K2jJVGqcd_0QWUctbYvE'],
  segal: ['Peter Segal', 'Direção', 'https://br.web.img3.acsta.net/pictures/19/01/02/20/22/2734112.jpg'],

  // Elenco
  robert: ['Robert Downey Jr.', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/7/78/RobertDowneyJr-byPhilipRomano.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  chris: ['Chris Evans', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Chris_Evans_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  scarlett: ['Scarlett Johansson', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Scarlett_Johansson-8588.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  mark: ['Mark Ruffalo', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/6/61/Mark_Ruffalo_%2836243137665%29_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  travolta: ['John Travolta', 'Ator', 'https://f.i.uol.com.br/fotografia/2019/08/20/15663326675d5c56fb9d5bd_1566332667_3x2_rt.jpg'],
  samuel: ['Samuel L. Jackson', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/2/29/SamuelLJackson.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  uma: ['Uma Thurman', 'Atriz', 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQgOjhATkBQUSgt8OXPvdyYMFuCplPm4k6eJgyAG-6P6iMtVaO7KkKKsDovBBlSYG-e40RQAD4oOxrfoKI'],
  bruce: ['Bruce Willis', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Bruce_Willis_by_Gage_Skidmore_3.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  christian: ['Christian Bale', 'Ator', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Christian_Bale-7838.jpg/960px-Christian_Bale-7838.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail'],
  heath: ['Heath Ledger', 'Ator', 'https://rollingstone.com.br/wp-content/uploads/heath-leadger-deauville-festival-of-american-cinema-2001_getty_images_anthony_harvey.jpg'],
  eckhart: ['Aaron Eckhart', 'Ator', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Aaron_Eckhart_%2829830286295%29_%28cropped%29.jpg/960px-Aaron_Eckhart_%2829830286295%29_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail'],
  gary: ['Gary Oldman', 'Ator', 'https://br.web.img2.acsta.net/pictures/16/03/18/16/03/398105.jpg'],
  keanu: ['Keanu Reeves', 'Ator', 'https://br.web.img3.acsta.net/pictures/17/02/06/17/01/343859.jpg'],
  laurence: ['Laurence Fishburne', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Laurence_Fishburne_at_53rd_Saturn_Awards_2026.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  carrie: ['Carrie-Anne Moss', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/1/15/Carrie-Anne_Moss_May_2016.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  hugo: ['Hugo Weaving', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/9/9f/MJK_08925_Hugo_Weaving_%28Berlinale_2018%29_bw43.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  matt: ['Matt Damon', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/f/f9/MattDamon-byPhilipRomano2.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  anne: ['Anne Hathaway', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/d/da/Anne_Hathaway-_Press_conference_for_the_film_%22The_Devil_Wears_Prada_2%22_-_55194764955_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  tom: ['Tom Holland', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/1/18/TomHolland-byPhilipRomano.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  toni: ['Toni Collette', 'Atriz', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRgYjXbZjm6r_QQge22fxJlYyxPiA5KbEnOBzjKnVZRVG1ZIy9QsT9GuFrT00u73um-niXS8Mje6zh4zvg'],
  alex: ['Alex Wolff', 'Ator', 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTovTBP7RkH1bEsDgBnzW41tzI5vAOd8kKcJfGOxKKYXmiKY40iL6VhWKsWVAUDGqVl3D3ZTycEqncNrzs'],
  gabriel: ['Gabriel Byrne', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Gabriel_Byrne_2010.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  milly: ['Milly Shapiro', 'Atriz', 'https://br.web.img2.acsta.net/pictures/18/01/30/18/05/4895086.jpg'],
  florence: ['Florence Pugh', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/3/36/Florence_Pugh_2026.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  jack: ['Jack Reynor', 'Ator', 'https://images.mubicdn.net/images/cast_member/351400/cache-133975-1581023063/image-w856.jpg'],
  will: ['William Jackson Harper', 'Ator', 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTjkAdZlgczK9kOGhSY7DbspzDo7lr9wFnxQmcb7jq8xw2TkvNl6yrlhAdF4L5O7Q0UpskvdDbUPSJVqao'],
  vilhelm: ['Vilhelm Blomgren', 'Ator', 'https://images.mubicdn.net/images/cast_member/691067/cache-427664-1555096347/image-w856.jpg'],
  milla: ['Milla Jovovich', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Milla_Jovovich_-_Protector.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  michelle: ['Michelle Rodriguez', 'Atriz', 'https://br.web.img3.acsta.net/pictures/18/11/22/23/44/2914666.jpg'],
  eric: ['Eric Mabius', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/7/70/Eric_Mabius_%2828036548784%29_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  colin: ['Colin Salmon', 'Ator', 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQPIS_pw5Akz_tgl9MhL7mB2iphmCSniurYKgmNaw1j3eptTEoyO-yzUxIUt1oxiVu30JB2yU0JZ_eGtzA'],
  cary: ['Cary Elwes', 'Ator', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Cary_Elwes_September_2015.jpg/960px-Cary_Elwes_September_2015.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail'],
  leigh: ['Leigh Whannell', 'Ator', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTbRb7TYRqlH31B0G8dmo6nUsWLOrYd1gDPTDRYDgIHlfBX9SmTb-CqavnpN9utOZcSTzNdoohEtftfCtc'],
  danny: ['Danny Glover', 'Ator', 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTbDAxWAgf51jqjuZ_X3UYcj_rdHcas3RuDcC_2oc_JEqlOC1zOF3GcOGPBnNV2R_RwXbwAzuCnmksudM4'],
  monica: ['Monica Potter', 'Atriz', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTvY9qOdFv3JCkJYL8v4rxqub1YDy8pCS-IBl_qTKJUxH-OEkqnOeg-wKcVRlh2T5RPiyQwtvLI3N7UEiQ'],
  neve: ['Neve Campbell', 'Atriz', 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSjW-hKxfLxqXtMVFH3ZUMtyIClWAM1ZZpOLei-IR8t1XCMz0WQcF5wPwDzS7ZOwNOsO8j6r5Z3BG08TAg'],
  courteney: ['Courteney Cox', 'Atriz', 'https://br.web.img2.acsta.net/pictures/15/08/10/12/00/398794.jpg'],
  david: ['David Arquette', 'Ator', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/David_Arquette_2009.jpg/960px-David_Arquette_2009.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail'],
  skeet: ['Skeet Ulrich', 'Ator', 'https://br.web.img3.acsta.net/pictures/18/01/08/16/24/2952022.jpg'],
  mike: ['Mike Myers', 'Ator', 'https://images.mubicdn.net/images/cast_member/16831/cache-4695-1610920902/image-w856.jpg'],
  eddie: ['Eddie Murphy', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Eddie_Murphy_by_David_Shankbone.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  cameron: ['Cameron Diaz', 'Atriz', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSp45rDKVD3m84sJxqUb3c_WREW9oPw60YZqs3B1AU9YPbw62VjItKy0evk0w-4lSUeJVIJ4hKQ9MBL0Kc'],
  lithgow: ['John Lithgow', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/5/52/John_Lithgow_at_Met_Opera_Opening_in_2008.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  'aaron-taylor': ['Aaron Taylor-Johnson', 'Ator', 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQO48hzTfUiuisoNzwTdhUTiBiO6LTSElca0B9tnPxuQQFhEbrjuW8rCz1C0dpjh5ja0PT1JwSiGurTHfU'],
  chloe: ['Chloë Grace Moretz', 'Atriz', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQb-fdk_EwmX-SqB_K27Y2Bn9kweuepD0NJ7sRsYBsSOzA5crwkW0pzoJvwcMf5nyvsUdpxeLkenJXgloY'],
  nicholas: ['Nicolas Cage', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Nicolas_Cage_Deauville_2013.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  christopher: ['Christopher Mintz-Plasse', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/0/04/Christopher_Mintz-Plasse_2011.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  marlon: ['Marlon Wayans', 'Ator', 'https://images.mubicdn.net/images/cast_member/2839/cache-127287-1453392797/image-w856.jpg'],
  shawn: ['Shawn Wayans', 'Ator', 'https://static.wikia.nocookie.net/the-wayans/images/5/51/N_alt%3D_Shawn_Wayans_.png/revision/latest?cb=20190206192032'],
  jaime: ['Jaime King', 'Atriz', 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQnDylX_QV763PRyOJBJVHFffjCObXCtVAotWz8M9j_agdO87x2dHyRUok5m8iNGM-gkkqKsgFZbBvn_HI'],
  maitland: ['Maitland Ward', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Maitland_Ward_2014.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  jonah: ['Jonah Hill', 'Ator', 'https://images.mubicdn.net/images/cast_member/23839/cache-104151-1419167837/image-w856.jpg'],
  michael: ['Michael Cera', 'Ator', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRWgwMNicUgoV3CF-2dpN-ZpMAcbyGZmKZ3TdBzVmPnhzCnu8Ys0oH1L1uEsTZOAaSTunmnUKgBQAyF9FI'],
  ryan: ['Ryan Gosling', 'Ator', 'https://br.web.img2.acsta.net/pictures/16/05/17/17/28/208580.jpg'],
  emma: ['Emma Stone', 'Atriz', 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSyOQDr3h9OVI-4o5l7L8i3accvFP5Zk5cgRtiw0lCW_Ey5mCfMA3lT3A8sM-iK2fkpJCBnimC1ERHUpgA'],
  legend: ['John Legend', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/5/55/JohnLegend-byPhilipRomano.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  rose: ['Rosemarie DeWitt', 'Atriz', 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRYof9Sy6uPLiEpB1rkhHVD10OlYXRKbUN3RYGC1SKTjzjUn6ScBYrGyodBU8uJgQvRncJNwdUggPykLB8'],
  emilia: ['Emilia Clarke', 'Atriz', 'https://br.web.img3.acsta.net/pictures/19/10/22/23/58/2123945.jpg'],
  sam: ['Sam Claflin', 'Ator', 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQDogkTO_NegDNRd5LsZj8t_-s1B4WXXRVfMkqMHHIwVNx6RGv-PO4vVOJlmIhfpeyCLv8LNslB0rmNywI'],
  stephen: ['Stephen Peacocke', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/5/51/Steve_Peacocke_%281%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original'],
  janet: ['Janet McTeer', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Janet_McTeer_Berlin_2015.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  haley: ['Haley Lu Richardson', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Portrait_Photograph_of_Haley_Lu_Richardson.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  cole: ['Cole Sprouse', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Cole_Sprouse_%2848478678751%29_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  moises: ['Moisés Arias', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Mois%C3%A9s_Arias%2C_2010.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  kimberly: ['Kimberly Hébert Gregory', 'Atriz', 'https://images.mubicdn.net/images/cast_member/341854/cache-940052-1706242647/image-w856.jpg'],
  joseph: ['Joseph Gordon-Levitt', 'Ator', 'https://s2.glbimg.com/s-CYgFoPgoEmEOLHjp3vMtegD-Y=/s.glbimg.com/jo/g1/f/original/2010/07/21/gordon.jpg'],
  zooey: ['Zooey Deschanel', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/0/04/Flickr_-_Genevieve719_-_Zooey_Deschanel_%288%29_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  geoffrey: ['Geoffrey Arend', 'Ator', 'https://br.web.img3.acsta.net/medias/nmedia/18/62/57/91/19641616.jpg'],
  adam: ['Adam Sandler', 'Ator', 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRJfamewS7MXa0LJrITzI04SMRAqkkrFzoPDNBKxKJr2E508FYwQ2Pc_rWeNMtTBBAFNV0wpjmnMjAn0Oo'],
  drew: ['Drew Barrymore', 'Atriz', 'https://upload.wikimedia.org/wikipedia/commons/5/52/Drew_Barrymore_in_2019_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
  rob: ['Rob Schneider', 'Ator', 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQkAFgp6_jr3jOonZKINzpjaYRMAQRUD6jYNWr_wLZ28u2oWmSBpzVNDaM2wP5cuKIQ3RWiJrxFD8GtJqo'],
  sean: ['Sean Astin', 'Ator', 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Sean_Astin_at_Rose_City_Comic_Con_02_%28cropped%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original'],
};

// ---------- Dados salvos no navegador (produtor e administrador) ----------
// Filmes cadastrados no painel do produtor, sinopses editadas e filmes removidos
// pelo administrador ficam no localStorage e entram aqui, para o catálogo enxergar.
const CHAVE_EXTRAS = 'cinepoca-filmes-extras';
const CHAVE_SINOPSES = 'cinepoca-sinopses';
const CHAVE_REMOVIDOS = 'cinepoca-removidos';
// Pessoas cadastradas pelo produtor (e fotos enviadas): id -> { nome, funcao, foto }.
const CHAVE_PESSOAS = 'cinepoca-pessoas';

function lerLocal(chave, padrao) {
  try {
    const valor = JSON.parse(localStorage.getItem(chave));
    return valor === null || valor === undefined ? padrao : valor;
  } catch (erro) {
    return padrao;
  }
}

function gravarLocal(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch (erro) {
    return false;
  }
}

// Retorna os filmes do catálogo: base + cadastrados, com sinopses editadas.
// Com incluirRemovidos = true, devolve também os que o administrador removeu.
function carregarFilmes(incluirRemovidos) {
  const extras = lerLocal(CHAVE_EXTRAS, []);
  const sinopses = lerLocal(CHAVE_SINOPSES, {});
  const removidos = lerLocal(CHAVE_REMOVIDOS, []);
  const todos = FILMES_BASE.concat(Array.isArray(extras) ? extras : []);
  return todos
    .filter(function (filme) {
      return incluirRemovidos || removidos.indexOf(filme.id) === -1;
    })
    .map(function (filme) {
      const copia = Object.assign({ cor: '', cadastrado: false }, filme);
      copia.sinopseOriginal = filme.sinopse;
      if (sinopses && typeof sinopses[filme.id] === 'string') copia.sinopse = sinopses[filme.id];
      return copia;
    });
}

// Junta em PESSOAS o que foi salvo no navegador: pessoas novas e fotos enviadas.
// Cada entrada de PESSOAS fica [nome, função, foto]; foto é '' quando não há.
function aplicarPessoasSalvas() {
  const salvas = lerLocal(CHAVE_PESSOAS, {});
  if (!salvas || typeof salvas !== 'object') return;
  Object.keys(salvas).forEach(function (id) {
    const dados = salvas[id];
    if (!dados || typeof dados !== 'object') return;
    if (PESSOAS[id]) {
      if (dados.foto) PESSOAS[id][2] = dados.foto;
    } else if (dados.nome) {
      PESSOAS[id] = [dados.nome, dados.funcao || 'Ator/Atriz', dados.foto || ''];
    }
  });
}

aplicarPessoasSalvas();

const FILMES = carregarFilmes(false);

// ---------- Funções de apoio ----------

// 9.1 -> "9,1" (sem nota ainda -> "—")
function formatarNota(nota) {
  return typeof nota === 'number' ? nota.toFixed(1).replace('.', ',') : '—';
}

// 'L' -> "Livre", '12' -> "12 anos", 'ND' -> "Não classificado"
function rotuloClassificacao(classificacao) {
  if (classificacao === 'L') return 'Livre';
  if (classificacao === 'ND') return 'Não classificado';
  return classificacao + ' anos';
}

function pessoaPorId(id) {
  const dados = PESSOAS[id];
  return dados ? { id: id, nome: dados[0], funcao: dados[1], foto: dados[2] || '' } : null;
}

// Filmes em que a pessoa aparece, com o papel de cada um.
function filmografiaDe(id) {
  const lista = [];
  FILMES.forEach(function (filme) {
    if (filme.diretor === id) {
      lista.push({ filme: filme, papel: 'Direção' });
      return;
    }
    (filme.elenco || []).forEach(function (membro) {
      if (membro[0] === id) lista.push({ filme: filme, papel: membro[1] });
    });
  });
  return lista;
}

// Cada filme ganha uma cor própria, a partir do primeiro gênero + um desvio fixo do id.
const MATIZES = {
  'Ação': 8, 'Aventura': 32, 'Ficção científica': 212, 'Fantasia': 285,
  'Terror': 352, 'Suspense': 268, 'Mistério': 240, 'Crime': 18,
  'Drama': 24, 'Romance': 335, 'Comédia': 45, 'Animação': 160, 'Musical': 300
};

function gradientePoster(filme) {
  if (filme.cor) {
    return 'radial-gradient(ellipse at 50% 30%, ' + filme.cor + ', #120a0a 100%)';
  }
  let soma = 0;
  for (let i = 0; i < filme.id.length; i++) soma = (soma * 31 + filme.id.charCodeAt(i)) % 997;
  const base = MATIZES[(filme.generos || [])[0]];
  const matiz = ((base === undefined ? 200 : base) + (soma % 31) - 15 + 360) % 360;
  const segundo = (matiz + 24) % 360;
  return 'radial-gradient(ellipse at 50% 28%, hsl(' + matiz + ' 62% 48%), hsl(' + segundo + ' 55% 24%) 55%, hsl(' + matiz + ' 45% 8%) 100%)';
}

// Pôster do filme: usa a imagem se existir, senão o pôster desenhado com texto.
function criarArtePoster(filme) {
  if (filme.imagem) {
    const img = document.createElement('img');
    img.src = filme.imagem;
    img.alt = 'Pôster de ' + filme.titulo;
    img.loading = 'lazy';
    return img;
  }
  const arte = document.createElement('div');
  arte.className = 'poster-arte';
  arte.style.background = 'linear-gradient(180deg, rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.68)), ' + gradientePoster(filme);
  const selo = document.createElement('span');
  selo.className = 'poster-selo';
  selo.textContent = filme.selo || '';
  const nome = document.createElement('strong');
  nome.textContent = filme.titulo.toUpperCase();
  arte.append(selo, nome);
  if (filme.subtexto) {
    const sub = document.createElement('span');
    sub.className = 'poster-subtexto';
    sub.textContent = filme.subtexto;
    arte.appendChild(sub);
  }
  return arte;
}