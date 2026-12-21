/* Módulo 21 de artes visuais: Rococó e Neoclassicismo */
window.MODULOS = window.MODULOS || {};
window.MODULOS.av21 = {
intro: 'O século XVIII começa com festas ao ar livre, cores claras e curvas por toda parte, e termina com heróis romanos, linhas retas e uma revolução. Neste módulo você acompanha essa virada, de Watteau a Ingres, e vê como as academias, as escavações de Pompeia e a política mudaram o gosto da Europa. No caminho, aparece também a dança: o minueto dos salões e o novo balé que queria contar histórias.',

aulas: [
{
  titulo: 'Watteau e a festa galante',
  resumo: 'Um pintor vindo do teatro inventa um gênero novo: a festa elegante ao ar livre.',
  blocos: [
    {t:'p', x:'Em 1715 morre Luís XIV, o rei que transformou Versalhes num palco de poder. A corte se espalha por Paris, e a aristocracia troca os salões imensos e solenes por casas menores, íntimas, decoradas com espelhos, madeira entalhada e cores suaves. Nasce ali o gosto que mais tarde seria chamado de **rococó**.'},
    {t:'h', x:'Um pintor do teatro'},
    {t:'p', x:'**Antoine Watteau** (1684 a 1721) nasceu em Valenciennes, no norte da França, e chegou pobre a Paris. Trabalhou com Claude Gillot, pintor de cenas de teatro, e com decoradores de interiores. Daí vem o seu amor pelos atores da **commedia dell\'arte**, como Pierrot e Arlequim, que ele pintou muitas vezes.'},
    {t:'img', obra:'citera'},
    {t:'p', x:'Em 1717 ele apresentou à Academia Real a **Peregrinação à Ilha de Citera**. Casais elegantes, num fim de tarde dourado, se preparam para embarcar rumo à ilha de Vênus, a deusa do amor, ou talvez para deixá-la. A Academia não sabia em que categoria colocar o quadro e criou uma nova para ele: a **festa galante** (fête galante).'},
    {t:'p', x:'As festas galantes mostram nobres em parques, conversando, tocando música e dançando, num clima de sonho e um pouco de melancolia. Os corpos se inclinam, giram e se oferecem a mão como num **minueto**, a dança de corte da época. Watteau morreu de tuberculose aos 36 anos, mas o gênero que inventou atravessou o século.'},
    {t:'cur', x:'Os gestos dos casais de Watteau lembram passos de dança: a reverência, a mão estendida, o corpo em leve torção. Quem faz balé reconhece o mesmo cuidado com o épaulement, a posição dos ombros em relação ao quadril.'}
  ],
  pergunta: {q:'Por que a Academia criou a categoria "festa galante" em 1717?', opcoes:['Para punir Watteau por pintar atores','Porque ele pediu para ser aceito como paisagista','Porque o quadro de Watteau não cabia em nenhuma categoria existente','Porque o rei exigiu um gênero novo'], certa:2, dica:'Pense na obra que ele apresentou para ser admitido.', explica:'A **Peregrinação à Ilha de Citera** misturava paisagem, retrato de grupo e alegoria. Para aceitá-la, a Academia inventou a **festa galante**.'}
},
{
  titulo: 'Boucher, Fragonard e Tiepolo',
  resumo: 'Tons pastel, amores leves e tetos que se abrem para o céu.',
  blocos: [
    {t:'p', x:'O nome **rococó** vem de *rocaille*, os enfeites de conchas e pedrinhas usados em grutas de jardim. O termo parece ter surgido no fim do século como apelido zombeteiro. Suas marcas são as curvas em S e em C, a assimetria, os tons pastel (rosa, azul-claro, verde-água, dourado) e os temas de amor, jogo e natureza.'},
    {t:'h', x:'Boucher e Fragonard'},
    {t:'p', x:'**François Boucher** (1703 a 1770) foi o pintor favorito de Madame de Pompadour, amiga e conselheira de Luís XV, e se tornou Primeiro Pintor do Rei em 1765. Pintou deusas rosadas, pastores elegantes e desenhou tapeçarias. Também criou cenários e figurinos para a Ópera de Paris, onde a dança fazia parte dos espetáculos.'},
    {t:'img', obra:'balanco'},
    {t:'p', x:'Seu aluno **Jean-Honoré Fragonard** (1732 a 1806) pintou **O Balanço** por volta de 1767. Uma jovem de vestido rosa voa no balanço, empurrada por um homem mais velho, enquanto um rapaz escondido nos arbustos olha para cima. Um sapatinho escapa no ar. É uma cena de flerte e malícia, pintada com pinceladas rápidas e uma vegetação que parece espuma.'},
    {t:'h', x:'Tiepolo e os tetos'},
    {t:'p', x:'Na Itália e na Alemanha, o rococó subiu aos tetos. O veneziano **Giovanni Battista Tiepolo** (1696 a 1770) pintou, entre 1752 e 1753, o enorme afresco da escadaria da **Residência de Würzburg**, palácio projetado pelo arquiteto Balthasar Neumann. Apolo atravessa um céu claro e, nas bordas, aparecem as alegorias dos quatro continentes conhecidos.'},
    {t:'cur', x:'Na época de Boucher, a bailarina Marie Camargo encurtou as saias até acima do tornozelo para que o público visse seus saltos e entrechats. Foi um escândalo e uma pequena revolução no figurino da dança.'}
  ],
  pergunta: {q:'De onde vem a palavra "rococó"?', opcoes:['De rocaille, enfeites de conchas e pedras usados em grutas','Do nome de um pintor chamado Rococo','De uma dança italiana do século XVII','De uma palavra latina que significa "ouro"'], certa:0, dica:'Pense nos ornamentos de jardins e grutas.', explica:'**Rocaille** eram os ornamentos de conchas e rochas. O apelido "rococó" virou depois o nome do estilo.'}
},
{
  titulo: 'As academias e o Salão',
  resumo: 'Quem decidia o que era boa arte, e onde o público via as obras.',
  blocos: [
    {t:'p', x:'Para entender o século XVIII é preciso conhecer as **academias**. A Academia Real de Pintura e Escultura foi fundada em Paris em 1648 e organizou o ensino da arte: desenho a partir de modelos vivos e de esculturas antigas, concursos e regras. Ser aceito como membro dava prestígio e encomendas.'},
    {t:'h', x:'A hierarquia dos gêneros'},
    {t:'p', x:'A Academia classificava os temas da pintura em uma escala de importância, a **hierarquia dos gêneros**:'},
    {t:'lista', itens:[
      '**Pintura histórica:** cenas da Bíblia, da mitologia, da história antiga e alegorias. Era o gênero mais nobre.',
      '**Retrato:** valorizado, mas abaixo da história.',
      '**Cena de gênero:** a vida cotidiana de pessoas comuns.',
      '**Paisagem e natureza-morta:** os gêneros mais baixos, por "só" copiarem a natureza.'
    ]},
    {t:'p', x:'O melhor aluno recebia o **Prêmio de Roma** e passava alguns anos estudando na Academia da França em Roma, diante das ruínas antigas e de Rafael e Michelangelo. David e Ingres ganharam esse prêmio.'},
    {t:'h', x:'O Salão'},
    {t:'p', x:'A Academia expunha as obras dos membros no **Salão**, nome que vem do Salão Quadrado do Louvre. A partir de 1737 a exposição passou a ser regular, e milhares de pessoas iam ver os quadros pendurados do chão ao teto. Surgiu também a crítica de arte: o filósofo Denis Diderot escreveu sobre os Salões e acusou Boucher de pintar só frivolidades.'},
    {t:'obs', x:'Não foi só a pintura que ganhou academia. Luís XIV criou em 1661 a Academia Real de Dança, e é dessa tradição francesa que vêm os nomes dos passos que se usam até hoje nas aulas de balé.'}
  ],
  pergunta: {q:'Na hierarquia dos gêneros da Academia, qual era o gênero mais importante?', opcoes:['Natureza-morta','Retrato','Paisagem','Pintura histórica'], certa:3, dica:'É o gênero que conta grandes histórias com muitas figuras.', explica:'A **pintura histórica** (mitologia, Bíblia, história antiga) ficava no topo, porque exigia imaginação, erudição e domínio da figura humana.'}
},
{
  titulo: 'Pompeia redescoberta e o Neoclassicismo',
  resumo: 'Escavações e viagens trazem de volta a Grécia e Roma.',
  blocos: [
    {t:'p', x:'Em 1738 começaram as escavações de **Herculano** e, dez anos depois, as de **Pompeia**, as cidades romanas soterradas pelo Vesúvio em 79 d.C. Pela primeira vez, a Europa via casas, pinturas de parede, móveis e objetos do cotidiano romano quase intactos. A Antiguidade deixou de ser só literatura e virou algo palpável.'},
    {t:'h', x:'O Grand Tour'},
    {t:'p', x:'Jovens ricos, sobretudo ingleses, faziam o **Grand Tour**, uma longa viagem de formação pela França e pela Itália. Em Roma e Nápoles compravam antiguidades, gravuras das ruínas e retratos de si mesmos entre colunas. Voltavam para casa com o gosto clássico na bagagem.'},
    {t:'p', x:'O alemão **Johann Joachim Winckelmann** escreveu em 1755 que a arte grega tinha "nobre simplicidade e serena grandeza". A frase virou lema de uma geração. Contra as curvas e os enfeites do rococó, o **Neoclassicismo** defendia linhas claras, formas firmes, temas sérios e a imitação dos antigos.'},
    {t:'p', x:'Na arquitetura, igrejas e palácios ganharam pórticos de colunas, frontões triangulares e cúpulas. Em Paris, a igreja de Santa Genoveva, de Jacques-Germain Soufflot, iniciada em 1757, virou o **Panteão**, templo dos grandes homens da França, durante a Revolução.'},
    {t:'h', x:'A dança também muda'},
    {t:'p', x:'O coreógrafo **Jean-Georges Noverre** publicou em 1760 as *Cartas sobre a dança*. Ele defendia o **ballet d\'action**, um balé que contasse uma história com gestos expressivos, sem máscaras e sem figurinos pesados. No fim do século, as bailarinas já dançavam com túnicas leves inspiradas nas estátuas gregas.'},
    {t:'video', titulo:'Pompeia, a cidade congelada no tempo', x:'Procure um vídeo que mostre as casas e as pinturas de parede de Pompeia.', busca:'Pompeii frescoes houses excavation documentary'}
  ],
  pergunta: {q:'Qual frase de Winckelmann resume o ideal neoclássico?', opcoes:['"A arte pela arte"','"Nobre simplicidade e serena grandeza"','"Menos é mais"','"Pintar o que se vê, não o que se sabe"'], certa:1, dica:'Ele estava descrevendo as estátuas gregas.', explica:'Para **Winckelmann**, a arte grega unia **nobre simplicidade e serena grandeza**, o oposto da agitação decorativa do rococó.'}
},
{
  titulo: 'David e a Revolução Francesa',
  resumo: 'Um pintor que transformou a virtude romana em bandeira política.',
  blocos: [
    {t:'p', x:'**Jacques-Louis David** (1748 a 1825) foi o grande nome da pintura neoclássica. Ganhou o Prêmio de Roma em 1774 e voltou da Itália decidido a pintar como os antigos esculpiam: figuras nítidas, como estátuas, em espaços simples.'},
    {t:'img', obra:'horacios'},
    {t:'p', x:'**O Juramento dos Horácios** (1784 a 1785), pintado em Roma e exposto no Salão de 1785, conta uma história da Roma antiga. Três irmãos juram ao pai lutar até a morte pela cidade. À esquerda, os homens são retos, tensos, com braços estendidos; à direita, as mulheres choram, encolhidas. Três arcos ao fundo organizam a cena em três grupos.'},
    {t:'p', x:'O quadro foi encomendado pela Coroa, mas sua mensagem de sacrifício pela pátria acabou lida como um chamado à virtude cívica. Poucos anos depois, em 1789, começou a Revolução Francesa. David se tornou deputado, organizou festas revolucionárias e votou pela morte do rei Luís XVI.'},
    {t:'h', x:'O mártir da Revolução'},
    {t:'img', obra:'marat'},
    {t:'p', x:'Em julho de 1793, o jornalista revolucionário Jean-Paul Marat foi assassinado na banheira por Charlotte Corday. Marat sofria de uma doença de pele e trabalhava ali dentro. David, que era seu amigo, pintou **A Morte de Marat** em poucos meses: o corpo caído, a carta ainda na mão, a faca no chão e um fundo escuro e vazio. O braço pendente lembra o Cristo morto das pinturas de deposição.'},
    {t:'cur', x:'Depois da Revolução, David virou pintor de Napoleão e pintou a sua coroação. Com a volta da monarquia em 1815, foi exilado e morreu em Bruxelas, a mesma cidade onde hoje está A Morte de Marat.'}
  ],
  pergunta: {q:'Em O Juramento dos Horácios, como David organiza a cena?', opcoes:['Numa diagonal cheia de movimento, como no Barroco','Num céu aberto com nuvens e anjos','Com as figuras espalhadas sem ordem','Em grupos separados por três arcos, com os homens retos e as mulheres curvadas'], certa:3, dica:'Repare na arquitetura ao fundo e no contraste entre os dois lados.', explica:'Três **arcos** marcam três grupos. As linhas retas dos homens contrastam com as curvas das mulheres que choram.'}
},
{
  titulo: 'Canova e Ingres',
  resumo: 'O mármore mais delicado da época e a linha pura de um pintor teimoso.',
  blocos: [
    {t:'p', x:'**Antonio Canova** (1757 a 1822), nascido em Possagno, no Vêneto, foi o escultor mais famoso da Europa no seu tempo. Ele estudava as estátuas antigas, mas dava ao mármore uma suavidade de pele que fazia o público querer tocá-lo.'},
    {t:'img', obra:'psique'},
    {t:'p', x:'Em **Psiquê Reanimada pelo Beijo do Amor** (1787 a 1793), o deus Amor desce e desperta Psiquê, que tinha caído num sono mortal. Os dois corpos formam um grande X, e os braços de Psiquê fazem um círculo em volta da cabeça dele. A obra pode ser vista de vários lados, e cada ângulo mostra uma nova composição.'},
    {t:'img', obra:'perseu'},
    {t:'p', x:'O **Perseu com a Cabeça de Medusa** (1797 a 1801) foi comprado pelo papa e colocado no Vaticano no lugar do Apolo do Belvedere, que Napoleão tinha levado para Paris. A foto acima mostra uma segunda versão, de 1804 a 1806, hoje em Nova York. Canova também esculpiu bailarinas, as suas *Dançarinas*, em poses leves, com as mãos nos quadris (ainda não existia a sapatilha de ponta).'},
    {t:'h', x:'Ingres e a linha'},
    {t:'img', obra:'odalisca'},
    {t:'p', x:'**Jean-Auguste-Dominique Ingres** (1780 a 1867) foi aluno de David e defendeu a vida inteira a primazia do desenho. Em **A Grande Odalisca** (1814), uma mulher de harém nos olha por cima do ombro. As costas são longas demais, e os críticos da época disseram que ela tinha "vértebras a mais". Ingres preferia a beleza da linha à exatidão anatômica.'},
    {t:'obs', x:'Compare a odalisca com os Horácios. As duas obras usam contornos limpos e superfície lisa, mas Ingres já mistura o ideal clássico com o gosto pelo Oriente e pela sensualidade, que o Romantismo vai explorar.'}
  ],
  pergunta: {q:'Por que A Grande Odalisca foi criticada na época?', opcoes:['Por usar cores muito escuras','Por ser uma escultura e não uma pintura','Pelas costas alongadas, como se tivesse vértebras a mais','Por mostrar uma cena da Revolução'], certa:2, dica:'Olhe para o comprimento do corpo da figura.', explica:'Ingres alongou as costas para criar uma curva mais bonita. Os críticos viram nisso um erro de anatomia; hoje se entende como escolha.'}
}
],

obras: {
  citera: {titulo:'Peregrinação à Ilha de Citera', autor:'Antoine Watteau', data:'1717', tecnica:'Óleo sobre tela', local:'Museu do Louvre, Paris', img:'citera.webp', alt:'Casais elegantes descem uma colina numa paisagem dourada em direção a um barco, com pequenos cupidos voando no céu', credito:'Wikimedia Commons, domínio público.',
    texto:['Foi a obra de admissão de Watteau na Academia Real, em 1717, e levou à criação da categoria **festa galante**. Os casais formam uma linha sinuosa que desce da estátua de Vênus, à direita, até o barco dourado, à esquerda, cercado de cupidos.','Ainda se discute se os casais estão partindo para a ilha do amor ou indo embora dela. O clima de fim de tarde e alguns olhares para trás sugerem nostalgia. Watteau pintou depois uma segunda versão, hoje em Berlim.'],
    observar:['A linha de casais que serpenteia pela colina, como numa dança.','Os tons dourados e a névoa da paisagem.','Os cupidos voando em volta do barco.']},
  balanco: {titulo:'O Balanço', autor:'Jean-Honoré Fragonard', data:'c. 1767', tecnica:'Óleo sobre tela', local:'Wallace Collection, Londres', img:'balanco.webp', alt:'Jovem de vestido rosa num balanço entre árvores, com um sapato voando no ar e um rapaz deitado nos arbustos olhando para ela', credito:'Wikimedia Commons, domínio público.',
    texto:['Segundo um relato da época, um homem da corte encomendou uma cena com a sua amante no balanço, empurrada por um eclesiástico, e ele próprio escondido para vê-la. Na pintura, quem empurra é um homem mais velho, na sombra.','Tudo é movimento: o vestido infla, o sapatinho voa, as folhas parecem tremer. Uma estátua de Cupido, com o dedo nos lábios, pede segredo. É o rococó no auge da leveza e da malícia.'],
    observar:['O sapatinho voando no centro da tela.','A estátua de Cupido pedindo silêncio.','O contraste entre a moça iluminada e os homens na sombra.']},
  horacios: {titulo:'O Juramento dos Horácios', autor:'Jacques-Louis David', data:'1784 a 1785', tecnica:'Óleo sobre tela', local:'Museu do Louvre, Paris', img:'horacios.webp', alt:'Três irmãos romanos de capacete estendem os braços para três espadas erguidas pelo pai, enquanto mulheres choram à direita, diante de três arcos', credito:'Wikimedia Commons, domínio público.',
    texto:['A história vem da Roma antiga: os três irmãos Horácios lutariam contra os três irmãos Curiácios, da cidade rival de Alba. Uma irmã dos Horácios era noiva de um Curiácio, por isso as mulheres choram: qualquer resultado traria luto.','David pinta como um escultor. A luz é forte e vem da esquerda, o chão é um piso simples, o fundo é escuro, e as figuras se destacam como num relevo antigo. Com mais de três metros de altura, a tela causou sensação no Salão de 1785.'],
    observar:['Os braços estendidos e as três espadas no centro exato.','O contraste entre as linhas retas dos homens e as curvas das mulheres.','Os três arcos que dividem a cena.']},
  marat: {titulo:'A Morte de Marat', autor:'Jacques-Louis David', data:'1793', tecnica:'Óleo sobre tela', local:'Museus Reais de Belas Artes da Bélgica, Bruxelas', img:'marat.webp', alt:'Homem morto numa banheira, com um turbante branco, o braço pendente segurando uma pena e uma carta na outra mão, diante de um fundo escuro', credito:'Wikimedia Commons, domínio público.',
    texto:['David retirou da cena tudo o que fosse feio: Marat tinha uma doença de pele, mas aparece com a pele lisa e um rosto sereno. A caixa de madeira ao lado funciona como uma lápide, com a dedicatória "A Marat, David".','A pintura foi oferecida à Convenção, o parlamento revolucionário, e transformou o político assassinado em mártir. O braço caído lembra as imagens de Cristo morto, trocando a religião pela fé na Revolução.'],
    observar:['O braço pendente que segura a pena.','A metade superior quase vazia, escura e silenciosa.','A caixa de madeira com a dedicatória, como uma lápide.']},
  psique: {titulo:'Psiquê Reanimada pelo Beijo do Amor', autor:'Antonio Canova', data:'1787 a 1793', tecnica:'Mármore', local:'Museu do Louvre, Paris', img:'psique.webp', alt:'Escultura de mármore branco de um jovem alado que segura uma moça deitada, que ergue os braços em volta da cabeça dele', credito:'Foto Kurtab123, Wikimedia Commons, CC BY-SA 4.0.',
    texto:['A história vem de um romance antigo: Psiquê abriu uma caixa proibida e caiu num sono de morte. Amor, o deus Cupido, desce e a desperta com um beijo. Canova escolhe o instante anterior ao beijo, quando os rostos quase se tocam.','O mármore é polido até parecer pele, e as asas abertas de Amor formam uma diagonal com o corpo de Psiquê. A composição foi pensada para quem caminha em volta, como um passo de dois congelado no ar.'],
    observar:['O X formado pelos corpos e pelas asas.','O círculo dos braços de Psiquê em volta da cabeça de Amor.','A diferença de textura entre pele, asas e tecido.']},
  perseu: {titulo:'Perseu com a Cabeça de Medusa', autor:'Antonio Canova', data:'1804 a 1806', tecnica:'Mármore', local:'Metropolitan Museum of Art, Nova York', img:'perseu.webp', alt:'Estátua de mármore de um jovem nu de capacete alado, erguendo uma cabeça cortada com uma mão e uma espada na outra', credito:'Foto de Ad Meskens, escultura de Antonio Canova, Wikimedia Commons, CC BY-SA 3.0.',
    texto:['Perseu, herói grego, ergue a cabeça da Medusa, cujo olhar transformava as pessoas em pedra. A pose lembra de propósito o Apolo do Belvedere, estátua antiga famosíssima do Vaticano.','Quando Napoleão levou o Apolo para Paris, o papa comprou a primeira versão do Perseu (1797 a 1801) e a colocou no mesmo lugar, nos Museus Vaticanos. Esta é uma segunda versão, feita depois para outra encomenda. Depois da queda de Napoleão, foi Canova quem negociou a volta de muitas obras para Roma.'],
    observar:['O braço erguido com a cabeça da Medusa.','O peso do corpo apoiado numa perna, à maneira clássica.','A expressão calma do herói, sem drama.']},
  odalisca: {titulo:'A Grande Odalisca', autor:'Jean-Auguste-Dominique Ingres', data:'1814', tecnica:'Óleo sobre tela', local:'Museu do Louvre, Paris', img:'odalisca.webp', alt:'Mulher nua deitada de costas sobre tecidos azuis, olhando por cima do ombro, com um turbante e um leque de penas na mão', credito:'Wikimedia Commons, domínio público.',
    texto:['Odalisca era uma mulher do harém, um tema que fascinava os europeus. O quadro foi encomendado por Carolina Murat, irmã de Napoleão e rainha de Nápoles. Exposto no Salão de 1819, foi criticado pela anatomia estranha.','O turbante, o leque de penas de pavão e o narguilé criam um Oriente imaginado, mais fantasia do que observação. A pele é lisa como porcelana, e o contorno das costas desenha uma curva longa e contínua.'],
    observar:['As costas alongadas além do natural.','O olhar frio e distante por cima do ombro.','Os tecidos azuis e o leque de penas.']},
  tiepolo: {desafio:true, titulo:'Teto da escadaria da Residência de Würzburg', autor:'Giovanni Battista Tiepolo', data:'1752 a 1753', tecnica:'Afresco', local:'Residência de Würzburg, Alemanha', img:'tiepolo.webp', alt:'Teto pintado com céu claro, nuvens e figuras flutuando, e grupos de personagens exóticos ao longo das bordas', credito:'Foto Myriam Thyes, Wikimedia Commons, CC BY-SA 4.0.'},
  pantheon: {desafio:true, titulo:'Panteão de Paris (antiga igreja de Santa Genoveva)', autor:'Jacques-Germain Soufflot', data:'iniciado em 1757, concluído em 1790', tecnica:'Arquitetura em pedra, com pórtico de colunas coríntias, frontão e cúpula', local:'Paris, França', img:'pantheon.webp', alt:'Edifício de pedra clara com um pórtico de colunas, frontão triangular e uma grande cúpula no alto', credito:'Foto Moonik, Wikimedia Commons, CC BY-SA 3.0.'}
},
ordemObras: ['citera','balanco','horacios','marat','psique','perseu','odalisca'],

leituraIntro: 'Nestas leituras, compare sempre: curvas, cores claras e movimento no rococó; linhas retas, luz firme e seriedade no Neoclassicismo.',
leitura: [
  {obra:'balanco', titulo:'O Balanço de Fragonard', intro:'Uma cena de flerte num jardim, pintada no auge do rococó.',
   passos:[
    {q:'Passo 1, o que se vê. Que detalhe está bem no centro do movimento da cena?', opcoes:['Uma espada caída','Um livro aberto','Um cachorro latindo','Um sapatinho voando no ar'], certa:3, dica:'Algo escapou do pé da jovem.', explica:'O **sapatinho** voando é o ponto de maior leveza e malícia da tela.'},
    {q:'Passo 2, como foi feito. Como são as pinceladas da vegetação?', opcoes:['Rápidas e soltas, fazendo as folhas parecerem espuma','Lisas e invisíveis, como em Ingres','Feitas com régua e compasso','Grossas camadas de tinta preta'], certa:0, dica:'Pense na sensação de movimento das árvores.', explica:'Fragonard usa **pinceladas soltas** e cores claras, que dão vida e leveza à cena.'},
    {q:'Passo 3, o que significa. O que a estátua de Cupido com o dedo nos lábios sugere?', opcoes:['Que a cena é um funeral','Que é hora de rezar','Que há um segredo amoroso','Que a jovem está doente'], certa:2, dica:'É o gesto de pedir silêncio.', explica:'O Cupido pede **segredo**: a cena é um flerte escondido.'},
    {q:'Passo 4, contexto. Para que público esse tipo de quadro era pintado?', opcoes:['Para igrejas e mosteiros','Para aristocratas, em casas particulares','Para assembleias revolucionárias','Para escolas públicas'], certa:1, dica:'Pense em quem encomendou a cena.', explica:'O rococó atendia ao gosto da **aristocracia**, em salões íntimos e decorados.'}
   ]},
  {obra:'horacios', titulo:'O Juramento dos Horácios', intro:'A tela que virou manifesto do Neoclassicismo.',
   passos:[
    {q:'Passo 1, o que se vê. O que está exatamente no centro da composição?', opcoes:['O rosto de uma mulher','Uma janela aberta','As espadas erguidas pelo pai','Um altar com fogo'], certa:2, dica:'Siga os braços estendidos dos filhos.', explica:'As **três espadas** no centro são o foco do juramento.'},
    {q:'Passo 2, como foi feito. Como são as figuras dos homens?', opcoes:['Nítidas e firmes, como estátuas em relevo','Borradas e misturadas ao fundo','Pequenas, perdidas numa paisagem','Pintadas só com tons pastel'], certa:0, dica:'David queria pintar como os antigos esculpiam.', explica:'Contornos **nítidos**, luz forte e poses firmes dão às figuras um ar de escultura.'},
    {q:'Passo 3, o que significa. Que valor a cena exalta?', opcoes:['O prazer e o amor','O sacrifício pela pátria','A vida no campo','A riqueza da corte'], certa:1, dica:'Os irmãos juram lutar até a morte por Roma.', explica:'A **virtude cívica**, o dever acima dos sentimentos, é o centro da obra.'},
    {q:'Passo 4, contexto. Que acontecimento veio poucos anos depois e deu nova leitura ao quadro?', opcoes:['A descoberta de Pompeia','A morte de Luís XIV','A fundação da Academia','A Revolução Francesa'], certa:3, dica:'Começou em 1789.', explica:'Com a **Revolução Francesa**, a mensagem de sacrifício pela pátria ganhou tom político.'}
   ]},
  {obra:'psique', titulo:'Psiquê e Amor de Canova', intro:'Uma escultura feita para ser vista de todos os lados, por quem anda em volta dela.',
   passos:[
    {q:'Passo 1, o que se vê. Que forma os dois corpos e as asas desenham juntos?', opcoes:['Um X','Uma linha reta vertical','Um quadrado','Uma pirâmide fechada'], certa:0, dica:'Siga as diagonais das asas e do corpo de Psiquê.', explica:'As diagonais se cruzam formando um **X**, que dá dinamismo à cena.'},
    {q:'Passo 2, como foi feito. O que dá ao mármore a aparência de pele?', opcoes:['Pintura cor-de-rosa por cima','Uma camada de cera colorida','O polimento cuidadoso da superfície','O uso de bronze no lugar do mármore'], certa:2, dica:'Pense no acabamento da pedra.', explica:'Canova **polia** o mármore por longo tempo até a superfície ficar suave como pele.'},
    {q:'Passo 3, o que significa. Que instante da história Canova escolheu?', opcoes:['A queda de Psiquê no sono','O casamento dos dois no Olimpo','O momento logo antes do beijo','A briga entre Psiquê e Vênus'], certa:2, dica:'Os rostos ainda não se tocam.', explica:'É o instante de **suspensão** antes do beijo, cheio de expectativa.'},
    {q:'Passo 4, contexto. Que ideal artístico do fim do século XVIII essa obra representa?', opcoes:['O rococó decorativo','O Neoclassicismo inspirado na Antiguidade','O Realismo dos trabalhadores','O Barroco das igrejas'], certa:1, dica:'Tema mitológico, mármore branco, formas serenas.', explica:'É uma obra **neoclássica**: tema antigo, forma clara e serenidade, mesmo num momento de emoção.'}
   ]}
],

glossario: [
  {termo:'Academia', def:'Instituição oficial que ensinava arte, organizava concursos e exposições e definia regras de gosto, como a Academia Real de Paris, de 1648.'},
  {termo:'Ballet d\'action', def:'Balé que conta uma história com gestos expressivos, defendido por Jean-Georges Noverre a partir de 1760.'},
  {termo:'Chinoiserie', def:'Decoração inspirada numa China imaginada, muito usada no rococó em porcelanas, papéis de parede e tecidos.'},
  {termo:'Escorço', def:'Representação de um corpo ou objeto encurtado pela perspectiva, muito usada em tetos vistos de baixo.'},
  {termo:'Festa galante', def:'Gênero criado para Watteau em 1717: nobres elegantes em festas e passeios ao ar livre.'},
  {termo:'Frontão', def:'Remate triangular acima de um pórtico de colunas, típico dos templos gregos e da arquitetura neoclássica.'},
  {termo:'Grand Tour', def:'Viagem de formação de jovens ricos europeus, sobretudo ingleses, pela França e pela Itália no século XVIII.'},
  {termo:'Hierarquia dos gêneros', def:'Escala de importância dos temas da pintura segundo a Academia, com a pintura histórica no topo.'},
  {termo:'Neoclassicismo', def:'Estilo da segunda metade do século XVIII e começo do XIX que imita a arte grega e romana, com linhas claras e temas sérios.'},
  {termo:'Odalisca', def:'Mulher de um harém; tema frequente na pintura europeia do século XIX.'},
  {termo:'Orientalismo', def:'Representação do Oriente pelos artistas europeus, muitas vezes mais imaginada do que observada.'},
  {termo:'Pintura histórica', def:'Gênero mais nobre da Academia: cenas da Bíblia, da mitologia, da história antiga e alegorias.'},
  {termo:'Pórtico', def:'Entrada coberta sustentada por colunas, na frente de um edifício.'},
  {termo:'Prêmio de Roma', def:'Prêmio da Academia que levava o melhor aluno a estudar alguns anos em Roma.'},
  {termo:'Rocaille', def:'Ornamento de conchas, pedras e formas curvas usado em grutas e interiores, que deu nome ao rococó.'},
  {termo:'Rococó', def:'Estilo decorativo de cerca de 1715 a 1770, com curvas, assimetria, tons pastel e temas leves de amor e festa.'},
  {termo:'Salão', def:'Exposição oficial da Academia em Paris, regular a partir de 1737, no Salão Quadrado do Louvre.'}
],

desafioIntro: 'Oito perguntas, quatro delas com imagens que não apareceram nas aulas. Só vale a primeira resposta. Acerte 6 para ganhar a **Medalha do Salão**.',
desafio: [
  {obra:'tiepolo', q:'Este afresco cobre o teto da escadaria de um palácio alemão. Quem o pintou?', opcoes:['Giovanni Battista Tiepolo','Jacques-Louis David','François Boucher','Antoine Watteau'], certa:0, explica:'É o teto de **Tiepolo** na Residência de Würzburg, pintado entre 1752 e 1753.'},
  {obra:'tiepolo', q:'O que aparece nas bordas deste teto, em volta do céu central?', opcoes:['Os doze apóstolos','Cenas da Revolução Francesa','Retratos dos reis da França','As alegorias dos quatro continentes'], certa:3, explica:'Nas bordas estão **Europa, Ásia, África e América**, os continentes conhecidos, prestando homenagem ao príncipe-bispo.'},
  {obra:'pantheon', q:'Que elementos clássicos marcam a fachada deste edifício parisiense?', opcoes:['Arcos ogivais e vitrais góticos','Pórtico de colunas, frontão triangular e cúpula','Torres de tijolo e telhado de ardósia','Curvas em S e enfeites de conchas'], certa:1, explica:'O **Panteão** de Soufflot usa pórtico, frontão e cúpula, o vocabulário da Antiguidade.'},
  {obra:'pantheon', q:'Este edifício começou como igreja de Santa Genoveva. Em que se transformou durante a Revolução?', opcoes:['Num palácio real','Num museu de pintura','Num mausoléu dos grandes homens da França','Numa fábrica'], certa:2, explica:'Virou o **Panteão**, onde a França honra figuras como Voltaire e Rousseau.'},
  {q:'Qual pintor foi o favorito de Madame de Pompadour e criou cenários para a Ópera de Paris?', opcoes:['Ingres','François Boucher','David','Canova'], certa:1, explica:'**Boucher** foi o pintor de Pompadour e Primeiro Pintor do Rei a partir de 1765.'},
  {q:'Que coreógrafo defendeu o ballet d\'action nas Cartas sobre a dança, de 1760?', opcoes:['Jean-Georges Noverre','Marius Petipa','Pierre Beauchamp','August Bournonville'], certa:0, explica:'**Noverre** queria um balé que contasse histórias com gestos expressivos, sem máscaras.'},
  {q:'Qual é a ordem cronológica correta?', opcoes:['A Grande Odalisca, O Balanço, O Juramento dos Horácios','O Juramento dos Horácios, Peregrinação à Ilha de Citera, A Grande Odalisca','O Balanço, A Grande Odalisca, Peregrinação à Ilha de Citera','Peregrinação à Ilha de Citera, O Balanço, O Juramento dos Horácios'], certa:3, explica:'Citera (1717), O Balanço (c. 1767), Horácios (1784 a 1785). A Odalisca é de 1814.'},
  {q:'Que escavações do século XVIII ajudaram a despertar o Neoclassicismo?', opcoes:['As de Herculano e Pompeia','As de Troia e Micenas','As de Lascaux e Altamira','As de Göbekli Tepe'], certa:0, explica:'**Herculano** (1738) e **Pompeia** (1748) revelaram o cotidiano romano e renovaram o gosto pela Antiguidade.'}
]
};
