/* Módulo 10 de artes visuais: Mundo islâmico */
window.MODULOS = window.MODULOS || {};
window.MODULOS.av10 = {
intro: 'Do século VII ao XVIII, terras de governo muçulmano foram da Península Ibérica à Índia e criaram uma arte de geometria, caligrafia e padrões sem fim. Neste módulo você conhece mesquitas, palácios, livros, miniaturas persas e tapetes, e aprende a ler os elementos que se repetem neles.',

aulas: [
{
  titulo: 'A mesquita e seus elementos',
  resumo: 'As partes de uma mesquita e um dos primeiros grandes monumentos da arte islâmica, a Cúpula da Rocha.',
  blocos: [
    {t:'p', x:'A arte islâmica nasce no século VII, depois da pregação do profeta Maomé (Muhammad) na Península Arábica. O calendário islâmico começa em 622, ano da **Hégira**, a migração de Maomé de Meca para Medina. Em pouco mais de um século, os territórios de governo muçulmano iam da Península Ibérica à Ásia Central.'},
    {t:'h', x:'O que há numa mesquita'},
    {t:'p', x:'A **mesquita** é, antes de tudo, um lugar de oração coletiva. A primeira foi a casa de Maomé em Medina, um pátio com uma área coberta. Desse modelo saíram os elementos de quase todas as mesquitas.'},
    {t:'lista', itens:[
      '**Qibla:** a parede voltada para a Caaba, em Meca, direção para a qual os fiéis se voltam na oração.',
      '**Mihrab:** um nicho na parede da qibla que marca essa direção. Costuma ser a parte mais decorada.',
      '**Minbar:** o púlpito com escada, ao lado do mihrab, de onde se faz o sermão da sexta-feira.',
      '**Minarete:** a torre de onde se chama para a oração.',
      '**Pátio com fonte:** lugar para a ablução, a lavagem ritual antes de rezar.'
    ]},
    {t:'p', x:'As primeiras grandes mesquitas, como a de Damasco (c. 706 a 715), usam a **sala hipostila**, um salão com muitas colunas iguais. Mais tarde surgem o pátio com quatro iwans, no Irã, e a grande cúpula central dos otomanos.'},
    {t:'h', x:'A Cúpula da Rocha'},
    {t:'img', obra:'domo'},
    {t:'p', x:'Concluída em 691/692 pelo califa omíada Abd al-Malik, em Jerusalém, a **Cúpula da Rocha** não é propriamente uma mesquita: é um santuário construído em volta de uma rocha sagrada para os muçulmanos e também importante na tradição judaica. A planta é um **octógono** com corredores para caminhar em volta da rocha.'},
    {t:'obs', x:'Na decoração de mesquitas e de livros sagrados quase não há figuras humanas ou animais: dominam plantas, geometria e escrita. Isso não vale para toda a arte islâmica: palácios e livros de poesia muitas vezes têm figuras.'}
  ],
  pergunta: {q:'Numa mesquita, qual é a função do mihrab?', opcoes:['Ser o lugar de onde se chama para a oração','Servir de fonte para as abluções','Indicar a direção de Meca, para onde os fiéis se voltam','Guardar o túmulo do fundador'], certa:2, dica:'Fica na parede da qibla.', explica:'O **mihrab** é um nicho na parede da qibla. Ele marca a direção da Caaba, em Meca.'}
},
{
  titulo: 'Caligrafia e o livro',
  resumo: 'Por que a escrita se tornou a arte mais prestigiada do mundo islâmico.',
  blocos: [
    {t:'p', x:'Para os muçulmanos, o **Alcorão** é a palavra de Deus revelada em árabe a Maomé. Copiar o texto com beleza passou a ser uma forma de honrá-lo, e o calígrafo se tornou o artista mais respeitado. A escrita aparece em livros, mas também em paredes, cerâmicas, tecidos e moedas.'},
    {t:'h', x:'Os estilos de escrita'},
    {t:'p', x:'O estilo mais antigo dos grandes Alcorões é o **cúfico**, de letras angulosas e alongadas na horizontal. O nome vem da cidade de Kufa, no Iraque, mas essa ligação é mais tradicional do que comprovada. Depois se firmaram estilos arredondados e cursivos, como o **naskh**, mais fácil de ler, que se tornou a letra comum dos livros.'},
    {t:'p', x:'No século X, o vizir Ibn Muqla, em Bagdá, criou um sistema de proporções: cada letra é medida em pontos em losango, feitos com a ponta do cálamo, a caneta de junco.'},
    {t:'img', obra:'alcorao'},
    {t:'p', x:'O **Alcorão Azul** é um dos manuscritos mais célebres da caligrafia cúfica: letras em ouro sobre pergaminho tingido de azul profundo. Onde e quando foi feito ainda se discute; a hipótese mais aceita é o Norte da África, na primeira metade do século X.'},
    {t:'p', x:'Mais tarde, no Irã, surgiu o **nastaliq**, uma escrita inclinada e fluida, como se as palavras pendessem de uma linha. Ela é a letra da poesia persa e dos grandes livros ilustrados. O papel, técnica vinda da China, se espalhou a partir do fim do século VIII e barateou os livros.'},
    {t:'cur', x:'No Alcorão Azul quase não há pontos diacríticos, os sinais que distinguem letras de mesmo formato. Quem lia já conhecia o texto de cor.'}
  ],
  pergunta: {q:'Como se chama o estilo de escrita anguloso e alongado dos primeiros grandes Alcorões, como o Alcorão Azul?', opcoes:['Cúfico','Naskh','Nastaliq','Gótico'], certa:0, dica:'O nome lembra uma cidade do Iraque.', explica:'O **cúfico** tem letras retas e angulosas, esticadas na horizontal. É o estilo do Alcorão Azul.'}
},
{
  titulo: 'Geometria e arabesco',
  resumo: 'Padrões feitos com régua e compasso e folhagens que se enrolam sem parar.',
  blocos: [
    {t:'p', x:'Ao lado da caligrafia, dois tipos de ornamento atravessam toda a arte islâmica: a **geometria** e o **arabesco**. Os dois partem da mesma ideia: um pequeno desenho, o **módulo**, se repete até cobrir a superfície e poderia continuar além das bordas.'},
    {t:'h', x:'Estrelas com régua e compasso'},
    {t:'p', x:'Os padrões geométricos começam com um círculo dividido em partes iguais. Ligando os pontos, surgem estrelas de seis, oito ou doze pontas, que se encaixam com polígonos menores, em azulejos, madeira, estuque e metal.'},
    {t:'video', titulo:'Desenhe uma estrela de oito pontas', x:'Procure um tutorial e tente acompanhar com régua e compasso. Repare como tudo nasce de um único círculo.', busca:'islamic geometric pattern compass ruler tutorial eight point star'},
    {t:'p', x:'O **arabesco** é a versão vegetal: hastes, folhas e flores estilizadas que se enrolam em espirais e nascem umas das outras, sem começo nem fim. Ele não copia uma planta real; transforma a natureza em ritmo.'},
    {t:'h', x:'Um padrão do tamanho de uma sala'},
    {t:'img', obra:'ardabil'},
    {t:'p', x:'O **Tapete de Ardabil**, feito no Irã em 1539/1540, tem mais de dez metros de comprimento. Um grande medalhão central é cercado por dezesseis formas ovais, e o campo escuro se enche de flores e hastes entrelaçadas. Os cantos repetem um quarto do medalhão, como se o desenho continuasse por baixo da borda.'},
    {t:'obs', x:'Procure o módulo: no tapete, cubra mentalmente metade do campo. A outra metade espelha a primeira. Nas paredes de azulejos, ache a menor forma que, repetida, refaz todo o desenho.'}
  ],
  pergunta: {q:'O que caracteriza o arabesco?', opcoes:['Figuras humanas em cenas de corte','Retratos realistas de plantas da região','Letras angulosas escritas em ouro','Hastes e folhas estilizadas que se enrolam e se repetem sem fim'], certa:3, dica:'É um ornamento vegetal, mas não imita uma planta de verdade.', explica:'O **arabesco** transforma folhas e hastes em espirais rítmicas e contínuas.'}
},
{
  titulo: 'Al-Andalus: Córdoba e a Alhambra',
  resumo: 'Na Península Ibérica, uma mesquita de arcos listrados e um palácio de estuque e água.',
  blocos: [
    {t:'p', x:'**Al-Andalus** era o nome árabe das terras ibéricas sob governo muçulmano, de 711 a 1492. Em 756, Abd al-Rahman I, sobrevivente da dinastia omíada de Damasco, fundou um emirado em Córdoba, que no século X virou califado.'},
    {t:'h', x:'A Grande Mesquita de Córdoba'},
    {t:'img', obra:'cordoba'},
    {t:'p', x:'Iniciada em 785 e ampliada várias vezes até o fim do século X, a mesquita é uma sala hipostila com centenas de colunas, muitas reaproveitadas de edifícios romanos e visigodos. Como as colunas eram baixas, os construtores puseram **dois níveis de arcos**: um **arco em ferradura** embaixo e um arco redondo em cima, o que eleva o teto e deixa entrar ar e luz.'},
    {t:'p', x:'As **aduelas**, as pedras de cada arco, alternam tijolo vermelho e pedra clara. Repetidos, os arcos listrados criam uma floresta sem fim. Após a conquista cristã de 1236, o edifício virou igreja, e no século XVI ganhou uma catedral no meio; hoje é a Mesquita-Catedral.'},
    {t:'h', x:'A Alhambra e o Pátio dos Leões'},
    {t:'img', obra:'patioleoes'},
    {t:'p', x:'Em Granada, a dinastia **nasrida** construiu a **Alhambra** nos séculos XIII e XIV. O **Pátio dos Leões**, do século XIV, tem colunas finíssimas, arcos de estuque rendado e uma fonte sustentada por doze leões de pedra. Canais de água dividem o pátio em quatro partes, uma imagem do jardim como paraíso. Nas salas em volta, as cúpulas de **muqarnas**, pequenos nichos empilhados como favos, parecem se dissolver na luz.'},
    {t:'cur', x:'As paredes da Alhambra são cobertas de poemas em árabe. Na bacia da Fonte dos Leões há versos do poeta da corte Ibn Zamrak, que descrevem a própria fonte e a água que corre nela.'}
  ],
  pergunta: {q:'Por que a Grande Mesquita de Córdoba tem dois níveis de arcos sobre cada coluna?', opcoes:['Para elevar o teto, já que as colunas reaproveitadas eram baixas','Porque era obrigatório em todas as mesquitas','Para separar homens e mulheres','Porque o segundo nível foi acrescentado pelos cristãos'], certa:0, dica:'Pense na origem das colunas.', explica:'As colunas reaproveitadas eram curtas. Empilhar **dois arcos** deu altura, ar e luz.'}
},
{
  titulo: 'Pérsia: miniaturas e azulejos',
  resumo: 'Os livros ilustrados da corte safávida e a cidade-vitrine de Isfahã.',
  blocos: [
    {t:'p', x:'No Irã, a dinastia **safávida** governou de 1501 a 1736. Os xás mantinham uma oficina real onde calígrafos, pintores e douradores trabalhavam anos num único livro.'},
    {t:'h', x:'O Shahnameh de Shah Tahmasp'},
    {t:'p', x:'O **Shahnameh**, o Livro dos Reis, é o grande poema épico persa, concluído pelo poeta Ferdowsi por volta de 1010. Conta a história mítica e lendária dos reis do Irã. A cópia feita para Shah Tahmasp, a partir da década de 1520, tinha 258 pinturas e é um dos livros mais luxuosos já produzidos.'},
    {t:'img', obra:'tahmasp'},
    {t:'p', x:'Na **miniatura** persa, a cena é vista de cima e de frente ao mesmo tempo: o chão sobe como um tapete, e o que está ao fundo fica no alto da página. Não há sombras. As cores são pigmentos minerais puros, com muito ouro, e o texto em nastaliq divide a página com a imagem.'},
    {t:'p', x:'Em 1568, o livro foi dado ao sultão otomano Selim II. No século XX, foi desmontado e as páginas se espalharam; muitas estão no Metropolitan Museum, em Nova York.'},
    {t:'h', x:'Isfahã e os azulejos'},
    {t:'img', obra:'isfahan'},
    {t:'p', x:'Shah Abbas I fez de **Isfahã** sua capital em 1598 e ergueu em volta de uma enorme praça uma mesquita, um palácio e um bazar. A **Mesquita do Xá** (1611 a c. 1630) tem um pátio com quatro **iwans**, grandes salões abobadados abertos para o pátio, e é toda revestida de azulejos, sobretudo azuis.'},
    {t:'cur', x:'Para ganhar tempo, usaram muitos azulejos de **haft rang** ("sete cores"), pintados com várias cores num só ladrilho, em vez do mosaico em que cada cor é um caco cortado à mão.'}
  ],
  pergunta: {q:'Na miniatura persa, como se mostra que uma figura está mais longe?', opcoes:['Ela fica bem menor, seguindo a perspectiva linear','Ela é pintada em cinza','Ela é colocada mais alto na página','Ela é pintada com sombra mais forte'], certa:2, dica:'Pense no chão que "sobe" como um tapete.', explica:'O espaço é empilhado: o que está **mais longe fica mais alto** na página.'}
},
{
  titulo: 'Otomanos e o arquiteto Sinan',
  resumo: 'Cúpulas e minaretes que mudaram o horizonte de Istambul.',
  blocos: [
    {t:'p', x:'Os **otomanos** tomaram Constantinopla em 1453 e fizeram dela, como Istambul, a capital de um império que ia dos Bálcãs ao Norte da África. A basílica de Hagia Sophia virou mesquita, e sua cúpula se tornou um desafio para os arquitetos da corte.'},
    {t:'h', x:'Sinan'},
    {t:'p', x:'**Mimar Sinan** (c. 1490 a 1588) foi arquiteto-chefe da corte por cerca de cinquenta anos, a partir de 1538. Antes, foi engenheiro militar. Centenas de edifícios são atribuídos a ele: mesquitas, escolas, banhos, pontes e hospitais.'},
    {t:'img', obra:'suleymaniye'},
    {t:'p', x:'A **Mesquita Süleymaniye** (1550 a 1557), feita para o sultão Solimão, o Magnífico, ocupa o alto de uma colina sobre o Corno de Ouro. A cúpula central, com cerca de 27 metros de diâmetro, se apoia em semicúpulas, como na Hagia Sophia, num interior claro e unificado. Quatro minaretes marcam os cantos do pátio.'},
    {t:'p', x:'A mesquita é o centro de uma **külliye**, um conjunto com escolas, hospital, cozinha pública e banhos. Ali ficam os túmulos de Solimão e de Hürrem; Sinan foi enterrado num túmulo modesto ao lado.'},
    {t:'p', x:'O próprio Sinan considerava sua obra-prima a Mesquita Selimiye, em Edirne (concluída em c. 1575). Nas paredes otomanas da época brilham os azulejos de **Iznik**, com tulipas, cravos e um vermelho vivo.'},
    {t:'video', titulo:'Por dentro da Süleymaniye', x:'Repare como a cúpula central e as semicúpulas formam um único espaço.', busca:'Suleymaniye Mosque interior Sinan architecture'}
  ],
  pergunta: {q:'Qual destas obras é do arquiteto Sinan?', opcoes:['Cúpula da Rocha','Mesquita Süleymaniye, em Istambul','Grande Mesquita de Córdoba','Mesquita do Xá, em Isfahã'], certa:1, dica:'Procure a obra em Istambul.', explica:'A **Süleymaniye** foi construída por Sinan entre 1550 e 1557 para Solimão, o Magnífico.'}
}
],

obras: {
  domo: {titulo:'Cúpula da Rocha', autor:'Construída por ordem do califa omíada Abd al-Malik', data:'concluída em 691/692', tecnica:'Edifício octogonal em pedra; mosaicos internos omíadas; azulejos externos otomanos (século XVI) e restaurações modernas', local:'Jerusalém', img:'domo.webp', alt:'Edifício octogonal de paredes revestidas de azulejos azuis e brancos com faixas de escrita, coroado por uma cúpula dourada', credito:'Foto Diego Delso, Wikimedia Commons, CC BY-SA 3.0.',
    texto:['É um dos monumentos mais antigos da arte islâmica que chegaram até nós. Por dentro, mosaicos de vidro e ouro mostram plantas, vasos e joias, e uma longa faixa de inscrições traz versículos do Alcorão e a data da construção.','O exterior é mais recente: os azulejos são do período otomano, no século XVI, com restaurações modernas, e a cúpula dourada atual é do século XX.'],
    observar:['A planta de oito lados, pensada para caminhar em volta da rocha.','As faixas de escrita no alto das paredes e no tambor da cúpula.','As janelas em arco preenchidas com padrões geométricos.']},
  cordoba: {titulo:'Grande Mesquita de Córdoba', autor:'Emires e califas omíadas de Córdoba', data:'iniciada em 785, ampliada até o fim do século X', tecnica:'Arcos de dois níveis com aduelas de tijolo e pedra sobre colunas reaproveitadas', local:'Mesquita-Catedral de Córdoba, Espanha', img:'cordoba.webp', alt:'Arcos sobrepostos em dois níveis com listras alternadas vermelhas e brancas, sob um teto de madeira decorado', credito:'Foto Benjamin Smith, Wikimedia Commons, CC BY-SA 4.0.',
    texto:['A sala cresceu em várias ampliações, sempre repetindo o mesmo módulo de coluna e arco duplo.','O arco em ferradura já era usado pelos visigodos na Península Ibérica, e os construtores de Córdoba o tornaram um símbolo da arquitetura de al-Andalus. O teto de madeira pintada que se vê na foto é fruto de restaurações.'],
    observar:['O arco em ferradura embaixo e o arco redondo em cima.','A alternância de vermelho e branco nas aduelas.','A repetição dos arcos, que cria profundidade.']},
  alcorao: {titulo:'Fólio do Alcorão Azul', autor:'Calígrafo anônimo', data:'c. 900 a 950 (data discutida)', tecnica:'Ouro sobre pergaminho tingido de azul, escrita cúfica', local:'Chester Beatty Library, Dublin', img:'alcorao.webp', alt:'Página azul-escura com quinze linhas de letras angulosas douradas, alongadas na horizontal', credito:'Chester Beatty Library, Wikimedia Commons, domínio público.',
    texto:['O manuscrito tinha centenas de folhas, hoje espalhadas por vários museus. Cada página tem quinze linhas de texto em ouro.','As letras foram esticadas para que cada linha ocupasse a largura toda, mesmo separando uma palavra entre duas linhas. As pequenas rosetas escuras marcam o fim dos versículos.'],
    observar:['O contraste entre o ouro e o azul profundo.','As linhas retas e horizontais das letras.','As pequenas rosetas que separam os versículos.']},
  patioleoes: {titulo:'Pátio dos Leões, Alhambra (fotografia de c. 1855)', autor:'Arquitetos e artesãos nasridas; foto atribuída pelo museu a John Gregory Crace', data:'pátio da segunda metade do século XIV; fotografia de c. 1855', tecnica:'Fotografia em papel salgado', local:'Metropolitan Museum of Art, Nova York (o pátio fica na Alhambra, Granada)', img:'patioleoes.webp', alt:'Fotografia antiga em sépia de um pátio com colunas finas, arcos rendados e uma fonte sobre leões de pedra; dois homens de cartola entre as colunas', credito:'Metropolitan Museum of Art, CC0.',
    texto:['O pátio foi construído durante o reinado de Muhammad V e fazia parte da área residencial do palácio. Galerias de colunas cercam o espaço aberto, e dois pavilhões avançam sobre ele nos lados menores.','A fotografia mostra a Alhambra em meados do século XIX, quando viajantes românticos a redescobriam. Os homens de cartola dão a escala das colunas.'],
    observar:['Os leões de pedra que sustentam a bacia da fonte.','As colunas finas, às vezes agrupadas em pares ou trios.','O estuque rendado acima dos arcos.']},
  ardabil: {titulo:'Tapete de Ardabil', autor:'Oficina safávida; a inscrição cita Maqsud de Kashan', data:'1539/1540 (946 da Hégira)', tecnica:'Lã e seda com nós, cerca de 10,5 por 5,3 metros', local:'Victoria and Albert Museum, Londres', img:'ardabil.webp', alt:'Tapete retangular de fundo azul-escuro coberto de flores miúdas, com um grande medalhão amarelo no centro cercado por formas ovais e duas lâmpadas penduradas', credito:'Wikimedia Commons, domínio público.',
    texto:['Faz par com outro tapete, hoje em Los Angeles; os dois teriam vindo do santuário do xeque Safi al-Din, em Ardabil, ancestral dos safávidas. Uma inscrição traz um verso, a data e o nome de Maqsud de Kashan.','Tem milhões de nós, dados um a um. As duas lâmpadas nas pontas do medalhão têm tamanhos diferentes; há quem veja nisso um efeito de perspectiva, mas é hipótese.'],
    observar:['As dezesseis formas ovais em volta do medalhão central.','As duas lâmpadas de tamanhos diferentes nas pontas.','Os quartos de medalhão nos cantos do campo.']},
  tahmasp: {titulo:'Buzurjmihr aparece na quinta assembleia de Nushirvan, do Shahnameh de Shah Tahmasp', autor:'Atribuído a Muzaffar Ali', data:'c. 1530 a 1535', tecnica:'Aquarela opaca, tinta e ouro sobre papel (fólio 622r)', local:'Metropolitan Museum of Art, Nova York', img:'tahmasp.webp', alt:'Pintura persa com um rei sentado num trono hexagonal sob um baldaquino, cercado por cortesãos de turbantes brancos num jardim florido, com painéis de texto no alto', credito:'Metropolitan Museum of Art, CC0.',
    texto:['O rei Nushirvan, famoso pela justiça, reúne a corte para ouvir os conselhos do sábio vizir Buzurjmihr.','Muitos cortesãos usam o turbante com haste vermelha da corte safávida: um episódio antigo vestido com a moda da época do livro.'],
    observar:['O trono hexagonal no centro, ponto de atração da composição.','As hastes vermelhas que saem dos turbantes.','O chão que sobe até o céu azul e o sol dourado no canto.']},
  isfahan: {titulo:'Mesquita do Xá (Mesquita do Imã)', autor:'Construída por ordem de Shah Abbas I', data:'1611 a c. 1630', tecnica:'Tijolo revestido de azulejos esmaltados', local:'Praça Naqsh-e Jahan, Isfahã, Irã', img:'isfahan.webp', alt:'Pátio de mesquita com um grande arco ogival revestido de azulejos azuis, ladeado por duas fileiras de arcos menores; um andaime à esquerda', credito:'Foto Bernard Gagnon, Wikimedia Commons, CC BY-SA 4.0.',
    texto:['O portal se abre para a praça, mas o edifício gira atrás dele para ficar voltado para Meca.','Cada um dos quatro iwans é emoldurado por um grande painel retangular, e as galerias de dois andares entre eles repetem pequenos arcos ogivais.'],
    observar:['O grande arco do iwan e a sombra profunda dentro dele.','As duas fileiras de arcos menores que repetem a mesma forma.','O predomínio do azul nos azulejos.']},
  suleymaniye: {titulo:'Mesquita Süleymaniye', autor:'Mimar Sinan', data:'1550 a 1557', tecnica:'Pedra, cúpula central com semicúpulas, quatro minaretes', local:'Istambul, Turquia', img:'suleymaniye.webp', alt:'Mesquita iluminada no alto de uma colina ao entardecer, com uma grande cúpula e quatro minaretes, acima da cidade e da água com barcos', credito:'Foto Diego Delso, Wikimedia Commons, CC BY-SA 4.0.',
    texto:['Sinan escolheu o alto de uma colina para que a mesquita dominasse a vista do Corno de Ouro. As cúpulas menores sobem em degraus até a principal.','Os minaretes perto da mesquita são mais altos que os do fundo do pátio. Segundo a tradição, suas dez sacadas lembram que Solimão era o décimo sultão otomano.'],
    observar:['A pirâmide de cúpulas que sobe até a cúpula central.','Os minaretes de alturas diferentes.','A posição no alto da colina, sobre a cidade.']},
  patioleoes2: {desafio:true, titulo:'Pavilhão do Pátio dos Leões', autor:'Arquitetos e artesãos nasridas', data:'segunda metade do século XIV', tecnica:'Colunas de mármore, arcos e paredes de estuque entalhado, telhado de telhas', local:'Alhambra, Granada, Espanha', img:'patioleoes2.webp', alt:'Pavilhão com telhado de telhas apoiado em colunas finas de mármore, com arcos e paredes cobertos de estuque rendado, sobre um piso de mármore claro', credito:'Foto Jebulon, Wikimedia Commons, CC0.'},
  tahmasp2: {desafio:true, titulo:'O acampamento iraniano atacado à noite, do Shahnameh de Shah Tahmasp', autor:'Atribuído a Qadimi', data:'c. 1530 a 1535', tecnica:'Aquarela opaca, tinta e ouro sobre papel (fólio 241r)', local:'Metropolitan Museum of Art, Nova York', img:'tahmasp2.webp', alt:'Pintura persa com guerreiros a cavalo e a pé lutando entre tendas brancas e listradas', credito:'Metropolitan Museum of Art, CC0.'}
},
ordemObras: ['domo','cordoba','alcorao','patioleoes','tahmasp','ardabil','suleymaniye','isfahan'],

leituraIntro: 'Na arte islâmica, ler uma obra é muitas vezes achar a regra que organiza o todo: o módulo que se repete, o eixo de simetria, o estilo da escrita.',
leitura: [
  {obra:'cordoba', titulo:'A floresta de arcos de Córdoba', intro:'Uma sala de oração que cresceu repetindo a mesma forma.',
   passos:[
    {q:'Passo 1, o que se vê. Quantos arcos estão empilhados sobre cada apoio?', opcoes:['Um só','Dois, um sobre o outro','Três','Nenhum, só vigas retas'], certa:1, dica:'Siga uma coluna de baixo para cima.', explica:'São **dois níveis de arcos**: um em ferradura embaixo e um redondo em cima.'},
    {q:'Passo 2, como foi feito. De onde vem o efeito listrado dos arcos?', opcoes:['De tinta aplicada no século XX','De tecidos pendurados','De mosaico de vidro','Da alternância de aduelas de tijolo vermelho e pedra clara'], certa:3, dica:'Cada arco é feito de várias peças.', explica:'As **aduelas** alternam tijolo e pedra, criando o ritmo vermelho e branco.'},
    {q:'Passo 3, o que significa. Qual efeito a repetição do mesmo módulo cria no visitante?', opcoes:['A sensação de um espaço que parece não ter fim','A sensação de um corredor estreito','O foco num único quadro central','A impressão de estar ao ar livre num jardim'], certa:0, dica:'Pense em uma floresta de troncos iguais.', explica:'Os arcos repetidos em todas as direções dão a sensação de um **espaço sem limites**.'},
    {q:'Passo 4, contexto. O que aconteceu com o edifício depois de 1236?', opcoes:['Foi demolido','Foi abandonado por séculos','Tornou-se igreja e, no século XVI, recebeu uma catedral no meio','Virou palácio real'], certa:2, dica:'Hoje ele tem um nome duplo.', explica:'Virou igreja e, no século XVI, ganhou uma catedral no centro: hoje é a **Mesquita-Catedral**.'}
   ]},
  {obra:'alcorao', titulo:'O Alcorão Azul', intro:'Uma página em que a escrita é texto sagrado e ornamento.',
   passos:[
    {q:'Passo 1, o que se vê. Como são as letras?', opcoes:['Redondas e inclinadas','Angulosas e esticadas na horizontal','Pequenas e cheias de pontos','Desenhadas como figuras de animais'], certa:1, dica:'Repare nos traços retos e longos.', explica:'Letras **angulosas** e alongadas na horizontal, típicas do cúfico.'},
    {q:'Passo 2, como foi feito. Qual é o suporte da página?', opcoes:['Papel branco pintado de azul','Seda bordada','Pergaminho tingido de azul','Placa de cerâmica'], certa:2, dica:'É feito de pele de animal.', explica:'**Pergaminho** tingido de azul, com as letras em ouro.'},
    {q:'Passo 3, o que significa. Por que usar ouro e azul num Alcorão?', opcoes:['Porque eram os materiais mais baratos','Porque assim o texto era mais fácil de ler à noite','Porque a lei exigia essas cores','Para honrar o texto sagrado com materiais de luxo'], certa:3, dica:'Pense no valor desses materiais.', explica:'Ouro e corante azul eram caros. Usá-los era um modo de **honrar** o texto.'},
    {q:'Passo 4, contexto. O que se sabe sobre a origem do manuscrito?', opcoes:['A data e o lugar ainda são discutidos; a hipótese mais aceita é o Norte da África no século X','Foi feito em Paris no século XIX','Foi assinado e datado pelo calígrafo','Foi feito na China'], certa:0, dica:'Não há assinatura nem data no manuscrito.', explica:'Não há data nem assinatura. A hipótese mais aceita é o **Norte da África**, no século X.'}
   ]},
  {obra:'ardabil', titulo:'O Tapete de Ardabil', intro:'Milhões de nós organizados por uma simetria rigorosa.',
   passos:[
    {q:'Passo 1, o que se vê. O que está no centro do campo?', opcoes:['Um retrato do xá','Uma cena de caça','Uma inscrição em cúfico','Um grande medalhão cercado por formas ovais'], certa:3, dica:'É a parte amarela e mais clara.', explica:'Um **medalhão** central com dezesseis formas ovais em volta.'},
    {q:'Passo 2, como foi feito. Como o desenho foi construído no tecido?', opcoes:['Com milhões de nós de lã e seda, dados um a um','Pintado com tinta sobre linho','Estampado com carimbos de madeira','Bordado sobre feltro'], certa:0, dica:'É um tapete de nós.', explica:'Cada ponto de cor é um **nó** de lã sobre uma trama de seda.'},
    {q:'Passo 3, o que significa. Se você dobrar mentalmente o campo ao meio, o que acontece?', opcoes:['Nada coincide','As duas metades se espelham','Só as bordas coincidem','Uma metade tem figuras e a outra não'], certa:1, dica:'Procure o eixo de simetria.', explica:'O campo é **simétrico**, com pequenas diferenças como as lâmpadas.'},
    {q:'Passo 4, contexto. A que lugar o tapete é tradicionalmente ligado?', opcoes:['À Mesquita de Córdoba','Ao palácio de Topkapi','Ao santuário do xeque Safi al-Din, ancestral dos safávidas','À Alhambra'], certa:2, dica:'O nome do tapete é o nome da cidade.', explica:'Ao **santuário de Ardabil**, túmulo do ancestral dos safávidas.'}
   ]}
],

glossario: [
  {termo:'Aduela', def:'Cada uma das pedras ou tijolos em forma de cunha que formam um arco.'},
  {termo:'Arabesco', def:'Ornamento de hastes, folhas e flores estilizadas que se enrolam e se repetem sem fim.'},
  {termo:'Arco em ferradura', def:'Arco que se fecha um pouco abaixo do meio, lembrando uma ferradura; marca de al-Andalus.'},
  {termo:'Califa', def:'Título do governante considerado sucessor de Maomé na liderança da comunidade muçulmana.'},
  {termo:'Caligrafia cúfica', def:'Estilo de escrita árabe anguloso e alongado, usado nos primeiros grandes Alcorões e em inscrições.'},
  {termo:'Hégira', def:'Migração de Maomé de Meca para Medina, em 622, que marca o início do calendário islâmico.'},
  {termo:'Iwan', def:'Salão abobadado fechado em três lados e aberto para um pátio por um grande arco.'},
  {termo:'Külliye', def:'Conjunto otomano em volta de uma mesquita, com escolas, hospital, cozinha pública e banhos.'},
  {termo:'Mihrab', def:'Nicho na parede da qibla que indica a direção de Meca.'},
  {termo:'Minarete', def:'Torre da mesquita de onde se chama para a oração.'},
  {termo:'Minbar', def:'Púlpito com escada, ao lado do mihrab, de onde se faz o sermão da sexta-feira.'},
  {termo:'Miniatura', def:'Pintura de pequeno formato feita para ilustrar um livro, com cores puras e muito detalhe.'},
  {termo:'Muqarnas', def:'Decoração em pequenos nichos empilhados, como favos ou estalactites, que faz a transição entre parede e cúpula.'},
  {termo:'Naskh', def:'Estilo de escrita árabe arredondado e cursivo, o mais usado nos livros.'},
  {termo:'Nastaliq', def:'Escrita persa inclinada e fluida, usada na poesia e nos livros ilustrados.'},
  {termo:'Qibla', def:'Direção de Meca, para onde os muçulmanos se voltam na oração; também a parede da mesquita que a indica.'},
  {termo:'Sala hipostila', def:'Salão com o teto apoiado em muitas colunas, típico das primeiras grandes mesquitas.'},
  {termo:'Shahnameh', def:'O Livro dos Reis, poema épico persa de Ferdowsi, concluído por volta de 1010.'}
],

desafioIntro: 'Oito perguntas, quatro delas com imagens que não apareceram nas aulas. Só vale a primeira resposta. Acerte 6 para ganhar a **Medalha do Arabesco**.',
desafio: [
  {obra:'patioleoes2', q:'Este pavilhão fica no mesmo pátio de uma fonte famosa. Em que lugar estamos?', opcoes:['Grande Mesquita de Córdoba','Mesquita do Xá, Isfahã','Mesquita Süleymaniye, Istambul','Pátio dos Leões, Alhambra'], certa:3, explica:'É um pavilhão do **Pátio dos Leões**, na Alhambra, obra nasrida do século XIV.'},
  {obra:'patioleoes2', q:'De que material é a decoração rendada sobre os arcos?', opcoes:['Mármore maciço esculpido','Estuque entalhado','Mosaico de vidro dourado','Madeira pintada'], certa:1, explica:'É **estuque** entalhado, leve e fácil de trabalhar.'},
  {obra:'tahmasp2', q:'Esta cena de batalha vem de qual livro?', opcoes:['Shahnameh, o Livro dos Reis','Alcorão Azul','Mil e Uma Noites','Evangeliário bizantino'], certa:0, explica:'É uma página do **Shahnameh** de Shah Tahmasp, o épico persa de Ferdowsi.'},
  {obra:'tahmasp2', q:'A cena se passa à noite, mas as cores são claras e vivas. Por quê?', opcoes:['A tinta escureceu com o tempo','O pintor não sabia pintar a noite','A miniatura persa não usa luz e sombra naturalistas e prioriza a clareza e a cor','A página foi repintada no século XX'], certa:2, explica:'A **miniatura** persa não imita a luz real; mesmo à noite, tudo fica nítido.'},
  {q:'Qual destes monumentos foi concluído em 691/692 em Jerusalém, com planta octogonal?', opcoes:['Grande Mesquita de Damasco','Mesquita do Xá','Cúpula da Rocha','Alhambra'], certa:2, explica:'A **Cúpula da Rocha**, do califa Abd al-Malik, é um santuário octogonal.'},
  {q:'Qual é a ordem cronológica correta, da obra mais antiga para a mais recente?', opcoes:['Süleymaniye, Córdoba, Cúpula da Rocha','Córdoba, Cúpula da Rocha, Süleymaniye','Cúpula da Rocha, Süleymaniye, Córdoba','Cúpula da Rocha, Córdoba, Süleymaniye'], certa:3, explica:'Cúpula da Rocha (691/692), Córdoba (a partir de 785), Süleymaniye (1550 a 1557).'},
  {q:'Qual é a escrita persa inclinada e fluida usada nos textos do Shahnameh?', opcoes:['Cúfico','Nastaliq','Naskh','Hieróglifo'], certa:1, explica:'O **nastaliq** surgiu no Irã e é a escrita da poesia persa.'},
  {q:'Grande salão abobadado, aberto para o pátio por um arco imenso, como na Mesquita do Xá. Como se chama?', opcoes:['Iwan','Mihrab','Minbar','Minarete'], certa:0, explica:'O **iwan** é típico do Irã; a Mesquita do Xá tem quatro.'}
]
};
