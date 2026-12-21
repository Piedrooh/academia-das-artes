/* Módulo 0 de artes visuais: Como ler uma obra de arte */
window.MODULOS = window.MODULOS || {};
window.MODULOS.av00 = {
intro: 'Antes de entrar na história, vale aprender a olhar. Este módulo dá as ferramentas que você vai usar em todos os outros: os elementos de uma imagem, o jeito como ela é organizada, os materiais, os símbolos e as perguntas sobre quem fez, para quem e para quê. São seis aulas curtas, cada uma com uma pergunta para fixar.',

aulas: [
{
  titulo: 'Linha, forma, cor, luz e textura',
  resumo: 'Os cinco elementos que aparecem em qualquer imagem, de uma caverna a um quadro moderno.',
  blocos: [
    {t:'p', x:'Toda imagem é feita de poucos ingredientes. Quando a gente aprende a separar esses ingredientes, a obra deixa de ser um bloco só e começa a "falar". Os principais são cinco: **linha, forma, cor, luz e textura**.'},
    {t:'h', x:'Linha e forma'},
    {t:'p', x:'A **linha** é o caminho que o olho percorre. Ela pode ser um contorno nítido ou só uma direção sugerida, como a curva de um braço ou a borda de uma nuvem. Linhas retas e verticais costumam passar calma e firmeza; linhas curvas e diagonais passam movimento. A **forma** é o que a linha fecha: um rosto, um vaso, uma montanha. Formas podem parecer chapadas ou ter volume.'},
    {t:'h', x:'Cor'},
    {t:'p', x:'A cor tem três qualidades que vale nomear: o **matiz** (azul, vermelho, amarelo), a **saturação** (se é intensa ou acinzentada) e o **valor** (se é clara ou escura). Cores quentes, como vermelho e laranja, parecem avançar; cores frias, como azul e verde, parecem recuar. Cores complementares, como azul e laranja, se reforçam quando ficam lado a lado.'},
    {t:'img', obra:'noite'},
    {t:'p', x:'Em *A Noite Estrelada*, Van Gogh usa o azul e o amarelo como opostos que vibram juntos. O céu não é descrito, é sentido: as pinceladas giram e a cor faz o trabalho da emoção.'},
    {t:'h', x:'Luz e textura'},
    {t:'p', x:'A **luz** cria volume e clima. Quando o pintor contrasta áreas muito claras com áreas muito escuras para dar relevo, chamamos isso de **claro-escuro**. A **textura** é a superfície: pode ser real, como a tinta grossa que se vê em relevo (o **impasto**), ou só imitada, como o brilho do cetim pintado num quadro liso.'},
    {t:'obs', x:'Na próxima vez que olhar um quadro, faça o teste de 30 segundos: de onde vem a luz? Quais são as duas cores que mais chamam atenção? As linhas são calmas ou agitadas?'}
  ],
  pergunta: {q:'Um pintor coloca tinta tão grossa que ela fica em relevo sobre a tela. Como se chama isso?', opcoes:['Sfumato','Impasto','Afresco','Claro-escuro'], certa:1, dica:'Pense na textura real da superfície, não na luz.', explica:'**Impasto** é a tinta aplicada em camada grossa, que dá textura real à superfície. Van Gogh usava muito.'}
},
{
  titulo: 'Composição: equilíbrio, ritmo e ponto focal',
  resumo: 'Como os elementos são arrumados dentro do quadro para guiar o seu olhar.',
  blocos: [
    {t:'p', x:'**Composição** é a arrumação. Dois pintores podem usar as mesmas figuras e chegar a resultados opostos só mudando onde cada coisa fica. A composição decide o que você vê primeiro, por onde o olho caminha e onde ele descansa.'},
    {t:'h', x:'Equilíbrio'},
    {t:'p', x:'Uma composição **simétrica** espelha os dois lados e passa ordem, solenidade, às vezes algo sagrado. Uma composição **assimétrica** equilibra pesos diferentes, como uma figura grande de um lado e várias pequenas do outro, e costuma parecer mais viva.'},
    {t:'h', x:'Ponto focal e linhas de força'},
    {t:'p', x:'O **ponto focal** é o lugar para onde tudo aponta. O artista chega lá com contraste de luz, com cor forte, com o olhar das figuras ou com linhas que convergem. As **linhas de força** são essas direções invisíveis que levam o olho até lá.'},
    {t:'img', obra:'onda'},
    {t:'p', x:'Na *Grande Onda*, Hokusai faz a curva gigante da água emoldurar o Monte Fuji, pequeno e imóvel ao fundo. O monte é minúsculo, mas é o ponto focal: tudo gira em volta dele. Os barcos repetem a curva da onda, criando **ritmo**.'},
    {t:'cur', x:'No Japão, as imagens eram lidas da direita para a esquerda, como os textos. Lida assim, a onda vem de trás, em direção aos barcos e a nós.'},
    {t:'h', x:'Ritmo'},
    {t:'p', x:'**Ritmo** é repetição com variação: colunas, árvores, figuras em fila, dobras de um tecido. É o que dá à imagem um "andamento", como na música.'}
  ],
  pergunta: {q:'Na Grande Onda, por que o Monte Fuji, tão pequeno, vira o centro da imagem?', opcoes:['Porque está pintado com a cor mais forte do quadro','Porque a curva da onda e dos barcos leva o olho até ele','Porque fica exatamente no meio do papel','Porque é a única forma com contorno'], certa:1, dica:'Pense nas linhas de força: para onde a onda "aponta"?', explica:'A curva da onda funciona como uma moldura e uma seta. O ponto focal não precisa ser grande nem central: basta que a composição leve o olho até ele.'}
},
{
  titulo: 'Espaço e perspectiva: como a profundidade é criada',
  resumo: 'Os truques que transformam uma superfície plana numa janela para outro lugar.',
  blocos: [
    {t:'p', x:'Um quadro é plano. Tudo o que parece fundo é invenção do artista. Ao longo da história, cada cultura inventou maneiras diferentes de sugerir espaço, e nem todas quiseram imitar o que o olho vê.'},
    {t:'h', x:'Perspectiva linear'},
    {t:'p', x:'Na Itália do século XV, arquitetos e pintores como Brunelleschi e Alberti sistematizaram a **perspectiva linear**: linhas paralelas, como as bordas de um piso, parecem se encontrar num único ponto no horizonte, o **ponto de fuga**. As figuras diminuem conforme se afastam.'},
    {t:'img', obra:'atenas'},
    {t:'p', x:'Na *Escola de Atenas*, Rafael constrói uma arquitetura enorme e faz todas as linhas do piso e das abóbadas correrem para o centro, exatamente entre as duas figuras principais, Platão e Aristóteles. A matemática da perspectiva serve para dizer quem é importante.'},
    {t:'h', x:'Perspectiva atmosférica'},
    {t:'p', x:'O que está longe parece mais **azulado, mais claro e menos nítido**, por causa do ar entre nós e o horizonte. Leonardo da Vinci estudou muito esse efeito, que chamamos de **perspectiva atmosférica**.'},
    {t:'h', x:'Outros jeitos de mostrar espaço'},
    {t:'lista', itens:['**Sobreposição:** o que está na frente cobre o que está atrás.','**Altura no quadro:** em muitas tradições, o que está mais alto está mais longe.','**Tamanho hierárquico:** a figura mais importante é maior, mesmo que esteja atrás. Isso é comum na arte egípcia e medieval.']},
    {t:'obs', x:'Perspectiva não é sinônimo de "arte melhor". Os egípcios, os bizantinos e os japoneses sabiam o que estavam fazendo quando escolheram outras soluções.'}
  ],
  pergunta: {q:'Na Escola de Atenas, onde fica o ponto de fuga?', opcoes:['No canto inferior esquerdo','No céu, acima da cúpula','Entre Platão e Aristóteles, no centro','Fora do quadro, à direita'], certa:2, dica:'Siga as linhas do piso até onde elas se encontram.', explica:'O ponto de fuga fica entre as duas figuras centrais. A perspectiva leva o olho direto a elas.'}
},
{
  titulo: 'Materiais e técnicas',
  resumo: 'Afresco, têmpera, óleo, gravura, mosaico, mármore e bronze: como cada material muda o resultado.',
  blocos: [
    {t:'p', x:'A técnica não é detalhe. Cada material tem limites e possibilidades que mudam o que o artista consegue fazer. Saber como uma obra foi feita ajuda a entender por que ela é do jeito que é. A base onde a obra é feita (parede, madeira, tela, papel) se chama **suporte**.'},
    {t:'termos', itens:[
      ['Afresco','Pigmento misturado com água aplicado sobre o reboco ainda úmido. Ao secar, a cor fica presa na parede. Exige rapidez: só se pinta o pedaço que dá para terminar no dia. A *Escola de Atenas* é um afresco.'],
      ['Têmpera','Pigmento misturado com gema de ovo. Seca rápido, dá cores claras e precisas e exige pinceladas finas. Foi a técnica principal da pintura europeia até o século XV. *O Nascimento de Vênus* é têmpera.'],
      ['Óleo','Pigmento misturado com óleo de linhaça. Seca devagar, permite camadas transparentes (as **veladuras**), misturas suaves e brilho profundo. Dominou a pintura a partir do século XV.'],
      ['Gravura','A imagem é feita numa matriz (madeira, metal, pedra) e impressa várias vezes. Na **xilogravura** se entalha a madeira. *A Grande Onda* é uma xilogravura colorida.'],
      ['Mosaico','Pequenas peças de pedra, vidro ou cerâmica, as **tesselas**, coladas lado a lado. O vidro com folha de ouro brilha à luz das velas.'],
      ['Mármore','Pedra esculpida por subtração: o escultor tira material até a forma aparecer. Não há como "devolver" o que saiu.'],
      ['Bronze','Metal fundido num molde. O escultor modela em barro ou cera e a peça é moldada e fundida, o que permite gestos mais abertos que o mármore.']
    ]},
    {t:'img', obra:'venus'},
    {t:'p', x:'Botticelli pintou *O Nascimento de Vênus* em têmpera sobre tela, numa época em que a madeira ainda era o suporte mais comum. As cores claras e o contorno fino, quase de desenho, são típicos da têmpera.'},
    {t:'img', obra:'perseu'},
    {t:'p', x:'No *Perseu* de Canova, o mármore polido imita pele, e o braço estendido segurando a cabeça da Medusa mostra a habilidade do escultor em vencer o peso da pedra.'}
  ],
  pergunta: {q:'Qual técnica exige pintar sobre o reboco ainda úmido, um pedaço por dia?', opcoes:['Óleo','Têmpera','Afresco','Mosaico'], certa:2, dica:'O nome vem do italiano para "fresco".', explica:'No **afresco** a cor se fixa enquanto o reboco seca. Por isso o artista divide a parede em jornadas de trabalho.'}
},
{
  titulo: 'Iconografia: símbolos, atributos e histórias escondidas',
  resumo: 'Como reconhecer quem é quem e o que cada objeto quer dizer.',
  blocos: [
    {t:'p', x:'**Iconografia** é o estudo dos temas e símbolos das imagens. Durante séculos, o público sabia "ler" um quadro porque conhecia as histórias e os códigos. Hoje a gente precisa reaprender essa leitura.'},
    {t:'h', x:'Atributos'},
    {t:'p', x:'Um **atributo** é o objeto que identifica uma figura. São Pedro segura as chaves; Santa Catarina, a roda; Vênus aparece com a concha ou com pombas; Perseu, com a cabeça da Medusa. Quem conhece o atributo reconhece o personagem sem precisar de legenda.'},
    {t:'img', obra:'embaixadores'},
    {t:'p', x:'*Os Embaixadores*, de Holbein, é um quebra-cabeça de símbolos. Entre os dois homens há instrumentos de astronomia, um globo, livros, um alaúde. É um retrato de cultura e poder. Mas o quadro guarda uma surpresa: a mancha alongada no chão é uma **caveira**, pintada em **anamorfose**. Ela só aparece direito quando a gente olha o quadro de lado, bem rente.'},
    {t:'h', x:'Natureza-morta e vanitas'},
    {t:'p', x:'A caveira de Holbein pertence a uma tradição chamada **vanitas**: lembrar que a vida é curta e que riqueza e saber passam. Velas apagadas, ampulhetas, flores murchas e relógios cumprem o mesmo papel.'},
    {t:'cur', x:'No canto superior esquerdo de *Os Embaixadores*, quase escondido pela cortina verde, há um pequeno crucifixo. Diante da morte, o quadro aponta uma esperança.'},
    {t:'obs', x:'Diante de uma figura que você não reconhece, procure o objeto que ela segura ou que está a seus pés. Quase sempre ele dá a pista.'}
  ],
  pergunta: {q:'O que é a forma alongada no chão de Os Embaixadores?', opcoes:['Uma sombra da mesa','Uma caveira distorcida, que aparece vista de lado','Um tapete enrolado','Uma assinatura do pintor'], certa:1, dica:'É um símbolo de vanitas, que pede um ponto de vista diferente.', explica:'É uma caveira em **anamorfose**, um lembrete da morte escondido entre os símbolos de riqueza e saber.'}
},
{
  titulo: 'Contexto: quem encomendou, para onde e para quê',
  resumo: 'A obra fora do museu: o lugar, o dono, a função e o público para quem foi feita.',
  blocos: [
    {t:'p', x:'Quase nenhuma obra antiga foi feita para ficar pendurada num museu. Ela tinha um **lugar** (um altar, um palácio, um túmulo), um **dono** que pagou por ela e uma **função** (rezar, impressionar visitantes, celebrar um casamento, lembrar alguém).'},
    {t:'h', x:'As quatro perguntas'},
    {t:'lista', itens:['**Quem encomendou?** Um papa, um mercador, uma corporação, o próprio artista.','**Para onde?** Uma parede de igreja, uma sala privada, a rua.','**Para quê?** Devoção, propaganda, memória, decoração, venda.','**Para quem?** Fiéis que não sabiam ler, um círculo pequeno de eruditos, o mercado.']},
    {t:'img', obra:'perola'},
    {t:'p', x:'*Moça com Brinco de Pérola* não é o retrato de uma pessoa identificada. Na Holanda do século XVII havia um mercado de quadros vendidos a cidadãos comuns, e um dos tipos era o **tronie**, o estudo de um rosto, de uma expressão ou de um traje exótico. Saber disso muda a pergunta: não "quem é ela?", e sim "o que Vermeer quis mostrar?". A resposta está na luz sobre a pele, no turbante azul feito com ultramar, um pigmento caro feito de lápis-lazúli, e no brilho da pérola, feito com só duas pinceladas.'},
    {t:'h', x:'Os quatro passos da leitura'},
    {t:'p', x:'Tudo o que vimos se junta num roteiro que serve para qualquer obra, de qualquer época:'},
    {t:'lista', itens:['**1. O que se vê:** descreva sem interpretar.','**2. Como foi feito:** técnica, materiais, composição.','**3. O que significa:** tema, símbolos, história.','**4. Por que foi feito assim:** quem, para quem, onde e quando.']},
    {t:'obs', x:'É esse roteiro que você vai treinar na leitura guiada deste módulo e usar no desafio final.'}
  ],
  pergunta: {q:'Por que a Moça com Brinco de Pérola é chamada de tronie?', opcoes:['Porque é o retrato oficial de uma princesa','Porque é um estudo de rosto e expressão, não o retrato de alguém identificado','Porque foi pintada num trono','Porque é uma gravura'], certa:1, dica:'Pense no mercado de arte holandês e em quem comprava esses quadros.', explica:'O **tronie** era um tipo de pintura holandesa que mostrava uma cabeça, uma expressão ou um traje, sem ser retrato encomendado de alguém.'}
}
],

obras: {
  embaixadores: {titulo:'Os Embaixadores', autor:'Hans Holbein, o Jovem', data:'1533', tecnica:'Óleo sobre madeira de carvalho, cerca de 207 × 210 cm', local:'National Gallery, Londres', img:'embaixadores.webp', alt:'Dois homens de pé em trajes ricos, com uma estante cheia de instrumentos entre eles e uma forma alongada no chão', credito:'Hans Holbein, o Jovem, via Wikimedia Commons (Google Art Project), domínio público.',
    texto:['Dois franceses na corte inglesa de Henrique VIII: à esquerda, Jean de Dinteville, embaixador; à direita, o amigo Georges de Selve, bispo. Em tamanho natural, eles se apoiam numa estante com dois andares de objetos.','No alto ficam os instrumentos do céu (globo celeste, relógios de sol, quadrante); embaixo, os da terra (globo terrestre, livro de aritmética, alaúde, hinário). O alaúde tem uma corda arrebentada, que muitos leem como sinal de discórdia, numa Europa dividida pela Reforma.','No chão, a caveira em anamorfose lembra que tudo isso passa. No canto, meio escondido pela cortina, um crucifixo.'],
    observar:['A diferença entre a estante de cima (céu) e a de baixo (terra).','O tapete oriental sobre a mesa, sinal de riqueza e de comércio com o Oriente.','A caveira: tente ver o quadro inclinado, olhando pelo lado direito.']},
  atenas: {titulo:'Escola de Atenas', autor:'Rafael', data:'1509 a 1511', tecnica:'Afresco', local:'Stanza della Segnatura, Palácios do Vaticano', img:'atenas.webp', alt:'Grande salão com arcos e abóbadas cheio de filósofos, com duas figuras no centro', credito:'Rafael, via Wikimedia Commons, domínio público.',
    texto:['Pintado para uma sala do papa Júlio II, o afresco reúne filósofos e cientistas da Antiguidade num templo imaginário, inspirado nos projetos de Bramante para a nova Basílica de São Pedro.','No centro, Platão aponta para cima, para o mundo das ideias, e segura o seu livro *Timeu*. Aristóteles, ao lado, estende a mão para baixo, para o mundo real, e segura a *Ética*. Os gestos resumem duas maneiras de pensar.','Rafael deu a alguns filósofos o rosto de artistas do seu tempo: Platão é muitas vezes identificado com Leonardo da Vinci, e Heráclito, sentado em primeiro plano, com Michelangelo. O próprio Rafael aparece na borda direita, olhando para nós.'],
    observar:['As linhas do piso e das abóbadas convergindo para o centro.','Os grupos de figuras distribuídos como numa coreografia.','Rafael na borda direita, de boina escura.']},
  noite: {titulo:'A Noite Estrelada', autor:'Vincent van Gogh', data:'1889', tecnica:'Óleo sobre tela, 73,7 × 92,1 cm', local:'Museu de Arte Moderna (MoMA), Nova York', img:'noite.webp', alt:'Céu noturno com redemoinhos azuis e estrelas amarelas sobre uma aldeia, com um cipreste escuro em primeiro plano', credito:'Vincent van Gogh, via Wikimedia Commons (Google Art Project), domínio público.',
    texto:['Van Gogh pintou o quadro em junho de 1889, quando estava internado no asilo de Saint-Rémy, no sul da França. A paisagem parte da vista da janela do quarto, mas foi recomposta de memória: a aldeia e a igreja são em parte imaginadas.','O cipreste, árvore ligada aos cemitérios, sobe como uma chama e liga a terra ao céu. As pinceladas curtas e grossas seguem a direção do movimento, e o céu parece girar.'],
    observar:['As pinceladas: cada uma tem direção, e juntas desenham o vento.','O contraste entre o azul profundo e o amarelo das estrelas.','A calma da aldeia, embaixo, diante da agitação do céu.']},
  onda: {titulo:'A Grande Onda de Kanagawa', autor:'Katsushika Hokusai', data:'c. 1830 a 1832', tecnica:'Xilogravura em cores, cerca de 26 × 38 cm', local:'Muitas impressões em vários museus. Esta é do Metropolitan Museum of Art, Nova York', img:'onda.webp', alt:'Uma onda gigante com espuma em garras sobre três barcos, com o Monte Fuji pequeno ao fundo', credito:'Katsushika Hokusai, Metropolitan Museum of Art, CC0.',
    texto:['É a gravura mais famosa da série *Trinta e Seis Vistas do Monte Fuji*. Por ser xilogravura, foi impressa milhares de vezes e vendida barato, como um cartão-postal de luxo.','Hokusai usou o **azul da Prússia**, um pigmento sintético importado da Europa, que dava um azul intenso e durável. A onda parece um monstro com garras de espuma, e os remadores se curvam juntos para atravessá-la.'],
    observar:['O Fuji pequeno, emoldurado pela curva da onda.','Os três barcos e os remadores agachados.','As garras de espuma na crista da onda.']},
  perola: {titulo:'Moça com Brinco de Pérola', autor:'Johannes Vermeer', data:'c. 1665', tecnica:'Óleo sobre tela, 44,5 × 39 cm', local:'Mauritshuis, Haia', img:'perola.webp', alt:'Jovem de turbante azul e amarelo olhando por cima do ombro, com um brinco de pérola, sobre fundo escuro', credito:'Johannes Vermeer, Mauritshuis, via Wikimedia Commons, domínio público.',
    texto:['Um **tronie**: estudo de uma cabeça com traje exótico, não o retrato de uma pessoa conhecida. Não sabemos quem posou.','O fundo escuro faz o rosto saltar. A boca entreaberta e o olhar por cima do ombro dão a sensação de um instante, como se ela tivesse acabado de se virar para nós.','O azul do turbante é ultramar, feito de lápis-lazúli moído, um dos pigmentos mais caros da época. A pérola é quase só um reflexo: uma pincelada branca em cima e o brilho do colarinho embaixo.'],
    observar:['A luz vindo da esquerda, iluminando o rosto e a pérola.','O contraste entre o fundo escuro e o turbante claro.','A pérola, feita com pouquíssimas pinceladas.']},
  perseu: {titulo:'Perseu com a Cabeça de Medusa', autor:'Antonio Canova', data:'1804 a 1806', tecnica:'Mármore', local:'Metropolitan Museum of Art, Nova York', img:'perseu.webp', alt:'Estátua de mármore de um jovem nu de capacete alado, erguendo uma cabeça cortada com uma mão e uma espada na outra', credito:'Foto de Ad Meskens, escultura de Antonio Canova, Wikimedia Commons, CC BY-SA 3.0.',
    texto:['Canova foi o grande escultor do Neoclassicismo. A primeira versão do *Perseu* foi para os Museus Vaticanos e ocupou o lugar do *Apolo de Belvedere*, levado a Paris por Napoleão. Esta é uma segunda versão, encomendada por uma condessa polonesa.','Perseu acabou de matar a Medusa, cujo olhar transformava em pedra quem a encarasse. Ele ergue a cabeça como um troféu, sem olhar para ela. A pose, com o peso numa perna e a outra relaxada, retoma o **contrapposto** das estátuas gregas.'],
    observar:['O contrapposto: o peso apoiado na perna direita.','O contraste entre o corpo liso de Perseu e os cabelos de serpentes da Medusa.','A espada curva (a harpe) e o capacete alado, atributos do herói.']},
  venus: {titulo:'O Nascimento de Vênus', autor:'Sandro Botticelli', data:'c. 1484 a 1486', tecnica:'Têmpera sobre tela, 172,5 × 278,9 cm', local:'Galeria Uffizi, Florença', img:'venus.webp', alt:'Deusa nua de pé numa concha sobre o mar, com ventos soprando à esquerda e uma figura com um manto à direita', credito:'Sandro Botticelli, via Wikimedia Commons (Google Art Project), domínio público.',
    texto:['Vênus nasce do mar e chega à praia sobre uma concha. À esquerda, o vento Zéfiro sopra, abraçado a uma figura feminina; à direita, uma das Horas, deusas das estações, oferece um manto florido.','Botticelli trabalhou para o círculo dos Médici, que lia os mitos antigos à luz da filosofia: a beleza de Vênus seria um caminho para a beleza divina. A pose, cobrindo o corpo com as mãos, vem de estátuas antigas de Vênus.','Os contornos firmes, as cores claras e a falta de sombras fortes são marcas da têmpera e do gosto de Botticelli pela linha.'],
    observar:['A linha elegante dos cabelos e do manto, quase de desenho.','O corpo alongado, mais ideal do que real.','As rosas que caem do sopro do vento.']},
  leiteira: {desafio:true, titulo:'A Leiteira', autor:'Johannes Vermeer', data:'c. 1660', tecnica:'Óleo sobre tela', local:'Rijksmuseum, Amsterdã', img:'leiteira.webp', alt:'Criada despejando leite de uma jarra numa tigela, ao lado de uma janela, com pão sobre a mesa', credito:'Johannes Vermeer, via Wikimedia Commons (Google Art Project), domínio público.'},
  cacadores: {desafio:true, titulo:'Caçadores na Neve', autor:'Pieter Bruegel, o Velho', data:'1565', tecnica:'Óleo sobre madeira', local:'Kunsthistorisches Museum, Viena', img:'cacadores.webp', alt:'Caçadores e cães voltando por uma colina nevada, com árvores escuras e um vale com lagos gelados ao fundo', credito:'Pieter Bruegel, o Velho, via Wikimedia Commons (Google Art Project), domínio público.'}
},
ordemObras: ['embaixadores','atenas','noite','onda','perola','perseu','venus'],

leituraIntro: 'Três obras, quatro passos cada: o que se vê, como foi feito, o que significa e por que foi feito assim. Se errar, a dica ajuda; quando acertar, vem a explicação.',
leitura: [
  {obra:'embaixadores', titulo:'Os Embaixadores, de Holbein', intro:'Um retrato duplo cheio de objetos. Vamos ler em quatro passos.',
   passos:[
    {q:'Passo 1, o que se vê. O que fica entre os dois homens?', opcoes:['Uma lareira acesa','Uma estante com instrumentos científicos, livros e um alaúde','Uma janela para uma paisagem','Uma mesa de banquete'], certa:1, dica:'Olhe para o móvel de dois andares no centro.', explica:'A estante é o centro do quadro. Os objetos falam de astronomia, matemática, música e religião.'},
    {q:'Passo 2, como foi feito. Que técnica permitiu os detalhes do tapete e o brilho dos tecidos?', opcoes:['Afresco','Mosaico','Óleo em camadas finas','Xilogravura'], certa:2, dica:'É uma pintura sobre madeira do século XVI, cheia de transparências.', explica:'O **óleo** permite camadas finas e transparentes que dão o brilho do cetim e a precisão do tapete.'},
    {q:'Passo 3, o que significa. O que a caveira em anamorfose lembra a quem olha?', opcoes:['Que os embaixadores eram médicos','Que a vida é curta, e riqueza e saber passam','Que o quadro foi feito para um cemitério','Que Holbein gostava de truques sem sentido'], certa:1, dica:'Lembre da tradição da vanitas.', explica:'É uma **vanitas**: diante de tanta cultura e poder, a morte é o lembrete final.'},
    {q:'Passo 4, por que foi feito assim. Por que os homens aparecem em tamanho natural, rodeados de objetos caros?', opcoes:['Para mostrar sua posição, cultura e amizade','Porque Holbein não sabia pintar figuras pequenas','Para servir de anúncio dos instrumentos','Porque era um quadro de altar'], certa:0, dica:'Pense em quem encomendou e para quem ia ser mostrado.', explica:'O quadro era de Dinteville. Ele celebra a amizade dos dois e a sua cultura, e ao mesmo tempo os coloca diante da morte.'}
   ], fecho:'Repare como os quatro passos se completam: o que se vê leva a como foi feito, que leva ao significado, que se explica pelo contexto.'},
  {obra:'atenas', titulo:'Escola de Atenas, de Rafael', intro:'Um afresco enorme, cheio de figuras. Vamos achar a ordem dentro dele.',
   passos:[
    {q:'Passo 1, o que se vê. Onde acontece a cena?', opcoes:['Num jardim','Num grande edifício de arcos e abóbadas','Numa sala pequena','Na praia'], certa:1, dica:'Olhe o alto do quadro.', explica:'Rafael imagina um templo clássico grandioso, inspirado na arquitetura de Bramante.'},
    {q:'Passo 2, como foi feito. Qual recurso dá a sensação de profundidade?', opcoes:['Tamanho hierárquico','Perspectiva linear com ponto de fuga central','Fundo dourado','Sobreposição apenas'], certa:1, dica:'As linhas do piso se encontram num ponto.', explica:'A **perspectiva linear** organiza tudo e leva o olho ao centro.'},
    {q:'Passo 3, o que significa. O que os gestos de Platão (para cima) e Aristóteles (para baixo) sugerem?', opcoes:['Que estão brigando','Duas maneiras de pensar: as ideias e o mundo real','Que um é rei e o outro é servo','Que estão dançando'], certa:1, dica:'Pense no que cada filósofo defendia.', explica:'Platão aponta para o mundo das ideias; Aristóteles, para a experiência do mundo concreto.'},
    {q:'Passo 4, por que foi feito assim. Para quem e para onde Rafael pintou o afresco?', opcoes:['Para uma praça pública de Atenas','Para uma sala do papa Júlio II, no Vaticano','Para vender no mercado','Para um túmulo'], certa:1, dica:'Lembre o nome da sala: Stanza della Segnatura.', explica:'Era uma sala do papa, provavelmente sua biblioteca. O afresco celebra o saber antigo dentro do coração da Igreja.'}
   ]},
  {obra:'onda', titulo:'A Grande Onda, de Hokusai', intro:'Uma gravura japonesa que mudou a arte do Ocidente.',
   passos:[
    {q:'Passo 1, o que se vê. O que está em perigo?', opcoes:['Uma cidade','Três barcos com remadores','Um navio europeu','Um pescador sozinho na praia'], certa:1, dica:'Conte os barcos sob a onda.', explica:'Três barcos longos com remadores agachados enfrentam a onda.'},
    {q:'Passo 2, como foi feito. Qual é a técnica?', opcoes:['Óleo sobre tela','Afresco','Xilogravura em cores','Têmpera'], certa:2, dica:'Foi impressa muitas vezes a partir de matrizes de madeira.', explica:'**Xilogravura**: um bloco de madeira entalhado para cada cor, impresso no papel.'},
    {q:'Passo 3, o que significa. Qual é o contraste central da imagem?', opcoes:['Riqueza e pobreza','A força passageira da onda e a calma permanente do Fuji','Dia e noite','Cidade e campo'], certa:1, dica:'Compare o tamanho e a imobilidade dos dois elementos.', explica:'A onda está no auge e vai se desfazer; o Fuji, pequeno, continua lá. É uma imagem sobre o que passa e o que fica.'},
    {q:'Passo 4, por que foi feito assim. Para quem a gravura foi feita?', opcoes:['Para o imperador apenas','Para um público amplo, que comprava gravuras baratas','Para um templo budista','Para uma exposição em Paris'], certa:1, dica:'Pense em por que se faz uma imagem que pode ser impressa milhares de vezes.', explica:'As gravuras **ukiyo-e** eram arte popular, vendidas em grande número. A série do Fuji aproveitava a moda das viagens.'}
   ]}
],

glossario: [
  {termo:'Afresco', def:'Pintura feita com pigmento e água sobre reboco úmido; a cor se fixa quando a parede seca.'},
  {termo:'Anamorfose', def:'Imagem distorcida que só se vê corretamente de um ângulo específico.'},
  {termo:'Atributo', def:'Objeto que identifica uma figura: as chaves de São Pedro, a concha de Vênus.'},
  {termo:'Claro-escuro', def:'Contraste entre luz e sombra usado para dar volume e drama às figuras.'},
  {termo:'Composição', def:'A arrumação dos elementos dentro da obra.'},
  {termo:'Contrapposto', def:'Pose em que o peso do corpo se apoia numa perna e a outra relaxa, criando um leve movimento de quadris e ombros.'},
  {termo:'Iconografia', def:'Estudo dos temas, personagens e símbolos de uma imagem.'},
  {termo:'Impasto', def:'Tinta aplicada em camada grossa, que deixa relevo na superfície.'},
  {termo:'Mosaico', def:'Imagem feita com pequenas peças coladas lado a lado, as tesselas.'},
  {termo:'Óleo', def:'Técnica de pintura com pigmento misturado a óleo de linhaça; seca devagar e permite camadas transparentes.'},
  {termo:'Perspectiva atmosférica', def:'Sugestão de distância deixando o fundo mais azulado, claro e sem nitidez.'},
  {termo:'Perspectiva linear', def:'Sistema em que linhas paralelas convergem num ponto de fuga, criando ilusão de profundidade.'},
  {termo:'Ponto de fuga', def:'Ponto do horizonte onde as linhas paralelas parecem se encontrar.'},
  {termo:'Ponto focal', def:'O lugar da obra para onde o olhar é levado primeiro.'},
  {termo:'Suporte', def:'A base material da obra: parede, madeira, tela, papel, pedra.'},
  {termo:'Técnica mista', def:'Obra que combina mais de um material ou técnica.'},
  {termo:'Têmpera', def:'Pintura com pigmento misturado a gema de ovo; seca rápido e dá cores claras.'},
  {termo:'Tronie', def:'Pintura holandesa de uma cabeça, expressão ou traje, sem ser retrato de alguém identificado.'},
  {termo:'Vanitas', def:'Tema que lembra que a vida é curta, com símbolos como caveiras, velas e ampulhetas.'},
  {termo:'Xilogravura', def:'Gravura feita a partir de uma matriz de madeira entalhada.'}
],

desafioIntro: 'Oito perguntas, algumas com obras que não apareceram nas aulas. Só vale a primeira resposta. Acerte 6 para ganhar a medalha **Olhar treinado**.',
desafio: [
  {obra:'leiteira', q:'Em A Leiteira, de Vermeer, de onde vem a luz que ilumina a cena?', opcoes:['De uma vela sobre a mesa','De uma janela à esquerda','De uma lareira à direita','De cima, de um lustre'], certa:1, explica:'A luz entra pela janela da esquerda, como em quase todos os interiores de Vermeer, e modela o rosto, os braços e o pão.'},
  {obra:'leiteira', q:'O pão da Leiteira brilha com pontinhos de tinta clara em relevo. Que elemento visual esse detalhe trabalha mais?', opcoes:['Perspectiva','Textura','Ponto de fuga','Simetria'], certa:1, explica:'Os pontos de luz em relevo dão a **textura** da casca do pão.'},
  {obra:'cacadores', q:'Em Caçadores na Neve, como Bruegel leva o olho do primeiro plano até o vale lá embaixo?', opcoes:['Com uma diagonal formada pelas árvores e pelos caçadores descendo a colina','Com um fundo dourado','Com uma figura gigante no centro','Com simetria perfeita'], certa:0, explica:'A fila de árvores e os caçadores formam uma **diagonal** que desce até o vale. É uma linha de força.'},
  {obra:'cacadores', q:'As montanhas do fundo de Caçadores na Neve são mais claras e azuladas. Que recurso é esse?', opcoes:['Tamanho hierárquico','Anamorfose','Perspectiva atmosférica','Impasto'], certa:2, explica:'Ao clarear e azular o fundo, Bruegel imita o efeito do ar: é a **perspectiva atmosférica**.'},
  {q:'Um artista aplica pigmento com água sobre o reboco ainda úmido de uma parede de igreja. Que técnica ele usa?', opcoes:['Têmpera','Afresco','Óleo','Mosaico'], certa:1, explica:'**Afresco**: a cor se fixa na parede enquanto o reboco seca.'},
  {q:'Num quadro, um homem idoso segura duas chaves. Quem ele provavelmente é?', opcoes:['São Jorge','São Pedro','Hércules','Netuno'], certa:1, explica:'As chaves são o **atributo** de São Pedro, as chaves do Reino dos Céus.'},
  {q:'Numa pintura egípcia, o faraó aparece muito maior que os servos à sua volta, embora estejam lado a lado. Qual é a explicação?', opcoes:['Erro de perspectiva','Tamanho hierárquico: o mais importante é maior','Perspectiva atmosférica','O faraó estava mais perto'], certa:1, explica:'É o **tamanho hierárquico**: a importância define o tamanho, não a distância.'},
  {q:'Uma imagem foi impressa centenas de vezes a partir de um bloco de madeira entalhado. O que ela é?', opcoes:['Um afresco','Uma xilogravura','Um mosaico','Uma têmpera'], certa:1, explica:'**Xilogravura**: a matriz de madeira permite imprimir muitas cópias.'}
]
};
