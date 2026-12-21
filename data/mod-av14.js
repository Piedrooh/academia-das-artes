/* Módulo 14 de artes visuais: Gótico */
window.MODULOS = window.MODULOS || {};
window.MODULOS.av14 = {
intro: 'Por volta de 1140, perto de Paris, um abade quis que sua igreja fosse inundada de luz colorida. Daí nasceu o gótico: catedrais altíssimas, paredes que viram vitral, esculturas que ganham corpo e sorriso. Neste módulo você vai da França do século XII até a Itália de Giotto e as cortes elegantes de por volta de 1400.',

aulas: [
{
  titulo: 'Saint-Denis e a nova luz',
  resumo: 'Como o abade Suger transformou uma igreja antiga no ponto de partida do gótico.',
  blocos: [
    {t:'p', x:'A basílica de **Saint-Denis**, ao norte de Paris, guardava as relíquias de São Dionísio, o padroeiro da França, e era o lugar onde os reis franceses eram sepultados. No século XII, era dirigida pelo abade **Suger**, conselheiro de reis e apaixonado por ouro e cor.'},
    {t:'h', x:'Um coro feito de luz'},
    {t:'img', obra:'saintdenis'},
    {t:'p', x:'Suger mandou reconstruir a fachada oeste e, depois, o **coro**, a parte da igreja onde fica o altar principal. O novo coro foi consagrado em **1144**, numa cerimônia com o rei Luís VII. Em volta do altar corre um corredor curvo, o **deambulatório**, com pequenas capelas que se abrem para fora, as **capelas radiais**. Cada capela tem janelas grandes.'},
    {t:'p', x:'O segredo estava na combinação de duas soluções que já existiam separadas: o **arco ogival** (pontudo) e a **abóbada de nervuras**. Juntas, elas permitiam colunas mais finas e janelas maiores. Suger escreveu que a igreja brilhava com uma "luz maravilhosa e contínua" vinda das janelas.'},
    {t:'p', x:'Para Suger, inspirado em textos de teologia que ligavam Deus à luz, a beleza das cores elevava a alma do material ao espiritual.'},
    {t:'obs', x:'O que se vê hoje em Saint-Denis mistura épocas. O deambulatório com as capelas é o de Suger, mas a parte alta do coro foi reconstruída no século XIII, e muitos vitrais foram restaurados ou refeitos depois.'},
    {t:'cur', x:'A palavra "gótico" nasceu como insulto. Escritores do Renascimento achavam essa arquitetura bárbara e a associaram aos godos, povo germânico. Na Idade Média, dizia-se **obra francesa**.'}
  ],
  pergunta: {q:'Que parte da basílica de Saint-Denis, consagrada em 1144, é considerada um marco do início do gótico?', opcoes:['A cripta','A torre norte','O coro com deambulatório e capelas radiais','O claustro dos monges'], certa:2, dica:'É a região em volta do altar principal.', explica:'O **coro** de Suger, com o deambulatório e as capelas radiais cheias de janelas, mostrou o que o arco ogival e a abóbada de nervuras podiam fazer.'}
},
{
  titulo: 'Como se constrói uma catedral gótica',
  resumo: 'Arcos pontudos, nervuras e arcobotantes: a engenharia que levou as igrejas para o alto.',
  blocos: [
    {t:'p', x:'Uma catedral é a igreja do bispo, a principal de uma cidade. Entre 1150 e 1300, dezenas de cidades francesas ergueram catedrais novas, e as obras levavam décadas.'},
    {t:'h', x:'As peças do sistema'},
    {t:'lista', itens:[
      '**Arco ogival:** o arco pontudo empurra o peso mais para baixo do que para os lados, e pode ter alturas diferentes com a mesma largura.',
      '**Abóbada de nervuras:** costelas de pedra cruzadas concentram o peso do teto em poucos pontos, em vez de espalhá-lo pela parede inteira.',
      '**Arcobotante:** um meio-arco externo que recebe o empurrão lateral da abóbada e o leva até um pilar do lado de fora.',
      '**Pináculo:** pequena torre pontuda no alto do pilar, cujo peso ajuda a segurar o empurrão.'
    ]},
    {t:'p', x:'Com o peso descendo por pilares e arcobotantes, a parede deixa de ser a estrutura. Ela pode ser substituída por janelas. É por isso que o gótico é muitas vezes descrito como um **esqueleto de pedra**.'},
    {t:'h', x:'Notre-Dame de Paris'},
    {t:'img', obra:'notredame'},
    {t:'p', x:'**Notre-Dame de Paris** começou a ser construída em **1163**, na ilha da Cité, no meio do Sena. Vista de lado, mostra o sistema: a nave, o **transepto** (o braço que cruza a nave e forma a planta em cruz), a rosácea e os arcobotantes.'},
    {t:'p', x:'Por dentro, a parede da nave tem andares: arcadas embaixo e, no alto, o **clerestório**, a fileira de janelas que ilumina a nave. Em Amiens, a nave passou dos 40 metros. Em Beauvais, a ambição foi longe demais: parte das abóbadas do coro desabou em 1284.'},
    {t:'cur', x:'A flecha central de Notre-Dame foi desenhada no século XIX pelo arquiteto Viollet-le-Duc. Ela caiu no incêndio de abril de 2019 e foi reconstruída. A catedral reabriu em dezembro de 2024.'}
  ],
  pergunta: {q:'Qual é a função principal do arcobotante?', opcoes:['Levar o empurrão lateral da abóbada até um pilar externo','Escoar a água da chuva do telhado','Sustentar os sinos da torre','Decorar a fachada com esculturas'], certa:0, dica:'Ele fica do lado de fora, como um braço apoiado na parede.', explica:'O **arcobotante** recebe a força que a abóbada faz para os lados e a transfere para um pilar externo. Assim a parede pode ser fina e cheia de janelas.'}
},
{
  titulo: 'Vitrais e rosáceas',
  resumo: 'Vidro colorido, chumbo e luz: a Bíblia contada nas janelas.',
  blocos: [
    {t:'p', x:'O **vitral** é uma imagem feita de pedaços de vidro colorido unidos por tiras de chumbo. A cor vem de óxidos de metal misturados ao vidro derretido: o cobalto, por exemplo, dá o azul. Os detalhes, como rostos e dobras de roupa, são pintados com uma tinta escura, a **grisalha**, e fixados no forno.'},
    {t:'p', x:'Os pedaços cortados são encaixados em perfis de chumbo, como um quebra-cabeça, e uma armação de ferro segura o painel. As linhas do chumbo fazem parte do desenho.'},
    {t:'h', x:'As rosáceas de Chartres'},
    {t:'img', obra:'chartresvit'},
    {t:'p', x:'A catedral de **Chartres**, reconstruída depois de um incêndio em 1194, conserva uma das maiores coleções de vitrais medievais do mundo. A **rosácea** é a grande janela redonda, dividida como uma flor. Na rosácea sul, Cristo aparece no centro, cercado por anjos e pelos anciãos do Apocalipse. Embaixo, cinco janelas altas e estreitas, as **lancetas**, mostram a Virgem com o Menino e, dos lados, os quatro evangelistas sentados nos ombros de quatro profetas do Antigo Testamento.'},
    {t:'h', x:'A Sainte-Chapelle'},
    {t:'img', obra:'saintechapelle'},
    {t:'p', x:'Em Paris, o rei Luís IX, depois chamado São Luís, construiu a **Sainte-Chapelle** entre 1242 e 1248 para guardar a coroa de espinhos que ele havia comprado. Na capela alta, as paredes são quase só vidro: quinze janelões com mais de mil cenas bíblicas.'},
    {t:'obs', x:'Repare como o azul e o vermelho dominam os vitrais do século XIII. Vistos de longe, os dois se misturam e criam uma luz arroxeada dentro da igreja.'}
  ],
  pergunta: {q:'Nos vitrais medievais, como eram feitos os rostos e as dobras das roupas?', opcoes:['Com tinta a óleo aplicada depois da instalação','Com folha de ouro colada no vidro','Gravados com ácido no vidro','Pintados com grisalha e fixados no forno'], certa:3, dica:'É uma tinta escura que vira parte do vidro com o calor.', explica:'A **grisalha** é uma tinta escura de pó de vidro e óxidos. Ela é pintada sobre os pedaços e queimada no forno para não sair mais.'}
},
{
  titulo: 'A escultura gótica',
  resumo: 'Das estátuas presas às colunas ao anjo que sorri em Reims.',
  blocos: [
    {t:'p', x:'As fachadas góticas eram livros abertos para quem não sabia ler. Nos **portais**, as entradas da igreja, havia cenas do Juízo Final, da vida da Virgem e dos santos, além de reis e profetas do Antigo Testamento.'},
    {t:'h', x:'Estátuas-coluna'},
    {t:'p', x:'No **Portal Real** de Chartres, de cerca de 1145 a 1155, que sobreviveu ao incêndio de 1194, as figuras são **estátuas-coluna**: corpos longos e retos, colados às colunas, com roupas de pregas finas e paralelas. Elas ainda obedecem à arquitetura, mas os rostos já são calmos e individuais.'},
    {t:'h', x:'O sorriso de Reims'},
    {t:'img', obra:'reims'},
    {t:'p', x:'Cerca de um século depois, na catedral de **Reims**, onde os reis da França eram coroados, as estátuas se soltam da coluna. Elas viram a cabeça, dobram o joelho, parecem conversar umas com as outras. O **Anjo sorridente**, de cerca de 1236 a 1245, inclina a cabeça e sorri com leveza.'},
    {t:'p', x:'Esse sorriso é sinal de mudança: a arte gótica olha com mais atenção para o ser humano e a natureza, com folhas esculpidas com precisão e corpos com peso sob as roupas.'},
    {t:'cur', x:'No alto das catedrais ficam as **gárgulas**, monstros de pedra que são, na verdade, calhas: a água da chuva sai pela boca deles, longe das paredes.'}
  ],
  pergunta: {q:'O que diferencia as estátuas de Reims das estátuas-coluna do Portal Real de Chartres?', opcoes:['As de Reims são pintadas de dourado','As de Reims se soltam da coluna, se movem e mostram expressão','As de Reims são feitas de bronze','As de Reims não têm rosto'], certa:1, dica:'Pense no anjo que inclina a cabeça e sorri.', explica:'Em Reims as figuras ganham **movimento e expressão**: viram o corpo, dobram o joelho e sorriem, enquanto as de Chartres seguem a linha reta da coluna.'}
},
{
  titulo: 'Duccio, Giotto e a pintura italiana',
  resumo: 'Em Siena e em Pádua, a pintura ganha emoção, espaço e volume.',
  blocos: [
    {t:'p', x:'Na Itália, o gótico chegou mais na pintura do que na arquitetura. Por volta de 1300, os pintores ainda seguiam a **maneira grega**, o estilo bizantino: figuras chapadas, fundos de ouro, rostos parecidos. Dois artistas mudaram esse quadro.'},
    {t:'h', x:'Duccio e a Maestà de Siena'},
    {t:'img', obra:'duccio'},
    {t:'p', x:'**Duccio di Buoninsegna** pintou para a catedral de Siena a **Maestà** (Majestade), entre 1308 e 1311: a Virgem com o Menino num trono, cercada de anjos e santos. Pronta, foi levada à catedral numa procissão festiva.'},
    {t:'p', x:'A técnica é a **têmpera**: pigmento misturado com gema de ovo, sobre madeira preparada com gesso, e folha de ouro no fundo. Duccio mantém o ouro bizantino, mas dá suavidade às roupas e aos rostos. Depois dele, seu seguidor **Simone Martini** levou a pintura de Siena a uma elegância de linhas que influenciou toda a Europa.'},
    {t:'h', x:'Giotto e a Capela Scrovegni'},
    {t:'img', obra:'giotto'},
    {t:'p', x:'Em Pádua, **Giotto di Bondone** pintou em **afresco**, por volta de 1304 a 1306, as paredes da capela encomendada por Enrico Scrovegni. Na **Lamentação**, as figuras têm peso de escultura. Duas delas estão de costas para nós, algo raro na época, e nos colocam dentro da cena. A encosta de pedra desce em diagonal e leva o olhar até o rosto de Cristo, sustentado pela mãe.'},
    {t:'p', x:'São João abre os braços para trás, Madalena segura os pés de Cristo, os anjos se contorcem no céu azul. Dante, contemporâneo de Giotto, escreveu que Cimabue achava que dominava a pintura, mas agora era de Giotto a fama.'},
    {t:'obs', x:'Compare as duas imagens: em Duccio, o fundo é ouro e o espaço é sagrado e plano. Em Giotto, há céu azul, chão e corpos que ocupam lugar. É o primeiro passo rumo ao Renascimento.'},
    {t:'video', titulo:'A Capela Scrovegni', x:'Um passeio pelos afrescos de Giotto em Pádua.', busca:'Giotto Scrovegni Chapel frescoes Lamentation'}
  ],
  pergunta: {q:'Na Lamentação de Giotto, que recurso coloca o espectador dentro da cena?', opcoes:['O fundo de folha de ouro','As inscrições em latim','As figuras de costas em primeiro plano','A moldura em forma de trevo'], certa:2, dica:'Olhe para as pessoas mais próximas de nós.', explica:'As **figuras de costas** funcionam como se fôssemos parte do grupo, olhando a mesma cena por trás delas.'}
},
{
  titulo: 'O gótico internacional e os livros de horas',
  resumo: 'Por volta de 1400, as cortes da Europa partilham um estilo elegante e minucioso.',
  blocos: [
    {t:'p', x:'Entre cerca de 1380 e 1420, artistas circulavam entre as cortes de Paris, da Borgonha, de Praga e de Milão. O resultado foi o **gótico internacional**: figuras esguias e graciosas, roupas que caem em curvas longas, cores vivas, muito ouro e uma atenção carinhosa a flores, animais e paisagens.'},
    {t:'h', x:'Os livros de horas'},
    {t:'p', x:'O **livro de horas** era um livro de orações para leigos, organizado pelas horas do dia. Os mais ricos eram decorados com **iluminuras**, pinturas sobre pergaminho com pigmentos caros, como o azul **ultramarino**, feito de lápis-lazúli moído, e o ouro. Muitos começavam com um calendário.'},
    {t:'img', obra:'berry'},
    {t:'p', x:'As **Mui Ricas Horas do Duque de Berry** foram pintadas pelos **irmãos Limbourg**, Paul, Herman e Johan, para Jean, duque de Berry, irmão do rei da França, por volta de 1412 a 1416. Na página de **Abril**, um semicírculo no alto mostra os signos do zodíaco e o carro do Sol. Embaixo, jovens nobres em roupas coloridas trocam anéis num prado florido, diante de um castelo.'},
    {t:'p', x:'Em 1416, os três irmãos e o duque morreram, provavelmente de peste. O livro ficou inacabado e foi completado por outros pintores décadas depois. Hoje está em Chantilly e quase nunca é exposto.'}
  ],
  pergunta: {q:'Qual destas características é típica do gótico internacional?', opcoes:['Figuras pesadas e geométricas, sem detalhes','Pintura abstrata, sem figuras','Cenas de batalhas modernas','Figuras esguias, cores vivas, ouro e muitos detalhes da natureza'], certa:3, dica:'Pense na página de Abril, com flores e roupas coloridas.', explica:'O **gótico internacional** é elegante e minucioso: corpos alongados, roupas fluidas, cores brilhantes e plantas e animais pintados com cuidado.'}
}
],

obras: {
  saintdenis: {titulo:'Coro da basílica de Saint-Denis', autor:'Encomenda do abade Suger; construtores desconhecidos', data:'deambulatório consagrado em 1144; parte alta do coro reconstruída no século XIII', tecnica:'Arquitetura em pedra com arcos ogivais, abóbadas de nervuras e vitrais', local:'Basílica de Saint-Denis, Saint-Denis, perto de Paris, França', img:'saintdenis.webp', alt:'Interior do coro de uma igreja gótica, com colunas finas e janelas altas de vitral colorido', credito:'Foto Pierre Poschadel, Wikimedia Commons, CC BY-SA 3.0.',
    texto:['O coro em volta do altar é cercado por um deambulatório com capelas radiais. Cada capela tem janelas grandes, e as colunas finas deixam a luz entrar por todos os lados. Foi este conjunto, consagrado em 1144, que fez de Saint-Denis o ponto de partida do gótico.','A parte alta do coro foi refeita no século XIII, e os vitrais passaram por muitas restaurações. O que vemos é uma soma de épocas.'],
    observar:['As colunas finas e as janelas que ocupam quase toda a parede.','Os arcos pontudos no alto das janelas e das arcadas.','A luz colorida que entra pelo vitral e muda o clima do espaço.']},
  notredame: {titulo:'Catedral de Notre-Dame de Paris', autor:'Iniciativa do bispo Maurice de Sully; vários mestres construtores', data:'iniciada em 1163; flecha do século XIX', tecnica:'Arquitetura em pedra calcária, com arcobotantes, rosáceas e vitrais', local:'Île de la Cité, Paris, França', img:'notredame.webp', alt:'Lateral de uma grande catedral de pedra à beira do rio, com torres, uma rosácea, arcobotantes e uma flecha central fina', credito:'Foto Ali Sabbagh, Wikimedia Commons, CC0.',
    texto:['Vista do lado sul, a catedral mostra seu esqueleto: os arcobotantes saltam dos pilares externos até as paredes altas da nave, e a rosácea do transepto sul se abre como uma flor de pedra. As duas torres da fachada ficam à esquerda.','A foto é de 2017. A flecha central, do século XIX, caiu no incêndio de 2019 junto com parte do telhado, e foi reconstruída.'],
    observar:['Os arcobotantes, que parecem braços segurando a parede.','A rosácea do transepto sul.','A diferença de altura entre a nave e as capelas laterais.']},
  chartresvit: {titulo:'Rosácea sul e lancetas da catedral de Chartres', autor:'Vitralistas medievais desconhecidos', data:'c. 1221 a 1230', tecnica:'Vitral: vidro colorido, grisalha e chumbo', local:'Catedral de Notre-Dame de Chartres, Chartres, França', img:'chartresvit.webp', alt:'Grande janela redonda de vitral em azul e vermelho, com Cristo no centro, sobre cinco janelas altas e estreitas com figuras', credito:'Foto Loïc LLH, Wikimedia Commons, CC BY-SA 3.0.',
    texto:['No centro da rosácea, Cristo aparece em glória. Os círculos em volta trazem anjos e os anciãos do Apocalipse, organizados como raios. Embaixo, nas cinco lancetas, a Virgem com o Menino ocupa o centro.','Nas lancetas laterais, os quatro evangelistas estão sentados nos ombros de quatro grandes profetas. A imagem diz que o Novo Testamento se apoia no Antigo e enxerga mais longe a partir dele.'],
    observar:['A simetria radial da rosácea, como uma flor ou uma roda.','O predomínio do azul e do vermelho.','Os evangelistas sobre os ombros dos profetas nas lancetas.']},
  saintechapelle: {titulo:'Capela alta da Sainte-Chapelle', autor:'Encomenda do rei Luís IX; arquiteto desconhecido', data:'1242 a 1248', tecnica:'Arquitetura gótica com vitrais e abóbada pintada', local:'Île de la Cité, Paris, França', img:'saintechapelle.webp', alt:'Interior de uma capela cujas paredes são quase inteiramente de vitral colorido, sob uma abóbada azul com estrelas douradas', credito:'Foto Didier B, Wikimedia Commons, CC BY-SA 2.5.',
    texto:['A capela foi feita como um relicário gigante para a coroa de espinhos que Luís IX comprou. A capela alta era reservada ao rei e à corte.','Entre os pilares finos quase não sobra parede. A pintura das colunas e da abóbada foi restaurada no século XIX.'],
    observar:['As paredes que viram janelas de alto a baixo.','A abóbada azul salpicada de estrelas douradas.','Os pilares finíssimos, que parecem não carregar peso algum.']},
  reims: {titulo:'Anjo sorridente', autor:'Escultor desconhecido da oficina de Reims', data:'c. 1236 a 1245', tecnica:'Escultura em pedra calcária', local:'Portal norte da fachada oeste, catedral de Reims, França', img:'reims.webp', alt:'Estátua de pedra de um anjo com asas, a cabeça inclinada e um sorriso suave', credito:'Foto Fab5669, Wikimedia Commons, CC BY-SA 3.0.',
    texto:['O anjo inclina a cabeça e sorri, como se falasse com o santo ao lado. Poucas décadas antes, uma figura assim seria reta e rígida.','A estátua foi atingida no bombardeio de 1914 e a cabeça se partiu. Restaurada, voltou ao lugar em 1926 e virou símbolo da cidade, chamada às vezes de "o sorriso de Reims".'],
    observar:['O sorriso e os olhos semicerrados.','A cabeça inclinada, voltada para o lado.','As pregas da roupa, que sugerem um corpo por baixo.']},
  duccio: {titulo:'Maestà', autor:'Duccio di Buoninsegna', data:'1308 a 1311', tecnica:'Têmpera e ouro sobre madeira', local:'Museo dell\'Opera del Duomo, Siena, Itália', img:'duccio.webp', alt:'Grande painel dourado com a Virgem e o Menino num trono, cercados por fileiras de anjos e santos', credito:'Foto José Luiz, Wikimedia Commons, CC BY-SA 4.0.',
    texto:['A Virgem, maior que todos, ocupa o centro num trono de mármore. Em volta, fileiras de anjos e santos se aproximam em silêncio. Ajoelhados na frente estão os santos padroeiros de Siena.','Era pintada dos dois lados, com a Paixão de Cristo no verso. Séculos depois foi desmontada, e alguns painéis pequenos estão hoje em museus de outros países.'],
    observar:['O fundo de ouro, que tira a cena do mundo comum.','A diferença de tamanho entre a Virgem e os santos.','A suavidade das roupas e dos rostos.']},
  giotto: {titulo:'Lamentação (Lamento sobre o Cristo morto)', autor:'Giotto di Bondone', data:'c. 1304 a 1306', tecnica:'Afresco', local:'Capela Scrovegni, Pádua, Itália', img:'giotto.webp', alt:'Pintura de pessoas em luto em volta do corpo de Cristo deitado no chão, com anjos chorando num céu azul', credito:'Wikimedia Commons, domínio público.',
    texto:['O corpo de Cristo está no chão, à esquerda. A Virgem segura sua cabeça e encosta o rosto no dele. Uma encosta de pedra desce em diagonal e leva o olhar até esse encontro, o centro emocional da cena.','No alto, uma árvore seca no morro e, no céu, anjos que se contorcem de dor. Cada figura expressa o luto de um jeito: braços abertos, mãos juntas, silêncio.'],
    observar:['A diagonal da encosta de pedra.','As figuras de costas no primeiro plano.','Os anjos, cada um com um gesto de dor diferente.']},
  berry: {titulo:'Abril, das Mui Ricas Horas do Duque de Berry', autor:'Irmãos Limbourg (Paul, Herman e Johan)', data:'c. 1412 a 1416', tecnica:'Iluminura sobre pergaminho', local:'Musée Condé, Chantilly, França', img:'berry.webp', alt:'Página de manuscrito com um semicírculo azul de signos do zodíaco no alto e, embaixo, nobres em roupas coloridas num prado diante de um castelo', credito:'Wikimedia Commons, domínio público.',
    texto:['No semicírculo do alto, o carro do Sol atravessa o céu entre os signos do zodíaco do mês. Embaixo, um casal troca anéis, cercado por jovens em roupas longas e coloridas, num prado de flores. Ao fundo, um castelo branco.','A cena celebra a primavera e a juventude. Cada detalhe, de folhas a telhados, foi pintado com pincéis finíssimos e pigmentos caros.'],
    observar:['O semicírculo com o zodíaco e o carro do Sol.','As roupas da moda da corte, longas e coloridas.','O castelo e a paisagem ao fundo, pintados com minúcia.']},
  chartres: {desafio:true, titulo:'Fachada oeste da catedral de Chartres', autor:'Construtores medievais; torre norte com flecha do início do século XVI', data:'século XII ao início do século XVI', tecnica:'Arquitetura em pedra', local:'Chartres, França', img:'chartres.webp', alt:'Fachada de catedral com duas torres diferentes, uma lisa e outra com flecha rendada, e uma rosácea no centro', credito:'Foto Tony Hisgett, Wikimedia Commons, CC BY 2.0.'},
  martini: {desafio:true, titulo:'Anunciação', autor:'Simone Martini, com Lippo Memmi', data:'1333', tecnica:'Têmpera e ouro sobre madeira', local:'Galleria degli Uffizi, Florença, Itália', img:'martini.webp', alt:'Retábulo dourado com o anjo ajoelhado à esquerda, a Virgem recuando à direita e dois santos nos painéis laterais', credito:'Wikimedia Commons, domínio público.'}
},
ordemObras: ['saintdenis','notredame','chartresvit','saintechapelle','reims','duccio','giotto','berry'],

leituraIntro: 'No gótico, a leitura passa pela estrutura e pela luz. Numa fachada, procure arcos, janelas e peso; numa pintura, veja se a figura é plana ou se ocupa espaço.',
leitura: [
  {obra:'notredame', titulo:'Notre-Dame de Paris', intro:'Como reconhecer uma catedral gótica e diferenciá-la de uma igreja românica.',
   passos:[
    {q:'Passo 1, o que se vê. Que elementos externos se destacam na lateral da catedral?', opcoes:['Arcobotantes e uma grande rosácea','Paredes lisas e janelas pequenas','Uma cúpula redonda no centro','Colunas gregas e um frontão triangular'], certa:0, dica:'Procure os braços de pedra e a janela redonda.', explica:'Os **arcobotantes** e a **rosácea** são marcas inconfundíveis do gótico.'},
    {q:'Passo 2, como foi feito. Por que as paredes podem ter tantas janelas?', opcoes:['Porque eram feitas de madeira leve','Porque o telhado era plano','Porque o peso desce por pilares e arcobotantes, e a parede deixa de sustentar','Porque não havia abóbada'], certa:2, dica:'Pense no esqueleto de pedra.', explica:'O peso da abóbada vai para **pilares e arcobotantes**. A parede vira um fechamento e pode ser aberta em janelas.'},
    {q:'Passo 3, o que significa. Comparada a uma igreja românica, o que muda na sensação do espaço?', opcoes:['Fica mais escuro e pesado','Fica mais alto, mais leve e mais iluminado','Fica mais baixo e horizontal','Não muda nada'], certa:1, dica:'O românico tem paredes grossas e janelas pequenas.', explica:'O gótico busca **altura e luz**; o românico é maciço, com arcos redondos.'},
    {q:'Passo 4, contexto. O que aconteceu com a flecha central em 2019?', opcoes:['Foi trocada por uma cúpula','Foi vendida a um museu','Foi pintada de dourado','Caiu num incêndio e depois foi reconstruída'], certa:3, dica:'Foi uma notícia vista no mundo inteiro.', explica:'A flecha do século XIX **caiu no incêndio** de abril de 2019. Foi reconstruída, e a catedral reabriu em 2024.'}
   ]},
  {obra:'giotto', titulo:'A Lamentação de Giotto', intro:'Um afresco em que a pintura começa a ganhar peso, espaço e emoção.',
   passos:[
    {q:'Passo 1, o que se vê. Para onde a encosta de pedra leva o olhar?', opcoes:['Para o céu vazio','Para a moldura','Para os pés de um anjo','Para o rosto de Cristo, sustentado pela mãe'], certa:3, dica:'Siga a diagonal até embaixo, à esquerda.', explica:'A **diagonal** da pedra conduz o olhar até o encontro da Virgem com o filho morto.'},
    {q:'Passo 2, como foi feito. Qual é a técnica?', opcoes:['Têmpera sobre madeira','Afresco, pigmento sobre reboco úmido','Mosaico de vidro','Óleo sobre tela'], certa:1, dica:'É pintura direta na parede da capela.', explica:'No **afresco**, o pigmento é aplicado sobre o reboco ainda úmido e fica preso na parede quando seca.'},
    {q:'Passo 3, o que significa. O que as figuras de costas e os corpos pesados mostram de novo?', opcoes:['Um espaço onde as figuras têm volume e nós participamos da cena','Que Giotto não sabia pintar rostos','Que a cena era um retrato da família Scrovegni','Que a obra estava inacabada'], certa:0, dica:'Pense em escultura e em profundidade.', explica:'Giotto dá às figuras **volume** e cria um espaço onde parecemos estar presentes.'},
    {q:'Passo 4, contexto. Quem encomendou a capela onde está o afresco?', opcoes:['O papa','O rei da França','Enrico Scrovegni, um rico morador de Pádua','A cidade de Siena'], certa:2, dica:'A capela leva o nome dele.', explica:'A capela foi encomendada por **Enrico Scrovegni** e consagrada em 1305.'}
   ]},
  {obra:'chartresvit', titulo:'A rosácea sul de Chartres', intro:'Uma janela que é ao mesmo tempo luz, arquitetura e teologia.',
   passos:[
    {q:'Passo 1, o que se vê. Quem ocupa o centro da rosácea?', opcoes:['O rei da França','Cristo','Um anjo com espada','São Pedro'], certa:1, dica:'É a figura mais importante do cristianismo.', explica:'**Cristo** em glória está no centro, e tudo se organiza em volta dele.'},
    {q:'Passo 2, como foi feito. O que une os pedaços de vidro colorido?', opcoes:['Cola de peixe','Pregos de ferro','Cimento','Tiras de chumbo'], certa:3, dica:'É um metal mole, fácil de dobrar.', explica:'Os pedaços são encaixados em **perfis de chumbo**.'},
    {q:'Passo 3, o que significa. O que quer dizer a imagem dos evangelistas sentados nos ombros dos profetas?', opcoes:['Que os profetas eram gigantes de verdade','Que os evangelistas eram crianças','Que o Novo Testamento se apoia no Antigo e vê mais longe','Que houve uma briga entre eles'], certa:2, dica:'Quem está nos ombros de alguém enxerga mais longe.', explica:'É uma imagem da **continuidade**: o Novo Testamento se apoia no Antigo.'},
    {q:'Passo 4, contexto. Por que Chartres é tão importante para o estudo do vitral?', opcoes:['Porque conserva uma das maiores coleções de vitrais medievais do mundo','Porque foi a primeira igreja com vidro','Porque seus vitrais são do século XX','Porque não tem nenhuma janela redonda'], certa:0, dica:'Pense na quantidade e na antiguidade.', explica:'Chartres guarda grande parte dos seus **vitrais do século XIII**, um conjunto raro no mundo.'}
   ]}
],

glossario: [
  {termo:'Abóbada de nervuras', def:'Teto de pedra curvo reforçado por costelas cruzadas, que concentram o peso em poucos pontos.'},
  {termo:'Afresco', def:'Pintura feita com pigmento sobre reboco ainda úmido, que se fixa à parede ao secar.'},
  {termo:'Arco ogival', def:'Arco pontudo, formado por dois arcos que se encontram no alto; símbolo do gótico.'},
  {termo:'Arcobotante', def:'Meio-arco externo que leva o empurrão lateral da abóbada até um pilar do lado de fora.'},
  {termo:'Clerestório', def:'Fileira de janelas no alto da nave, acima dos telhados laterais.'},
  {termo:'Deambulatório', def:'Corredor que contorna o coro, atrás do altar, muitas vezes com capelas radiais.'},
  {termo:'Estátua-coluna', def:'Figura esculpida presa a uma coluna, alongada e reta, comum nos portais do primeiro gótico.'},
  {termo:'Gárgula', def:'Calha de pedra, muitas vezes em forma de monstro, que joga a água da chuva longe das paredes.'},
  {termo:'Gótico internacional', def:'Estilo elegante das cortes europeias por volta de 1400, com figuras esguias, cores vivas e muito detalhe.'},
  {termo:'Iluminura', def:'Pintura que decora um manuscrito, feita sobre pergaminho, muitas vezes com ouro.'},
  {termo:'Lanceta', def:'Janela alta e estreita terminada em arco pontudo.'},
  {termo:'Livro de horas', def:'Livro de orações para leigos, organizado pelas horas do dia e aberto por um calendário.'},
  {termo:'Maestà', def:'Palavra italiana para "majestade": imagem da Virgem com o Menino no trono, cercada de anjos e santos.'},
  {termo:'Pináculo', def:'Pequena torre pontuda no alto de um pilar; seu peso ajuda a segurar o empurrão das abóbadas.'},
  {termo:'Rosácea', def:'Grande janela redonda de vitral, dividida em partes como as pétalas de uma flor.'},
  {termo:'Têmpera', def:'Tinta de pigmento misturado com gema de ovo, usada sobre madeira preparada com gesso.'},
  {termo:'Transepto', def:'Braço da igreja que cruza a nave e dá à planta a forma de cruz.'},
  {termo:'Vitral', def:'Imagem feita de pedaços de vidro colorido unidos por tiras de chumbo.'}
],

desafioIntro: 'Oito perguntas, quatro delas com imagens que não apareceram nas aulas. Só vale a primeira resposta. Acerte 6 para ganhar a **Medalha da Rosácea**.',
desafio: [
  {obra:'chartres', q:'Esta é a fachada oeste da catedral de Chartres. Por que as duas torres são tão diferentes?', opcoes:['Uma delas é uma réplica moderna','Uma foi pintada e a outra não','Foram feitas em épocas diferentes: a lisa no século XII e a rendada no início do século XVI','A diferença é só um efeito da foto'], certa:2, explica:'A torre sul, lisa, é do século XII. A flecha rendada da torre norte é do início do século XVI.'},
  {obra:'chartres', q:'Na base desta fachada fica o Portal Real, que sobreviveu ao incêndio de 1194. Que tipo de escultura o caracteriza?', opcoes:['Estátuas-coluna alongadas e presas às colunas','Estátuas equestres de bronze','Relevos de batalhas romanas','Gárgulas em forma de leão'], certa:0, explica:'O Portal Real tem **estátuas-coluna**: figuras longas e retas que seguem a forma das colunas.'},
  {obra:'martini', q:'Esta Anunciação de 1333 é de Simone Martini, com Lippo Memmi. De que cidade vinha essa escola de pintura?', opcoes:['Veneza','Roma','Paris','Siena'], certa:3, explica:'Simone Martini é o grande nome de **Siena** depois de Duccio. A obra foi feita para a catedral da cidade.'},
  {q:'Em que ano foi consagrado o coro de Suger em Saint-Denis, considerado o início do gótico?', opcoes:['1066','1144','1248','1311'], certa:1, explica:'O coro foi consagrado em **1144**. 1248 é a Sainte-Chapelle, e 1311, a Maestà de Duccio.'},
  {obra:'martini', q:'Observe a Anunciação. Que traços a aproximam do gótico internacional?', opcoes:['Linhas elegantes e curvas, fundo de ouro e figuras esguias','Figuras pesadas, de costas, num céu azul','Ausência total de ouro','Cena de paisagem sem personagens'], certa:0, explica:'As **linhas sinuosas**, o ouro e as figuras alongadas anunciam a elegância das cortes de por volta de 1400.'},
  {q:'Qual destas obras foi construída por Luís IX para guardar a coroa de espinhos?', opcoes:['Notre-Dame de Paris','Catedral de Reims','Basílica de Saint-Denis','Sainte-Chapelle'], certa:3, explica:'A **Sainte-Chapelle**, de 1242 a 1248, foi um relicário em forma de capela.'},
  {q:'Qual é a técnica da Maestà de Duccio?', opcoes:['Afresco','Têmpera e ouro sobre madeira','Vitral','Óleo sobre tela'], certa:1, explica:'A **têmpera** usa gema de ovo como aglutinante, sobre madeira, e o fundo é de folha de ouro.'},
  {q:'Quem pintou as Mui Ricas Horas do Duque de Berry?', opcoes:['Giotto','Duccio','Os irmãos Limbourg','Simone Martini'], certa:2, explica:'Os **irmãos Limbourg** pintaram o livro por volta de 1412 a 1416 e morreram antes de terminá-lo.'}
]
};
