/* Módulo 16 de artes visuais: Primeiro Renascimento italiano */
window.MODULOS = window.MODULOS || {};
window.MODULOS.av16 = {
intro: 'No século XV, Florença virou um laboratório: arquitetos, escultores e pintores estudaram as ruínas romanas, a geometria e o corpo humano, e criaram um jeito novo de fazer imagens. Neste módulo você acompanha esse **Primeiro Renascimento**, o Quattrocento, da cúpula de Brunelleschi às deusas de Botticelli, e aprende a achar o ponto de fuga de uma pintura.',

aulas: [
{
  titulo: 'Florença, o humanismo e os mecenas',
  resumo: 'Uma cidade rica, letrada e competitiva, onde banqueiros e corporações pagavam pela arte.',
  blocos: [
    {t:'p', x:'**Renascimento** quer dizer "nascer de novo". O nome, consagrado no século XIX, vem da ideia que os próprios italianos do século XV tinham de si mesmos: depois de séculos que eles chamavam de escuros, a cultura da Grécia e de Roma estaria voltando à vida. A Idade Média não foi escura, mas a sensação de recomeço era real.'},
    {t:'p', x:'Os italianos chamam o século XV de **Quattrocento** (os "anos 1400"). O centro dessa virada foi Florença, uma república de comerciantes de lã e seda e de banqueiros, com dinheiro, orgulho cívico e rivalidade com Milão, Siena e Veneza.'},
    {t:'h', x:'O humanismo'},
    {t:'p', x:'O **humanismo** foi um movimento de estudiosos que voltou aos textos antigos em latim e grego: poesia, história, retórica e filosofia. Desde Petrarca, no século XIV, caçavam manuscritos esquecidos. A ideia central era que o ser humano, com razão e cultura, podia aperfeiçoar a si mesmo e à sua cidade. Isso não era contra a fé: quase toda a arte do período continua religiosa.'},
    {t:'h', x:'Quem pagava a arte'},
    {t:'p', x:'O **mecenas** é quem encomenda e financia obras. Em Florença, eram as **corporações de ofício** (as guildas de comerciantes e artesãos), a Igreja e as famílias ricas. A mais poderosa foi a dos **Médici**, banqueiros que dominaram a política da cidade. Cosimo, o Velho, pagou igrejas, um convento e um palácio; seu neto Lourenço, o Magnífico, reuniu poetas, filósofos e artistas.'},
    {t:'cur', x:'As estátuas dos nichos externos da igreja de Orsanmichele, em Florença, foram encomendadas pelas corporações. A disputa entre as guildas ajudou a revelar Donatello e Ghiberti.'},
    {t:'p', x:'Os artistas ainda se formavam em oficinas, como aprendizes de um mestre, e assinavam contratos que fixavam prazo e até a quantidade de ouro. Aos poucos, alguns passaram a ser vistos como intelectuais, que dominavam a matemática e a história antiga.'}
  ],
  pergunta: {q:'Qual destas definições descreve o humanismo do século XV?', opcoes:['Um movimento que rejeitava a religião cristã','Um estilo de pintura com muito ouro e fundo plano','O estudo dos textos antigos e a confiança na capacidade humana de se aperfeiçoar','Uma lei de Florença que proibia imagens de santos'], certa:2, dica:'Pense nos manuscritos em latim e grego.', explica:'O **humanismo** voltou aos autores antigos e valorizou a razão humana, sem abandonar a fé.'}
},
{
  titulo: 'Brunelleschi e a perspectiva',
  resumo: 'O ourives que ergueu a maior cúpula da época e mostrou como pintar o espaço com geometria.',
  blocos: [
    {t:'p', x:'Filippo **Brunelleschi** (1377 a 1446) começou como ourives. Em 1401, perdeu para Ghiberti o concurso das portas do Batistério de Florença. Segundo os primeiros biógrafos, foi então a Roma com o amigo Donatello para medir e desenhar as ruínas antigas.'},
    {t:'img', obra:'brunelleschi'},
    {t:'h', x:'A cúpula impossível'},
    {t:'p', x:'A catedral de Santa Maria del Fiore tinha um buraco enorme sobre o cruzeiro, com mais de 40 metros de vão, e ninguém sabia como fechá-lo. Entre 1420 e 1436, Brunelleschi construiu a cúpula sem o tradicional cimbre, a grande armação de madeira apoiada no chão. Ele usou **duas cascas**, uma interna e outra externa, ligadas entre si, e tijolos assentados em **espinha de peixe**, que se travam enquanto a argamassa seca.'},
    {t:'h', x:'A perspectiva linear'},
    {t:'p', x:'Por volta de 1415 a 1420, Brunelleschi fez uma demonstração famosa: pintou o Batistério num painel, abriu um furo no centro e pediu que as pessoas olhassem pelo verso, num espelho. A imagem coincidia com o prédio real. Era a **perspectiva linear**: um método geométrico em que as linhas paralelas que se afastam do observador convergem para um **ponto de fuga**, na altura dos olhos, a **linha do horizonte**.'},
    {t:'p', x:'Em 1435, o humanista Leon Battista **Alberti** escreveu o tratado "Da pintura", que explicava o método aos pintores e comparava o quadro a uma **janela aberta** para o mundo. A versão em italiano, de 1436, é dedicada a Brunelleschi.'},
    {t:'obs', x:'Repare nas nervuras brancas que sobem até a lanterna, a pequena torre do topo, concluída depois da morte de Brunelleschi.'}
  ],
  pergunta: {q:'Na perspectiva linear, para onde convergem as linhas paralelas que se afastam do observador?', opcoes:['Para um ponto de fuga na linha do horizonte','Para as bordas do quadro','Para o canto inferior esquerdo','Para nenhum lugar, ficam sempre paralelas'], certa:0, dica:'Pense nos trilhos de um trem vistos de frente.', explica:'As linhas que vão para o fundo se encontram num **ponto de fuga**, que fica na altura dos olhos de quem olha.'}
},
{
  titulo: 'Masaccio e a pintura nova',
  resumo: 'Em poucos anos, um jovem pintor aplicou a perspectiva e deu peso e sombra às figuras.',
  blocos: [
    {t:'p', x:'**Masaccio** (1401 a 1428) morreu em Roma com apenas 26 anos, mas mudou a pintura. Ele levou para a parede o que Brunelleschi fazia na arquitetura e o que Donatello fazia na escultura: espaço medido, corpos pesados, luz vinda de uma direção.'},
    {t:'img', obra:'masaccio'},
    {t:'h', x:'A Trindade'},
    {t:'p', x:'Na igreja de Santa Maria Novella, por volta de 1425 a 1427, Masaccio pintou uma capela que parece escavada na parede. A **abóbada de caixotões** diminui em direção ao fundo, e todas as linhas convergem para um ponto de fuga baixo, perto da altura dos olhos de quem está de pé na nave. Deus Pai segura a cruz, a pomba do Espírito Santo fica entre os dois, Maria aponta para o filho e São João reza.'},
    {t:'p', x:'Fora da capela pintada, ajoelhados, estão os **doadores** que pagaram a obra, do mesmo tamanho que os santos. Embaixo, um esqueleto deitado num túmulo traz uma inscrição em italiano: "Eu fui o que vocês são, e o que eu sou vocês também serão".'},
    {t:'h', x:'A capela Brancacci'},
    {t:'p', x:'Na capela Brancacci, em Florença, Masaccio trabalhou ao lado do pintor mais velho Masolino. Na "Expulsão do Paraíso", Adão cobre o rosto e Eva grita de dor: corpos nus, com sombra e peso. No "Tributo", os apóstolos parecem estátuas antigas, iluminados por uma luz que vem do lado da janela real da capela.'},
    {t:'obs', x:'Siga as linhas da abóbada da Trindade: elas se encontram bem abaixo dos pés de Cristo, por isso vemos o teto de baixo para cima.'}
  ],
  pergunta: {q:'O que o esqueleto na parte de baixo da Trindade lembra a quem olha?', opcoes:['Que Masaccio estava doente','Que a morte espera a todos, como diz a inscrição','Que a igreja era um cemitério de soldados','Que os doadores já tinham morrido quando a obra foi feita'], certa:1, dica:'Leia a frase escrita sobre o túmulo.', explica:'A inscrição "Eu fui o que vocês são, e o que eu sou vocês também serão" lembra que **todos vão morrer**, e a pintura conduz o olhar para a salvação, no alto.'}
},
{
  titulo: 'Donatello e Ghiberti',
  resumo: 'Dois escultores que fizeram o bronze e o mármore respirarem como na Antiguidade.',
  blocos: [
    {t:'p', x:'Lorenzo **Ghiberti** (c. 1378 a 1455) venceu em 1401 o concurso para as portas norte do Batistério e passou mais de vinte anos nelas. Depois recebeu uma segunda encomenda: as portas leste, de frente para a catedral, feitas de 1425 a 1452.'},
    {t:'img', obra:'ghiberti'},
    {t:'p', x:'Essas portas têm **dez painéis quadrados** de bronze dourado com cenas do Antigo Testamento. Em cada um, Ghiberti mistura vários momentos da mesma história e usa a perspectiva: as figuras da frente saltam quase soltas, e as do fundo ficam cada vez mais rasas, diante de prédios que recuam. Segundo Vasari, Michelangelo disse que eram dignas de ser as **Portas do Paraíso**, e o apelido pegou.'},
    {t:'obs', x:'As portas originais foram retiradas do Batistério e estão hoje no Museo dell\'Opera del Duomo, em Florença, protegidas numa vitrine. No Batistério fica uma cópia.'},
    {t:'h', x:'Donatello'},
    {t:'p', x:'**Donatello** (c. 1386 a 1466) foi o escultor mais inventivo do século. Fez o "São Jorge" de Orsanmichele, criou o **relevo achatado** (stiacciato), em que poucos milímetros de mármore sugerem um espaço profundo, e esculpiu em Pádua o "Gattamelata", um retrato equestre em bronze no estilo dos imperadores romanos.'},
    {t:'img', obra:'donatello'},
    {t:'p', x:'O **Davi de bronze** é o primeiro nu masculino de corpo inteiro, de pé e em bronze, feito desde a Antiguidade. A data é discutida (muitos estudiosos falam em c. 1440, outros em datas próximas). O jovem pastor, de chapéu e botas, descansa o peso numa perna, no **contrapposto** das estátuas gregas, com o pé sobre a cabeça de Golias. A estátua ficou no pátio do palácio dos Médici, e o pequeno herói que vence o gigante era um símbolo da Florença livre.'}
  ],
  pergunta: {q:'Por que as portas leste do Batistério ganharam o nome de Portas do Paraíso?', opcoes:['Porque mostram só cenas do Paraíso','Porque eram a entrada do cemitério da cidade','Porque foram pagas pelo papa','Porque, segundo Vasari, Michelangelo as achou dignas da entrada do Paraíso'], certa:3, dica:'O apelido vem de um elogio de outro artista.', explica:'Segundo Vasari, **Michelangelo** disse que mereciam ser a entrada do Paraíso.'}
},
{
  titulo: 'Fra Angelico, Uccello e Piero della Francesca',
  resumo: 'Três pintores que usaram a mesma perspectiva para fins muito diferentes: oração, batalha e silêncio geométrico.',
  blocos: [
    {t:'h', x:'Fra Angelico, a pintura como oração'},
    {t:'p', x:'**Fra Angelico** (c. 1395 a 1455) era frade dominicano. No convento de San Marco, reconstruído com dinheiro de Cosimo de Médici, ele e sua oficina pintaram afrescos nas celas dos frades e nos corredores, por volta de 1440 a 1445. Cores claras, poucas figuras, nada que distraia: eram imagens para meditar.'},
    {t:'img', obra:'angelico'},
    {t:'p', x:'Na "Anunciação" do alto da escada, o anjo Gabriel chega a uma **loggia**, um pórtico com colunas e arcos desenhados em perspectiva, à moda de Brunelleschi. A Virgem, sentada, cruza as mãos no peito, num gesto de aceitação humilde. A técnica é o **buon fresco**: a cor aplicada sobre o reboco ainda úmido, que fica preso à parede ao secar.'},
    {t:'h', x:'Uccello e Piero'},
    {t:'p', x:'Paolo **Uccello** (1397 a 1475) era fascinado pela perspectiva. Vasari conta que ele passava noites desenhando e respondia à esposa que a perspectiva era "uma coisa tão doce". Nas três tábuas da "Batalha de San Romano", que celebram uma vitória de Florença em 1432, até as lanças quebradas no chão são alinhadas para o ponto de fuga.'},
    {t:'p', x:'**Piero della Francesca** (c. 1415 a 1492), nascido em Borgo San Sepolcro, era também matemático e escreveu um tratado sobre perspectiva para pintores. Suas figuras são calmas, sólidas, quase sem expressão, banhadas por uma luz clara de manhã.'},
    {t:'img', obra:'piero'},
    {t:'p', x:'Na "Flagelação de Cristo", c. 1455 a 1460, a cena principal fica pequena, ao fundo, num pórtico construído com precisão matemática: dá para medir o piso. Em primeiro plano, à direita, três homens conversam sem olhar para Cristo. Quem são eles é uma das grandes discussões da história da arte, e nenhuma das hipóteses foi provada.'},
    {t:'cur', x:'Fra Angelico foi beatificado pelo papa João Paulo II em 1982 e é considerado padroeiro dos artistas.'}
  ],
  pergunta: {q:'Qual destas características é típica de Piero della Francesca?', opcoes:['Figuras agitadas e gritando','Fundos de ouro sem espaço','Figuras serenas, luz clara e espaço construído com geometria exata','Cenas noturnas iluminadas por tochas'], certa:2, dica:'Lembre que ele também era matemático.', explica:'Piero une **geometria rigorosa**, luz clara e figuras calmas.'}
},
{
  titulo: 'Botticelli e Mantegna',
  resumo: 'A elegância dos mitos em Florença e a força da perspectiva no Norte da Itália.',
  blocos: [
    {t:'p', x:'Sandro **Botticelli** (c. 1445 a 1510) trabalhou para o círculo dos Médici no tempo de Lourenço, o Magnífico. Ali, filósofos como Marsilio Ficino liam os mitos gregos à luz de Platão: o **neoplatonismo**. A beleza terrena seria um degrau para a beleza divina.'},
    {t:'img', obra:'primavera'},
    {t:'p', x:'A "Primavera", de c. 1480, mostra um laranjal escuro cheio de flores. Da direita para a esquerda: o vento **Zéfiro** agarra a ninfa Clóris, que se transforma em **Flora**, coberta de flores; no centro está **Vênus**, com Cupido no alto, de olhos vendados; as **Três Graças** dançam de mãos dadas; e **Mercúrio** afasta as nuvens com seu bastão. O tema geral é o amor e a renovação da natureza.'},
    {t:'img', obra:'venus'},
    {t:'p', x:'Alguns anos depois, Botticelli pintou "O Nascimento de Vênus". Em vez de volume e sombra, como Masaccio, ele prefere a **linha**: contornos ondulantes, cabelos que parecem desenhados a pena, corpos alongados. É uma beleza ideal, não um corpo medido. Nos anos 1490, sob a pregação do frade Savonarola, sua pintura ficou mais grave e religiosa.'},
    {t:'h', x:'Mantegna'},
    {t:'p', x:'Andrea **Mantegna** (c. 1431 a 1506) se formou em Pádua e foi pintor da corte dos Gonzaga, em Mântua. Apaixonado pela Roma antiga e pela perspectiva, era mestre do **escorço**, a figura vista em ângulo forte, encurtada pela distância. No teto da Câmara dos Esposos, pintou um óculo falso de onde pessoas e anjinhos espiam para baixo.'},
    {t:'obs', x:'Compare Botticelli e Masaccio: um prefere a linha e a graça; o outro, o volume e a sombra.'}
  ],
  pergunta: {q:'Na Primavera, quem ocupa o centro da composição?', opcoes:['Vênus, com Cupido acima dela','Mercúrio','Zéfiro','Flora'], certa:0, dica:'É a deusa do amor, ligeiramente recuada sob um arco de folhas.', explica:'**Vênus** fica no centro, emoldurada pelas árvores, e Cupido voa acima dela.'}
}
],

obras: {
  brunelleschi: {titulo:'Cúpula de Santa Maria del Fiore', autor:'Filippo Brunelleschi', data:'1420 a 1436 (lanterna concluída depois)', tecnica:'Alvenaria de tijolos em duas cascas, com nervuras de mármore', local:'Catedral de Florença', img:'brunelleschi.webp', alt:'Grande cúpula de telhas vermelhas com nervuras brancas vista de longe entre pinheiros e ciprestes, com um campanário à esquerda e uma cúpula menor à direita', credito:'Foto PROPOLI87, Wikimedia Commons, CC BY-SA 4.0.',
    texto:['A cúpula fecha o cruzeiro da catedral, um vão de mais de 40 metros. Brunelleschi a construiu sem a armação de madeira apoiada no chão, com duas cascas ligadas e tijolos em espinha de peixe que se sustentam durante a obra.','Na foto, à esquerda, aparece o campanário de Giotto, do século XIV; à direita, a cúpula menor de San Lorenzo, a igreja da família Médici.'],
    observar:['As oito nervuras brancas que sobem até a lanterna.','A forma pontuda, mais alta do que uma meia esfera.','A escala da cúpula em relação às casas e às árvores.']},
  ghiberti: {titulo:'Portas do Paraíso', autor:'Lorenzo Ghiberti', data:'1425 a 1452', tecnica:'Bronze dourado, dez painéis em relevo', local:'Museo dell\'Opera del Duomo, Florença (cópia no Batistério)', img:'ghiberti.webp', alt:'Grande porta dupla dourada dividida em dez painéis quadrados com cenas em relevo, exposta numa vitrine', credito:'Foto Yair Haklai, Wikimedia Commons, CC BY-SA 4.0.',
    texto:['Os dez painéis contam histórias do Antigo Testamento, de Adão e Eva a Salomão. Ghiberti fez quadros amplos, em que paisagens e prédios recuam em perspectiva.','Nas molduras há pequenas cabeças, entre elas um autorretrato de Ghiberti. As portas originais foram restauradas e levadas para o museu; no Batistério está uma cópia.'],
    observar:['O relevo alto das figuras da frente e o raso das do fundo.','Os prédios em perspectiva, como num palco.','Várias cenas da mesma história dentro de um painel.']},
  masaccio: {titulo:'Trindade', autor:'Masaccio', data:'c. 1425 a 1427', tecnica:'Afresco', local:'Igreja de Santa Maria Novella, Florença', img:'masaccio.webp', alt:'Capela pintada com abóbada de caixotões em perspectiva, Deus Pai segurando Cristo na cruz, Maria e São João ao lado, dois doadores ajoelhados e um esqueleto num túmulo embaixo', credito:'Wikimedia Commons, domínio público.',
    texto:['É uma das primeiras pinturas em que a perspectiva linear foi aplicada com rigor. A abóbada parece abrir um espaço real na parede da igreja.','A composição forma um triângulo, com Deus no topo. Os doadores ajoelhados ficam no espaço de quem olha, como intermediários entre os fiéis e as figuras sagradas.'],
    observar:['As linhas da abóbada convergindo para um ponto baixo.','Os doadores, fora da capela pintada.','O esqueleto e a inscrição sobre a morte.']},
  donatello: {titulo:'Davi', autor:'Donatello', data:'c. 1440 (data discutida)', tecnica:'Bronze, cerca de 1,58 m', local:'Museo Nazionale del Bargello, Florença', img:'donatello.webp', alt:'Estátua de bronze de um jovem nu de chapéu e botas, com uma espada, pisando a cabeça de um gigante', credito:'Foto Patrick A. Rodgers, Wikimedia Commons, CC BY-SA 2.0.',
    texto:['É o primeiro nu masculino em bronze, de corpo inteiro e de pé, desde a Antiguidade. Foi pensado para ser visto de todos os lados, no pátio do palácio dos Médici.','O Davi é um adolescente, não um guerreiro musculoso. O chapéu, as botas e o olhar baixo dão à figura um ar pensativo, bem diferente do Davi de Michelangelo.'],
    observar:['O contrapposto: o peso numa perna e o quadril inclinado.','O pé sobre a cabeça de Golias.','O contraste entre a pele lisa e o chapéu e as botas.']},
  angelico: {titulo:'Anunciação (detalhe da Virgem)', autor:'Fra Angelico', data:'c. 1440 a 1445', tecnica:'Afresco', local:'Convento de San Marco, Florença', img:'angelico.webp', alt:'Virgem Maria sentada sob arcos de uma loggia, com as mãos cruzadas no peito, em cores claras', credito:'Wikimedia Commons, domínio público.',
    texto:['O detalhe mostra só a Virgem, sentada sob a loggia, no momento em que recebe o anúncio do anjo. As mãos cruzadas no peito expressam aceitação.','O afresco foi pintado para os frades, que passavam por ele ao subir para as celas. A simplicidade das cores e do cenário convida à oração silenciosa.'],
    observar:['O gesto das mãos cruzadas.','As colunas e arcos em perspectiva.','As cores claras e a ausência de ouro e ornamento.']},
  piero: {titulo:'Flagelação de Cristo', autor:'Piero della Francesca', data:'c. 1455 a 1460', tecnica:'Óleo e têmpera sobre madeira', local:'Galleria Nazionale delle Marche, Urbino', img:'piero.webp', alt:'Pórtico com colunas e piso em perspectiva onde Cristo é açoitado ao fundo, e três homens de pé conversando em primeiro plano à direita', credito:'Wikimedia Commons, domínio público.',
    texto:['O quadro é pequeno, mas o espaço é calculado com tanta precisão que estudiosos já reconstruíram a planta do pórtico a partir dele. Cristo, amarrado a uma coluna, fica longe, quase escondido.','Os três homens da direita já foram lidos como governantes de Urbino, figuras ligadas à queda de Constantinopla em 1453 ou personagens bíblicos. A identidade deles continua em debate.'],
    observar:['O piso quadriculado que leva o olhar ao fundo.','A separação entre a cena sagrada e os três homens.','A luz clara e a calma das figuras.']},
  primavera: {titulo:'Primavera', autor:'Sandro Botticelli', data:'c. 1480', tecnica:'Têmpera sobre madeira', local:'Galeria Uffizi, Florença', img:'primavera.webp', alt:'Laranjal escuro com figuras mitológicas: Vênus no centro, três mulheres dançando à esquerda e, à direita, um ser azulado agarrando uma ninfa', credito:'Wikimedia Commons (Google Art Project), domínio público.',
    texto:['É um dos primeiros grandes quadros com tema mitológico, e não religioso, desde a Antiguidade. Costuma ser ligado ao primo de Lourenço, o Magnífico, Lourenço di Pierfrancesco de Médici, mas a encomenda exata é discutida.','O chão é um tapete de flores pintadas com cuidado de botânico, e estudiosos já identificaram dezenas de espécies. A leitura do quadro como alegoria do amor, no espírito neoplatônico, é a mais aceita, mas não a única.'],
    observar:['A leitura da direita para a esquerda: Zéfiro, Clóris, Flora.','Os véus transparentes das Três Graças.','O contraste entre o fundo escuro e os corpos claros.']},
  venus: {titulo:'O Nascimento de Vênus', autor:'Sandro Botticelli', data:'c. 1484 a 1486', tecnica:'Têmpera sobre tela, 172,5 × 278,9 cm', local:'Galeria Uffizi, Florença', img:'venus.webp', alt:'Deusa nua de pé numa concha sobre o mar, com ventos soprando à esquerda e uma figura com um manto à direita', credito:'Sandro Botticelli, via Wikimedia Commons (Google Art Project), domínio público.',
    texto:['Vênus chega à praia sobre uma concha, empurrada pelo sopro de Zéfiro. À direita, uma das Horas, deusas das estações, oferece um manto florido. A pose, cobrindo o corpo com as mãos, vem de estátuas antigas de Vênus.','Pintado sobre tela, um suporte ainda incomum em Florença, o quadro troca a sombra e o peso de Masaccio pela linha elegante. É uma das imagens mais famosas do Renascimento.'],
    observar:['A linha ondulante dos cabelos e do manto.','O corpo alongado, mais ideal do que real.','As rosas que caem no ar.']},
  uccello: {desafio:true, titulo:'Batalha de San Romano (Niccolò da Tolentino à frente das tropas)', autor:'Paolo Uccello', data:'c. 1438 a 1440', tecnica:'Têmpera sobre madeira', local:'National Gallery, Londres', img:'uccello.webp', alt:'Cavaleiros de armadura com lanças erguidas, um comandante de chapéu vermelho num cavalo branco e lanças quebradas alinhadas no chão', credito:'Wikimedia Commons, domínio público.'},
  mantegna: {desafio:true, titulo:'Cristo morto (Lamentação sobre o Cristo morto)', autor:'Andrea Mantegna', data:'c. 1480', tecnica:'Têmpera sobre tela', local:'Pinacoteca di Brera, Milão', img:'mantegna.webp', alt:'Corpo de Cristo deitado sobre uma laje, visto a partir dos pés, com duas figuras chorando à esquerda', credito:'Wikimedia Commons, domínio público.'}
},
ordemObras: ['brunelleschi','masaccio','ghiberti','donatello','angelico','piero','primavera','venus'],

leituraIntro: 'No Quattrocento, ler uma pintura muitas vezes começa por achar o ponto de fuga. Siga as linhas até onde elas se encontram.',
leitura: [
  {obra:'masaccio', titulo:'A Trindade de Masaccio', intro:'Uma capela que não existe, pintada numa parede plana.',
   passos:[
    {q:'Passo 1, o que se vê. Que elemento de arquitetura dá a sensação de profundidade?', opcoes:['A abóbada de caixotões que diminui para o fundo','Um céu azul com nuvens','Uma paisagem com montanhas','Um piso de mosaico dourado'], certa:0, dica:'Olhe para o teto da capela pintada.', explica:'A **abóbada de caixotões** encolhe para o fundo e cria a ilusão de um espaço escavado.'},
    {q:'Passo 2, como foi feito. Seguindo as linhas da abóbada, onde fica o ponto de fuga?', opcoes:['No alto, na cabeça de Deus Pai','Fora do quadro, à direita','Embaixo, perto da altura dos olhos de quem está de pé na igreja','No esqueleto, no chão'], certa:2, dica:'O ponto de fuga fica na linha do horizonte, na altura do observador.', explica:'O ponto de fuga fica **baixo**, perto do nível dos olhos do fiel, por isso vemos a abóbada de baixo para cima.'},
    {q:'Passo 3, o que significa. O que a subida do esqueleto até Deus sugere?', opcoes:['Uma cena de batalha','O caminho da morte para a salvação','A história da construção da igreja','Um retrato de família sem sentido religioso'], certa:1, dica:'Leia de baixo para cima.', explica:'A obra conduz o olhar da **morte**, embaixo, até a **Trindade**, no alto: uma escada de salvação.'},
    {q:'Passo 4, contexto. De quem Masaccio aprendeu o método da perspectiva?', opcoes:['De Botticelli','De Mantegna','De Piero della Francesca','Das experiências de Brunelleschi'], certa:3, dica:'Foi o arquiteto da cúpula.', explica:'**Brunelleschi** tinha demonstrado a perspectiva linear poucos anos antes; Masaccio a levou para a pintura.'}
   ]},
  {obra:'piero', titulo:'A Flagelação de Piero', intro:'Um quadro pequeno, matemático e cheio de mistério.',
   passos:[
    {q:'Passo 1, o que se vê. Onde está Cristo?', opcoes:['Ao fundo, à esquerda, pequeno, sob o pórtico','Em primeiro plano, no centro','No céu, entre anjos','Não aparece no quadro'], certa:0, dica:'Procure a coluna onde alguém está amarrado.', explica:'Cristo fica **ao fundo**, pequeno, enquanto três homens ocupam a frente à direita.'},
    {q:'Passo 2, como foi feito. O que permite aos estudiosos reconstruir a planta do pórtico?', opcoes:['Um desenho preparatório encontrado no verso','A assinatura do pintor','A perspectiva exata do piso e das colunas','As cores das roupas'], certa:2, dica:'Piero também era matemático.', explica:'A **perspectiva rigorosa** do piso quadriculado e das colunas permite medir o espaço.'},
    {q:'Passo 3, o que significa. O que se sabe com certeza sobre os três homens à direita?', opcoes:['São os três reis magos','São os doadores, com nomes escritos','São retratos dos irmãos Médici','A identidade deles é discutida e nenhuma hipótese foi provada'], certa:3, dica:'É um dos grandes enigmas da história da arte.', explica:'Há muitas hipóteses, mas **nenhuma foi provada**.'},
    {q:'Passo 4, contexto. Em que cidade está o quadro hoje?', opcoes:['Florença','Urbino','Veneza','Roma'], certa:1, dica:'É a cidade da corte de Federico da Montefeltro.', explica:'Está na Galleria Nazionale delle Marche, em **Urbino**.'}
   ]},
  {obra:'primavera', titulo:'A Primavera de Botticelli', intro:'Um jardim mitológico pintado para os Médici.',
   passos:[
    {q:'Passo 1, o que se vê. Em que lado começa a história, com o vento Zéfiro?', opcoes:['No alto','À esquerda','À direita','No centro'], certa:2, dica:'Procure a figura azulada entre as árvores.', explica:'**Zéfiro**, azulado, entra pela direita e agarra a ninfa Clóris.'},
    {q:'Passo 2, como foi feito. Que técnica Botticelli usou?', opcoes:['Têmpera sobre madeira','Afresco','Óleo sobre tela','Mosaico'], certa:0, dica:'É a técnica com pigmento misturado a gema de ovo.', explica:'**Têmpera sobre madeira**, que dá cores claras e contornos nítidos.'},
    {q:'Passo 3, o que significa. Qual é a leitura mais aceita do quadro?', opcoes:['Uma cena de batalha','Uma alegoria do amor e da renovação da natureza','Uma cena do Antigo Testamento','Um retrato de família'], certa:1, dica:'Pense em Vênus e nas flores.', explica:'O tema geral é o **amor** e a **primavera**, lidos no espírito neoplatônico.'},
    {q:'Passo 4, contexto. Que corrente filosófica, discutida no círculo dos Médici, ajuda a entender o quadro?', opcoes:['O estoicismo romano','O iluminismo','O neoplatonismo','O existencialismo'], certa:2, dica:'Marsilio Ficino traduziu Platão.', explica:'O **neoplatonismo** via a beleza terrena como um degrau para a beleza divina.'}
   ]}
],

glossario: [
  {termo:'Buon fresco', def:'Pintura feita sobre o reboco ainda úmido; ao secar, o pigmento fica preso à parede.'},
  {termo:'Caixotões', def:'Painéis rebaixados, quadrados ou em losango, que decoram tetos e abóbadas, como na arquitetura romana.'},
  {termo:'Contrapposto', def:'Pose em que o peso do corpo se apoia numa perna, inclinando quadril e ombros; vem da escultura grega.'},
  {termo:'Corporação de ofício', def:'Associação de comerciantes ou artesãos de uma mesma profissão, também chamada guilda; em Florença, grande mecenas.'},
  {termo:'Escorço', def:'Representação de uma figura ou objeto visto em ângulo forte, encurtado pela distância.'},
  {termo:'Giornata', def:'Parte do afresco pintada num só dia, enquanto o reboco estava úmido.'},
  {termo:'Humanismo', def:'Movimento de estudo dos textos antigos que valorizava a razão, a cultura e a dignidade humanas.'},
  {termo:'Linha do horizonte', def:'Linha imaginária na altura dos olhos do observador, onde fica o ponto de fuga.'},
  {termo:'Loggia', def:'Galeria ou pórtico aberto de um lado, com colunas e arcos.'},
  {termo:'Mecenas', def:'Pessoa ou instituição que encomenda e financia obras de arte.'},
  {termo:'Neoplatonismo', def:'Leitura cristã das ideias de Platão, em que a beleza terrena leva à beleza divina.'},
  {termo:'Perspectiva linear', def:'Método geométrico de representar o espaço, em que as paralelas que se afastam convergem para um ponto de fuga.'},
  {termo:'Ponto de fuga', def:'Ponto na linha do horizonte onde as linhas paralelas que se afastam do observador parecem se encontrar.'},
  {termo:'Quattrocento', def:'Nome italiano do século XV, os "anos 1400".'},
  {termo:'Relevo achatado', def:'Relevo muito raso, chamado stiacciato, criado por Donatello para sugerir profundidade em poucos milímetros.'},
  {termo:'Têmpera', def:'Tinta em que o pigmento é misturado a gema de ovo; seca rápido e dá cores claras.'}
],

desafioIntro: 'Oito perguntas, quatro delas com imagens que não apareceram nas aulas. Só vale a primeira resposta. Acerte 6 para ganhar a **Medalha da Perspectiva**.',
desafio: [
  {obra:'uccello', q:'Nesta batalha de Paolo Uccello, que detalhe revela a obsessão do pintor pela perspectiva?', opcoes:['O céu azul com nuvens','As cores das bandeiras','O cavalo branco no centro','As lanças quebradas alinhadas no chão em direção ao fundo'], certa:3, explica:'As **lanças caídas** formam linhas que levam ao ponto de fuga, como um piso quadriculado.'},
  {obra:'mantegna', q:'Este Cristo deitado é visto a partir dos pés, encurtado pela distância. Como se chama esse recurso?', opcoes:['Sfumato','Escorço','Contrapposto','Relevo achatado'], certa:1, explica:'É o **escorço**, especialidade de Mantegna.'},
  {obra:'mantegna', q:'Os pés deste Cristo foram pintados menores do que a perspectiva exata pediria. Qual é a explicação mais comum?', opcoes:['Para que os pés não escondessem o corpo e o rosto','Porque o quadro ficou inacabado','Porque Mantegna não conhecia a perspectiva','Porque a tela foi cortada depois'], certa:0, explica:'Com o tamanho exato, os pés cobririam boa parte do corpo. Mantegna **ajustou a perspectiva** para manter o rosto visível.'},
  {q:'Qual destas obras é de Masaccio?', opcoes:['Portas do Paraíso','Davi de bronze','A Trindade de Santa Maria Novella','Primavera'], certa:2, explica:'A **Trindade** é de Masaccio; as portas são de Ghiberti, o Davi de Donatello e a Primavera de Botticelli.'},
  {q:'Que solução permitiu a Brunelleschi erguer a cúpula de Florença sem a armação de madeira apoiada no chão?', opcoes:['Uma cúpula de bronze fundida numa peça só','Pilares de ferro escondidos','Um teto plano de madeira pintado de azul','Duas cascas ligadas e tijolos em espinha de peixe'], certa:3, explica:'As **duas cascas** e o assentamento em **espinha de peixe** deixavam a cúpula se sustentar durante a construção.'},
  {q:'Quem escreveu o tratado "Da pintura", que comparava o quadro a uma janela aberta?', opcoes:['Leon Battista Alberti','Giorgio Vasari','Marsilio Ficino','Lourenço de Médici'], certa:0, explica:'**Alberti** escreveu o tratado em 1435 e explicou a perspectiva aos pintores.'},
  {obra:'uccello', q:'Esta pintura celebra uma vitória de Florença. Contra qual cidade foi a batalha de San Romano, em 1432?', opcoes:['Veneza','Siena','Roma','Milão'], certa:1, explica:'Em San Romano, Florença enfrentou **Siena**.'},
  {q:'Qual destas famílias foi a grande mecenas de Florença no século XV?', opcoes:['Os Gonzaga','Os Sforza','Os Médici','Os Bórgia'], certa:2, explica:'Os **Médici**, banqueiros, financiaram igrejas, palácios e artistas. Os Gonzaga eram de Mântua.'}
]
};
