/* Módulo 24 de artes visuais: Pós-impressionismo, Simbolismo e Art Nouveau */
window.MODULOS = window.MODULOS || {};
window.MODULOS.av24 = {
intro: 'Depois do Impressionismo, cada pintor seguiu o próprio caminho: Seurat com pontos de cor, Cézanne com volumes, Van Gogh com emoção, Gauguin com cor pura. Neste módulo você aprende a reconhecer cada um pela pincelada e conhece, ao lado deles, os cartazes de Montmartre, as esculturas de Rodin e Camille Claudel, o ouro de Klimt, o grito de Munch e a curva da Art Nouveau.',

aulas: [
{
  titulo: 'Seurat e o pontilhismo',
  resumo: 'Um pintor metódico troca a pincelada rápida por milhares de pontos de cor pura.',
  blocos: [
    {t:'p', x:'O nome **Pós-impressionismo** foi criado em 1910 pelo crítico inglês Roger Fry. Ele reúne artistas muito diferentes, que partiram da cor clara dos impressionistas e quiseram ir além da impressão passageira: mais estrutura, mais símbolo ou mais emoção.'},
    {t:'h', x:'Ciência da cor'},
    {t:'p', x:'**Georges Seurat** (1859 a 1891) leu os tratados de cor de cientistas como o químico Michel-Eugène Chevreul. A ideia central era a **mistura óptica**: em vez de misturar azul e amarelo na paleta, o pintor põe pontinhos das duas cores lado a lado, e o olho faz a mistura à distância.'},
    {t:'img', obra:'grandejatte'},
    {t:'p', x:'Entre 1884 e 1886 Seurat trabalhou na **Tarde de domingo na ilha da Grande Jatte**, ilha do Sena onde os parisienses passeavam. Fez dezenas de estudos antes da tela final, de cerca de 2 por 3 metros, exposta em 1886 na oitava e última exposição dos impressionistas.'},
    {t:'p', x:'O método recebeu o nome de **pontilhismo** (Seurat preferia divisionismo). As figuras rígidas de perfil lembram frisos antigos: é um domingo de lazer congelado. Seurat morreu aos 31 anos, em 1891, e seu amigo **Paul Signac** continuou o método.'},
    {t:'obs', x:'Amplie a Grande Jatte: de perto, o gramado vira um mosaico de verdes, amarelos e laranjas; de longe, volta a ser grama ao sol.'}
  ],
  pergunta: {q:'O que é a mistura óptica usada por Seurat?', opcoes:['Misturar todas as cores na paleta até virar cinza','Pintar só em preto e branco','Pôr pontos de cores puras lado a lado para o olho misturá-los à distância','Usar espelhos para refletir a luz na tela'], certa:2, dica:'Quem faz a mistura não é o pincel.', explica:'Na **mistura óptica**, as cores se fundem no olho de quem olha de longe.'}
},
{
  titulo: 'Cézanne',
  resumo: 'O pintor de Aix-en-Provence que construía a paisagem como uma arquitetura de cor.',
  blocos: [
    {t:'p', x:'**Paul Cézanne** (1839 a 1906) nasceu em Aix-en-Provence, no sul da França, e foi amigo de infância do escritor Émile Zola. Participou da primeira exposição impressionista, em 1874, mas foi muito criticado e acabou voltando a pintar na Provença.'},
    {t:'h', x:'Volume e estrutura'},
    {t:'p', x:'Para Cézanne, o Impressionismo dissolvia as coisas na luz. Ele queria fazer dele algo sólido e duradouro, como a arte dos museus, e construía as formas com pequenas pinceladas paralelas, como tijolos de cor.'},
    {t:'p', x:'Numa carta de 1904, aconselhou o pintor Émile Bernard a tratar a natureza "pelo cilindro, pela esfera e pelo cone". Também juntava pontos de vista diferentes num quadro: a mesa inclina, a jarra parece vista de cima e de lado.'},
    {t:'img', obra:'victoire'},
    {t:'p', x:'O **Monte Sainte-Victoire**, perto de Aix, virou seu grande tema: ele o pintou dezenas de vezes, em óleo e aquarela. Campos, árvores e casas formam planos de verde, ocre e azul que levam o olhar até o pico.'},
    {t:'cur', x:'Picasso e Braque estudaram Cézanne com atenção. A frase "Cézanne é o pai de todos nós" é atribuída tanto a Picasso quanto a Matisse.'}
  ],
  pergunta: {q:'Como Cézanne dava solidez às formas?', opcoes:['Com pequenas pinceladas construtivas, como tijolos de cor','Com contornos pretos e cores chapadas','Com milhares de pontos minúsculos','Com folha de ouro sobre a tela'], certa:0, dica:'Pense em uma construção feita peça por peça.', explica:'Cézanne **construía** a forma com pinceladas paralelas e planos de cor.'}
},
{
  titulo: 'Van Gogh',
  resumo: 'Dez anos de pintura intensa, cartas ao irmão e uma pincelada que mostra o que se sente.',
  blocos: [
    {t:'p', x:'**Vincent van Gogh** (1853 a 1890) nasceu na Holanda, filho de um pastor. Trabalhou numa galeria de arte e tentou ser pregador entre mineiros da Bélgica antes de decidir, por volta dos 27 anos, ser pintor. Em cerca de dez anos deixou centenas de pinturas.'},
    {t:'p', x:'Muito do que sabemos vem das **cartas** ao irmão **Theo**, comerciante de arte em Paris, que o sustentou. Em vida vendeu pouquíssimo.'},
    {t:'h', x:'Da terra escura ao amarelo de Arles'},
    {t:'p', x:'As primeiras obras, como **Os Comedores de Batata** (1885), são escuras. Em Paris, a partir de 1886, ele conheceu os impressionistas e as gravuras japonesas, e a paleta clareou. Em 1888 foi para Arles, atrás da luz do sul, e pintou girassóis, campos e a Casa Amarela.'},
    {t:'p', x:'Em dezembro de 1888, numa crise, ele feriu a própria orelha esquerda; os relatos divergem sobre se foi uma parte ou a orelha inteira. Em maio de 1889 pediu para ser internado no asilo de Saint-Rémy-de-Provence. O diagnóstico não se sabe: epilepsia e transtorno bipolar estão entre as hipóteses.'},
    {t:'img', obra:'noite'},
    {t:'p', x:'Em Saint-Rémy, em junho de 1889, ele pintou **A Noite Estrelada**. Em 1890 mudou-se para Auvers-sur-Oise e morreu em julho, dois dias depois de um ferimento a bala. A maioria dos estudiosos aceita o suicídio; a hipótese de um disparo acidental de terceiros é discutida, mas não comprovada. Johanna, viúva de Theo, guardou obras e cartas e tornou Vincent conhecido.'},
    {t:'obs', x:'Repare nas pinceladas: no céu elas giram, no cipreste sobem como chamas, nas casas são curtas e retas. A tinta grossa, o **empaste**, mostra o gesto e a emoção.'}
  ],
  pergunta: {q:'Qual é a principal fonte para conhecer as ideias de Van Gogh sobre a própria pintura?', opcoes:['Um diário publicado por ele em vida','Entrevistas dadas a jornais de Paris','Um manual de pintura escrito por Gauguin','As cartas que escreveu, sobretudo ao irmão Theo'], certa:3, dica:'Ele escrevia muito para alguém da família.', explica:'As **cartas a Theo** contam as escolhas de cor, os projetos e as dificuldades de Vincent.'}
},
{
  titulo: 'Gauguin',
  resumo: 'Um ex-corretor da bolsa troca Paris pela Bretanha e pelo Taiti em busca de uma arte "primitiva".',
  blocos: [
    {t:'p', x:'**Paul Gauguin** (1848 a 1903) passou parte da infância no Peru e foi corretor da bolsa em Paris, onde colecionava impressionistas e pintava nas horas vagas. Depois da crise financeira de 1882, decidiu viver só da arte.'},
    {t:'h', x:'Cor pura e contorno'},
    {t:'p', x:'Em **Pont-Aven**, na Bretanha, Gauguin e o jovem Émile Bernard criaram um estilo de cores chapadas cercadas por contornos escuros, como nos vitrais: o **cloisonismo**. A ideia de pintar de memória, simplificando, chamou-se **sintetismo**.'},
    {t:'p', x:'Para ele, a cor não precisava copiar a natureza. Na **Visão depois do sermão** (1888), camponesas bretãs imaginam a luta de Jacó com o anjo sobre um chão vermelho vivo.'},
    {t:'img', obra:'gauguin'},
    {t:'p', x:'Em 1891 ele partiu para o **Taiti**, colônia francesa, em busca de um paraíso que imaginava intocado. Lá pintou **De onde viemos? O que somos? Para onde vamos?** (1897 a 1898), tela de quase 4 metros de largura que, lida da direita para a esquerda, vai de um bebê a uma velha encolhida.'},
    {t:'p', x:'Gauguin morreu em 1903 nas Ilhas Marquesas. Hoje sua obra é vista com olhar crítico: o Taiti que pintou é em boa parte fantasia europeia, e suas relações com adolescentes taitianas são discutidas. Mas sua cor livre abriu caminho para o Fauvismo.'},
    {t:'cur', x:'Gauguin e Van Gogh dividiram a Casa Amarela em Arles por cerca de dois meses, no fim de 1888, e brigavam sobre arte: Gauguin queria pintar de memória, Van Gogh diante do modelo.'}
  ],
  pergunta: {q:'O que caracteriza o cloisonismo de Gauguin e Bernard?', opcoes:['Pontos de cor pura lado a lado','Cores chapadas cercadas por contornos escuros, como num vitral','Pinceladas grossas em redemoinho','Imitação exata das sombras e da luz natural'], certa:1, dica:'O nome vem dos esmaltes em que a cor fica entre filetes de metal.', explica:'No **cloisonismo**, áreas de cor plana são separadas por linhas escuras.'}
},
{
  titulo: 'Toulouse-Lautrec e o cartaz',
  resumo: 'A noite de Montmartre vira imagem de rua com a litografia colorida.',
  blocos: [
    {t:'p', x:'**Henri de Toulouse-Lautrec** (1864 a 1901) vinha de uma família nobre de Albi. Na adolescência fraturou as duas pernas, que pararam de crescer; supõe-se hoje uma doença genética dos ossos. Ele se instalou em **Montmartre**, o bairro boêmio de Paris, e desenhou seus cabarés e teatros.'},
    {t:'h', x:'O Moulin Rouge'},
    {t:'p', x:'O **Moulin Rouge** abriu em 1889 e ficou famoso pelo **cancã**, com pernas lançadas para o alto e espacates. Em 1891 os donos encomendaram a Lautrec um cartaz, o primeiro dele, que o tornou célebre.'},
    {t:'img', obra:'goulue'},
    {t:'p', x:'No cartaz **Moulin Rouge: La Goulue**, a dançarina levanta a perna no centro, de saia branca. Na frente, a silhueta cinza de Valentin le Désossé ("o desossado"), parceiro famoso pela flexibilidade, corta a cena.'},
    {t:'p', x:'A técnica é a **litografia**: desenho com material gorduroso sobre pedra, uma pedra para cada cor. Das **gravuras japonesas** Lautrec tirou as cores chapadas, os contornos fortes e as figuras cortadas pela borda. O cartaz, antes só anúncio, virou arte. Ele morreu em 1901, aos 36 anos, com a saúde arruinada pelo álcool.'},
    {t:'cur', x:'No cancã há movimentos parecidos com o grand battement e o espacate do balé, mas o objetivo era a ousadia, não a linha limpa da dança acadêmica.'}
  ],
  pergunta: {q:'Que influência artística ajuda a explicar as cores chapadas e as figuras cortadas dos cartazes de Lautrec?', opcoes:['Os mosaicos romanos','A pintura holandesa do século XVII','As gravuras japonesas','Os afrescos do Renascimento'], certa:2, dica:'Era uma moda em Paris desde os anos 1860.', explica:'As **gravuras japonesas** ensinaram a Lautrec a cor plana e os enquadramentos ousados.'}
},
{
  titulo: 'Rodin e Camille Claudel',
  resumo: 'O escultor mais famoso da época e a artista que trabalhou ao seu lado e criou uma obra própria.',
  blocos: [
    {t:'p', x:'**Auguste Rodin** (1840 a 1917) foi recusado três vezes pela Escola de Belas Artes. Sua **A Idade do Bronze** (1877) era tão natural que o acusaram, sem razão, de ter moldado o corpo do modelo vivo.'},
    {t:'h', x:'A Porta do Inferno'},
    {t:'p', x:'Em 1880 o governo francês encomendou a Rodin uma porta de bronze para um museu, inspirada no Inferno de Dante. O museu nunca foi construído, mas Rodin trabalhou na **Porta do Inferno** por décadas. Muitas figuras viraram obras independentes, como **O Pensador**, que no alto da porta representava o poeta, e **O Beijo**.'},
    {t:'p', x:'Rodin deixava marcas dos dedos e partes presas à pedra bruta, o **non finito**. Desenhou muitas dançarinas, como as bailarinas cambojanas que visitaram a França em 1906, e em 1912 defendeu publicamente o polêmico **Fauno** de Nijinsky.'},
    {t:'h', x:'Camille Claudel'},
    {t:'p', x:'**Camille Claudel** (1864 a 1943), irmã do poeta Paul Claudel, entrou no ateliê de Rodin por volta de 1884. Foi aluna, colaboradora e, por anos, companheira dele. Depois da separação, nos anos 1890, buscou um estilo próprio, numa época em que uma escultora tinha poucas encomendas.'},
    {t:'img', obra:'valsa'},
    {t:'p', x:'Em **A Valsa**, um casal gira inclinado, quase perdendo o equilíbrio. Em 1913, pouco depois da morte do pai, Camille foi internada em hospital psiquiátrico a pedido da família e lá ficou 30 anos, até morrer, em 1943. Hoje sua obra é revista com atenção e tem um museu próprio, aberto em 2017.'},
    {t:'obs', x:'Compare A Valsa com um pas de deux: o equilíbrio está fora do eixo de cada um, no ponto entre os dois. Se um soltasse, o outro cairia.'}
  ],
  pergunta: {q:'De que grande projeto de Rodin saíram O Pensador e O Beijo?', opcoes:['Do monumento a Balzac','Da fachada da Ópera de Paris','Do túmulo de Napoleão','Da Porta do Inferno'], certa:3, dica:'Era uma porta de bronze inspirada em Dante.', explica:'Os dois nasceram como figuras da **Porta do Inferno**, encomendada em 1880.'}
},
{
  titulo: 'Simbolismo, Klimt, Munch e Art Nouveau',
  resumo: 'Sonho, angústia, ouro e curvas: a arte do fim do século olha para dentro.',
  blocos: [
    {t:'p', x:'Em 1886 o poeta Jean Moréas publicou um manifesto do **Simbolismo**. Os simbolistas queriam sugerir sonhos e estados da alma, em vez de descrever o mundo. Na pintura, Gustave Moreau e Odilon Redon criaram imagens misteriosas de mitos, flores e olhos flutuantes.'},
    {t:'h', x:'Klimt e a Secessão'},
    {t:'p', x:'Em 1897 artistas de Viena deixaram a associação oficial e fundaram a **Secessão**, presidida por **Gustav Klimt** (1862 a 1918), com o lema "A cada época sua arte, à arte sua liberdade".'},
    {t:'img', obra:'beijo'},
    {t:'p', x:'Filho de um gravador de ouro, Klimt viu em 1903 os mosaicos bizantinos de Ravena e, na sua fase dourada, usou **folha de ouro** na pintura. Em **O Beijo** (1907 a 1908), o casal se funde num manto de ouro, com retângulos no dele e círculos e flores no dela.'},
    {t:'img', obra:'grito'},
    {t:'p', x:'O norueguês **Edvard Munch** (1863 a 1944) pintou **O Grito** em 1893. Numa anotação, contou que caminhava ao pôr do sol quando o céu ficou vermelho como sangue e ele sentiu um grito atravessar a natureza. Fez várias versões e é visto como precursor do **Expressionismo**.'},
    {t:'h', x:'A curva da Art Nouveau'},
    {t:'p', x:'A **Art Nouveau**, nome de uma loja aberta em Paris em 1895, levou curvas de plantas e flores a móveis, joias, cartazes, prédios e entradas de metrô. Na Alemanha chamou-se Jugendstil; na Itália, Liberty.'},
    {t:'video', titulo:'A dança serpentina de Loie Fuller', x:'A americana Loie Fuller, com seus véus enormes girando, foi uma das musas da Art Nouveau.', busca:'Loie Fuller serpentine dance 1896 film'}
  ],
  pergunta: {q:'Que experiência Klimt teve em 1903 que ajuda a explicar o ouro de sua fase dourada?', opcoes:['Viu os mosaicos bizantinos de Ravena','Visitou o Taiti com Gauguin','Estudou pontilhismo com Seurat','Trabalhou como cartazista em Montmartre'], certa:0, dica:'Pense em igrejas cobertas de pedrinhas douradas na Itália.', explica:'Os fundos dourados dos **mosaicos de Ravena** inspiraram o ouro de Klimt.'}
}
],

obras: {
  grandejatte: {titulo:'Tarde de domingo na ilha da Grande Jatte', autor:'Georges Seurat', data:'1884 a 1886', tecnica:'Óleo sobre tela', local:'Art Institute of Chicago, Estados Unidos', img:'grandejatte.webp', alt:'Parisienses passeiam à beira de um rio num parque ensolarado, pintados com pontos de cor, com uma mulher de guarda-sol e um macaco à direita', credito:'Wikimedia Commons, domínio público.',
    texto:['Casais, crianças, soldados e uma mulher que pesca aproveitam o domingo numa ilha do Sena. Seurat cobriu a tela, ponto a ponto, com cores puras, e depois ainda pintou uma borda de pontos em volta.','Quase ninguém se olha. Muitos veem no quadro uma crônica um pouco irônica da vida moderna: pessoas lado a lado, mas isoladas.'],
    observar:['Os pontos de cor no gramado, na sombra e no sol.','A mulher com o macaco na coleira, à direita.','As figuras paradas de perfil.']},
  victoire: {titulo:'Monte Sainte-Victoire', autor:'Paul Cézanne', data:'c. 1880 a 1890 (uma das muitas versões)', tecnica:'Óleo sobre tela', local:'Uma das versões pintadas por Cézanne (há exemplares em vários museus)', img:'victoire.webp', alt:'Paisagem com campos verdes e ocres, árvores e casas, e ao fundo uma montanha azulada', credito:'Wikimedia Commons, domínio público.',
    texto:['A montanha, perto de Aix-en-Provence, aparece em dezenas de óleos e aquarelas de Cézanne. Cada versão muda o ponto de vista, a luz e o grau de simplificação.','Em vez de linhas de perspectiva, a cor constrói o espaço: verdes e ocres na frente, azuis ao longe, em pequenos planos encaixados como num mosaico.'],
    observar:['As pinceladas em pequenos planos encaixados.','O azul da montanha, que a empurra para longe.','Campos e casas como formas geométricas simples.']},
  noite: {titulo:'A Noite Estrelada', autor:'Vincent van Gogh', data:'1889', tecnica:'Óleo sobre tela, 73,7 × 92,1 cm', local:'Museu de Arte Moderna (MoMA), Nova York', img:'noite.webp', alt:'Céu noturno com redemoinhos azuis e estrelas amarelas sobre uma aldeia, com um cipreste escuro em primeiro plano', credito:'Vincent van Gogh, via Wikimedia Commons (Google Art Project), domínio público.',
    texto:['Pintada em junho de 1889 no asilo de Saint-Rémy-de-Provence, onde Van Gogh se internara por vontade própria. A vista vem da janela do quarto, mas a aldeia e a torre da igreja são em boa parte imaginadas.','Ele próprio não a considerava das suas melhores, mas hoje é uma das pinturas mais conhecidas do mundo. O céu em movimento e o cipreste em chama mostram uma natureza sentida mais do que copiada.'],
    observar:['O grande redemoinho no centro do céu.','O cipreste que sobe como uma chama.','A aldeia calma diante do céu agitado.']},
  gauguin: {titulo:'De onde viemos? O que somos? Para onde vamos?', autor:'Paul Gauguin', data:'1897 a 1898', tecnica:'Óleo sobre tela', local:'Museum of Fine Arts, Boston, Estados Unidos', img:'gauguin.webp', alt:'Tela larga com figuras taitianas numa paisagem verde e azul, um bebê à direita, um ídolo azul e uma velha encolhida à esquerda', credito:'Wikimedia Commons, domínio público.',
    texto:['Gauguin considerava esta tela enorme seu testamento artístico, e escreveu o título no canto superior esquerdo. Lida da direita para a esquerda, vai do nascimento à velhice, com a figura que colhe um fruto no centro.','As cores são chapadas e o espaço é raso, como uma tapeçaria. É uma pergunta filosófica feita com imagens, bem ao gosto do Simbolismo.'],
    observar:['O bebê à direita e a velha à esquerda.','A figura central de braços erguidos colhendo um fruto.','O ídolo azul e o fundo plano.']},
  goulue: {titulo:'Moulin Rouge: La Goulue', autor:'Henri de Toulouse-Lautrec', data:'1891', tecnica:'Cartaz em litografia colorida', local:'Exemplares em vários museus e coleções', img:'goulue.webp', alt:'Cartaz com uma dançarina de saia branca levantando a perna, a silhueta cinza de um homem na frente e o público em sombras pretas ao fundo', credito:'Wikimedia Commons, domínio público.',
    texto:['Primeiro cartaz de Lautrec, impresso em grande formato. As letras repetidas no alto chamam a atenção na rua, e La Goulue, estrela do cancã, ocupa o centro.','Como nas gravuras japonesas, a silhueta chapada de Valentin na frente cria profundidade, e o público vira uma faixa preta. Tudo se lê de longe, num relance.'],
    observar:['A saia branca de La Goulue como centro de luz.','A silhueta cinza de Valentin na frente.','O público como faixa de sombras pretas.']},
  valsa: {titulo:'A Valsa', autor:'Camille Claudel', data:'modelo c. 1889 a 1905 (há várias versões)', tecnica:'Bronze', local:'Exemplar fotografado em Munique, Alemanha', img:'valsa.webp', alt:'Escultura de bronze de um casal dançando abraçado, inclinado para um lado, com a saia da mulher enrolada como uma onda', credito:'Foto Szilas, Wikimedia Commons, domínio público.',
    texto:['Camille Claudel fez várias versões deste tema. O casal está tão inclinado que parece desafiar a gravidade: o equilíbrio depende do abraço.','Um inspetor do governo achou a primeira versão, com o par nu, sensual demais, e ela acrescentou o drapeado, que virou parte do movimento, como um rodopio de saia.'],
    observar:['A inclinação forte do casal.','O drapeado que gira como uma onda.','Os rostos encostados.']},
  beijo: {titulo:'O Beijo', autor:'Gustav Klimt', data:'1907 a 1908', tecnica:'Óleo e folha de ouro sobre tela', local:'Belvedere, Viena, Áustria', img:'beijo.webp', alt:'Casal abraçado e ajoelhado num campo de flores, envolto num manto dourado com retângulos e círculos, sobre fundo dourado', credito:'Wikimedia Commons, domínio público.',
    texto:['O homem beija o rosto da mulher, que fecha os olhos, ajoelhada à beira de um campo de flores. Os corpos quase somem sob os mantos ornamentais.','Óleo e folha de ouro lembram os mosaicos bizantinos. Os retângulos dele e os círculos dela costumam ser lidos como masculino e feminino reunidos numa só forma. O Estado austríaco comprou a tela em 1908.'],
    observar:['Os retângulos no manto dele e os círculos no dela.','O ouro que cobre o fundo, como num ícone.','Os pés da mulher na beira do campo de flores.']},
  grito: {titulo:'O Grito', autor:'Edvard Munch', data:'1893', tecnica:'Óleo, têmpera e pastel sobre papelão', local:'Museu Nacional, Oslo, Noruega', img:'grito.webp', alt:'Figura de rosto pálido como uma caveira, com as mãos no rosto e a boca aberta, numa ponte, sob um céu ondulado vermelho e laranja', credito:'Wikimedia Commons, domínio público.',
    texto:['Faz parte do Friso da Vida, série de Munch sobre amor, angústia e morte. Pela anotação dele, a figura não grita: ela ouve um grito passando pela natureza.','A ponte forma uma diagonal reta, enquanto céu, fiorde e corpo se curvam em ondas. Virou a imagem mais conhecida da ansiedade moderna.'],
    observar:['As linhas onduladas do céu e do fiorde.','A diagonal reta da ponte.','As duas figuras tranquilas ao fundo.']},
  pensador: {desafio:true, titulo:'O Pensador', autor:'Auguste Rodin', data:'criado c. 1880, ampliado depois', tecnica:'Bronze (existem vários exemplares fundidos)', local:'Um dos vários exemplares fundidos', img:'pensador.webp', alt:'Estátua de bronze de um homem nu sentado numa rocha, com o queixo apoiado na mão', credito:'Foto AndrewHorne, Wikimedia Commons, domínio público.'},
  guimard: {desafio:true, titulo:'Entrada do metrô de Paris, estação Porte Dauphine', autor:'Hector Guimard', data:'c. 1900', tecnica:'Ferro fundido e vidro, com teto de vidro em leque', local:'Paris, França', img:'guimard.webp', alt:'Entrada de metrô com ferro verde em forma de caules e teto de vidro em leque', credito:'Foto Moonik, Wikimedia Commons, CC BY-SA 3.0.'}
},
ordemObras: ['grandejatte','victoire','noite','gauguin','goulue','valsa','beijo','grito'],

leituraIntro: 'O desafio destas leituras é reconhecer cada pós-impressionista só pela pincelada: pontos em Seurat, planos construídos em Cézanne, redemoinhos e empaste em Van Gogh.',
leitura: [
  {obra:'grandejatte', titulo:'A Grande Jatte de Seurat', intro:'Um domingo no parque transformado em ciência da cor.',
   passos:[
    {q:'Passo 1, o que se vê. Como estão as pessoas na cena?', opcoes:['Dançando em roda e conversando animadas','Paradas, de perfil ou de frente, quase sem se olhar','Correndo para fugir de uma tempestade','Trabalhando numa colheita'], certa:1, dica:'Repare na postura e nos olhares.', explica:'As figuras são **rígidas**, como num friso antigo.'},
    {q:'Passo 2, como foi feito. Qual é a marca da pincelada nesta tela?', opcoes:['Grandes pinceladas em redemoinho','Contornos pretos com cores chapadas','Superfície lisa, sem marcas de pincel','Pequenos pontos de cores puras lado a lado'], certa:3, dica:'Chegue bem perto da imagem.', explica:'É o **pontilhismo**: pontos de cor pura que o olho mistura à distância.'},
    {q:'Passo 3, o que significa. Que leitura muitos fazem do clima do quadro?', opcoes:['Uma crônica um pouco irônica: pessoas juntas, mas isoladas','Uma cena religiosa de procissão','Um protesto contra a guerra','Uma ilustração de um conto de fadas'], certa:0, dica:'Pense em quantas pessoas interagem de fato.', explica:'O lazer aparece **ordenado e frio**, com pessoas lado a lado, mas distantes.'},
    {q:'Passo 4, contexto. Onde o quadro foi exposto pela primeira vez, em 1886?', opcoes:['No Salão oficial da Academia','Na Secessão de Viena','Na oitava e última exposição dos impressionistas','Na Exposição Universal de 1900'], certa:2, dica:'Era o último encontro de um grupo famoso.', explica:'A Grande Jatte apareceu na **última exposição impressionista**, e anunciou um caminho novo.'}
   ]},
  {obra:'victoire', titulo:'A montanha de Cézanne', intro:'Uma paisagem construída como uma arquitetura de cor.',
   passos:[
    {q:'Passo 1, o que se vê. O que ocupa o fundo da paisagem?', opcoes:['O mar com barcos','Uma cidade grande com fábricas','Uma floresta escura','Uma montanha de pico rochoso'], certa:3, dica:'É o tema que Cézanne repetiu dezenas de vezes.', explica:'É o **Monte Sainte-Victoire**, perto de Aix-en-Provence.'},
    {q:'Passo 2, como foi feito. Como são as pinceladas?', opcoes:['Pontos minúsculos e regulares','Pequenos planos encaixados, como peças de construção','Linhas longas em espiral','Camadas lisas cobertas de verniz brilhante'], certa:1, dica:'Pense em tijolos de cor.', explica:'Cézanne **constrói** a forma com planos de cor, dando solidez a tudo.'},
    {q:'Passo 3, o que significa. O que Cézanne buscava ao pintar a mesma montanha tantas vezes?', opcoes:['Registrar a passagem de uma tempestade','Contar uma lenda local','A estrutura duradoura da paisagem, mais do que a luz de um instante','Fazer propaganda turística da Provença'], certa:2, dica:'Ele queria fazer do Impressionismo algo sólido.', explica:'Cézanne procurava a **estrutura** permanente por trás das aparências.'},
    {q:'Passo 4, contexto. Que movimento do século XX deve muito a essas paisagens?', opcoes:['O Cubismo','O Rococó','O Romantismo','O Neoclassicismo'], certa:0, dica:'Picasso e Braque estudaram Cézanne.', explica:'Os planos de Cézanne abriram caminho para o **Cubismo**.'}
   ]},
  {obra:'noite', titulo:'A Noite Estrelada de Van Gogh', intro:'Um céu que gira, pintado num asilo no sul da França.',
   passos:[
    {q:'Passo 1, o que se vê. Que elemento escuro sobe à esquerda como uma chama?', opcoes:['Um cipreste','Uma torre de igreja','Uma chaminé de fábrica','Uma montanha'], certa:0, dica:'É uma árvore típica da Provença.', explica:'O **cipreste** liga a terra ao céu e lembra uma chama.'},
    {q:'Passo 2, como foi feito. Como é a tinta nesta tela?', opcoes:['Fina e lisa, sem marcas','Em pontos regulares, como em Seurat','Grossa e em pinceladas curvas e visíveis','Aplicada com folha de ouro'], certa:2, dica:'É possível ver o caminho do pincel.', explica:'O **empaste** e as pinceladas em curva mostram o gesto e a energia do pintor.'},
    {q:'Passo 3, o que significa. O que o contraste entre o céu e a aldeia sugere?', opcoes:['Um mapa exato da região','Uma cena do dia, com sol forte','Uma propaganda da vida na cidade','Uma natureza viva e intensa diante de uma vida humana calma e pequena'], certa:3, dica:'Compare o tamanho e o movimento das duas partes.', explica:'A aldeia quieta parece mínima diante de um **céu cheio de energia**.'},
    {q:'Passo 4, contexto. Onde Van Gogh pintou esta tela, em 1889?', opcoes:['Em Paris, no apartamento de Theo','No asilo de Saint-Rémy-de-Provence','Na Casa Amarela, com Gauguin','Em Auvers-sur-Oise'], certa:1, dica:'Ele tinha pedido para ser internado.', explica:'A vista vem da janela do quarto em **Saint-Rémy**, onde ele se internou em 1889.'}
   ]}
],

glossario: [
  {termo:'Art Nouveau', def:'Estilo de cerca de 1890 a 1910, com curvas inspiradas em plantas, em prédios, móveis, joias e cartazes.'},
  {termo:'Cartaz', def:'Imagem impressa em grande formato para anunciar algo na rua; com Toulouse-Lautrec virou arte.'},
  {termo:'Cloisonismo', def:'Cores chapadas cercadas por contornos escuros, como num vitral, usadas por Gauguin e Bernard.'},
  {termo:'Empaste', def:'Tinta aplicada em camada grossa, que deixa visível a marca do pincel, como em Van Gogh.'},
  {termo:'Expressionismo', def:'Arte que deforma formas e cores para mostrar emoções; Van Gogh e Munch foram precursores.'},
  {termo:'Folha de ouro', def:'Lâmina finíssima de ouro aplicada sobre a obra, como na fase dourada de Klimt.'},
  {termo:'Japonismo', def:'Influência das gravuras japonesas ukiyo-e na arte europeia do fim do século XIX.'},
  {termo:'Litografia', def:'Gravura feita desenhando com material gorduroso sobre pedra; cada cor exige uma pedra diferente.'},
  {termo:'Mistura óptica', def:'Mistura das cores feita pelo olho do espectador quando pontos de cores diferentes estão lado a lado.'},
  {termo:'Non finito', def:'Partes deixadas inacabadas de propósito, presas ao bloco bruto, como em Rodin.'},
  {termo:'Pontilhismo', def:'Pintura com pequenos pontos de cores puras, de Seurat e Signac; também chamada divisionismo.'},
  {termo:'Pós-impressionismo', def:'Nome criado por Roger Fry em 1910 para Seurat, Cézanne, Van Gogh, Gauguin e outros que partiram do Impressionismo.'},
  {termo:'Primitivismo', def:'Interesse de artistas europeus pela arte de outros povos, muitas vezes com olhar idealizado ou colonial.'},
  {termo:'Secessão', def:'Grupo que se separou da associação oficial de artistas, como a de Viena, em 1897.'},
  {termo:'Simbolismo', def:'Movimento do fim do século XIX que sugere sonhos e estados da alma em vez de descrever o mundo.'},
  {termo:'Sintetismo', def:'Ideia de Gauguin e Bernard de pintar de memória, simplificando formas e cores.'}
],

desafioIntro: 'Oito perguntas, três delas com imagens que não apareceram nas aulas. Só vale a primeira resposta. Acerte 6 para ganhar a **Medalha da Noite Estrelada**.',
desafio: [
  {obra:'pensador', q:'Esta figura de bronze, sentada com o queixo na mão, foi criada originalmente para qual obra?', opcoes:['O monumento a Balzac','A Porta do Inferno','A fachada do Louvre','O túmulo de Victor Hugo'], certa:1, explica:'**O Pensador** nasceu por volta de 1880 no alto da **Porta do Inferno**.'},
  {obra:'pensador', q:'Quem a figura representava quando estava no alto da Porta do Inferno?', opcoes:['O próprio Rodin','Um operário anônimo','Napoleão','O poeta Dante'], certa:3, explica:'A figura representava **Dante**, autor do Inferno que inspirou a porta.'},
  {obra:'guimard', q:'Esta entrada de metrô de Paris, com ferro em forma de caules e teto em leque, é um símbolo de qual estilo?', opcoes:['Art Nouveau','Neoclassicismo','Gótico','Barroco'], certa:0, explica:'As entradas de **Hector Guimard**, de cerca de 1900, levam as curvas vegetais da **Art Nouveau** para a rua.'},
  {q:'Qual pintor corresponde a esta descrição: cores chapadas, contornos escuros, Bretanha e depois Taiti?', opcoes:['Seurat','Cézanne','Gauguin','Toulouse-Lautrec'], certa:2, explica:'**Gauguin** passou por Pont-Aven, na Bretanha, e depois viveu no Taiti e nas Ilhas Marquesas.'},
  {q:'Que técnica Toulouse-Lautrec usou no cartaz Moulin Rouge: La Goulue?', opcoes:['Afresco','Mosaico','Litografia colorida','Têmpera sobre madeira'], certa:2, explica:'O cartaz é uma **litografia** em cores, com uma pedra para cada cor.'},
  {q:'Em que cidade foi fundada a Secessão de 1897, presidida por Klimt?', opcoes:['Viena','Paris','Oslo','Bruxelas'], certa:0, explica:'A **Secessão de Viena** reuniu artistas que romperam com a associação oficial da cidade.'},
  {q:'Qual é a ordem cronológica correta?', opcoes:['O Beijo, A Noite Estrelada, Tarde de domingo na Grande Jatte','A Noite Estrelada, O Beijo, O Grito','O Grito, Tarde de domingo na Grande Jatte, O Beijo','Tarde de domingo na Grande Jatte, A Noite Estrelada, O Beijo'], certa:3, explica:'Grande Jatte (1884 a 1886), Noite Estrelada (1889), O Beijo (1907 a 1908). O Grito é de 1893.'},
  {q:'O que se sabe com segurança sobre a doença de Van Gogh?', opcoes:['Que era epilepsia, confirmada em exames','Que ele teve crises graves, mas o diagnóstico exato continua desconhecido','Que era causada só pelo absinto','Que ele nunca esteve doente e tudo é lenda'], certa:1, explica:'As **crises** estão documentadas, mas o diagnóstico continua hipótese.'}
]
};
