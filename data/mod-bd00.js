/* Módulo 0 de balé e dança: Como ler uma dança */
window.MODULOS = window.MODULOS || {};
window.MODULOS.bd00 = {
intro: 'Antes da história, o vocabulário. Este módulo reúne o que aparece em todos os outros: as posições, os nomes franceses dos passos, como é uma aula, como se organiza um balé de repertório e um jeito de assistir prestando atenção no que importa. Para quem já faz aula, é uma revisão com contexto; para quem só assiste, é a chave para entender o palco.',

aulas: [
{
  titulo: 'Posições dos pés e dos braços',
  resumo: 'As cinco posições, o en dehors e as posições básicas dos braços.',
  blocos: [
    {t:'p', x:'Quase todo passo do balé começa e termina numa das **cinco posições dos pés**. Elas foram organizadas na corte de Luís XIV, no fim do século XVII, pelo mestre de dança Pierre Beauchamp, e publicadas em 1700 por Raoul-Auger Feuillet. Mais de trezentos anos depois, são as mesmas.'},
    {t:'svg', id:'pes', leg:'As cinco posições dos pés, vistas de cima, com a plateia embaixo. O ponto marca o calcanhar; o pé mais escuro é o da frente.'},
    {t:'lista', itens:[
      '**Primeira:** calcanhares juntos, pés abertos para fora.',
      '**Segunda:** pés abertos para fora e afastados, com mais ou menos um pé de distância entre os calcanhares.',
      '**Terceira:** o calcanhar do pé da frente encosta no meio do pé de trás. Hoje é pouco usada, mais em aulas para iniciantes.',
      '**Quarta:** um pé na frente do outro, afastados mais ou menos um pé, cruzados.',
      '**Quinta:** pés totalmente cruzados e juntos; o calcanhar da frente encosta nos dedos do pé de trás.'
    ]},
    {t:'h', x:'O en dehors'},
    {t:'p', x:'Os pés abertos para fora não são torcidos no tornozelo nem no joelho: a rotação vem do **quadril**. Isso se chama **en dehors** (para fora). Ele nasceu da elegância de corte e ganhou função no palco: permite mover a perna para todos os lados e mostrar a linha do corpo de frente para a plateia.'},
    {t:'obs', x:'Forçar a abertura pelos pés, com os joelhos olhando para a frente, é um erro comum e pode machucar. A abertura que vale é a que vem do quadril.'},
    {t:'h', x:'Os braços'},
    {t:'svg', id:'bracos', leg:'Quatro posições básicas dos braços, vistas de frente.'},
    {t:'p', x:'Os braços quase sempre ficam **arredondados**, sem cotovelos quebrados nem pulsos dobrados. A **preparatória** (bras bas) fica embaixo, na frente das coxas; a **primeira** sobe à altura do estômago; a **segunda** abre para os lados, um pouco abaixo dos ombros; e a posição **em cima** (en haut) forma um arco acima da cabeça. O movimento de passar de uma posição para outra se chama **port de bras**.'},
    {t:'cur', x:'Os números das posições de braço mudam conforme a escola. No método russo Vaganova, os braços acima da cabeça são a "terceira posição"; no método italiano Cecchetti, a "quinta en haut". Os desenhos são os mesmos; só os nomes mudam.'}
  ],
  pergunta: {q:'Em que posição o calcanhar do pé da frente encosta nos dedos do pé de trás, com os pés totalmente cruzados?', opcoes:['Primeira','Segunda','Terceira','Quinta'], certa:3, dica:'É a posição mais fechada e cruzada de todas.', explica:'Na **quinta posição** os pés se cruzam por inteiro. É a base de muitos saltos e giros.'}
},
{
  titulo: 'O vocabulário francês do balé',
  resumo: 'Plié, tendu, jeté, arabesque, attitude, pirouette e outros nomes que aparecem em toda aula.',
  blocos: [
    {t:'p', x:'O balé se profissionalizou na França, e por isso os passos têm nome francês no mundo inteiro, de Moscou a São Paulo. A boa notícia é que quase todo nome descreve o movimento: saber a tradução ajuda a lembrar o passo.'},
    {t:'termos', itens:[
      ['Plié','"Dobrado". Os joelhos se dobram sobre os pés abertos. O **demi-plié** é a meia dobra, com os calcanhares no chão; o **grand plié** desce até o fim.'],
      ['Tendu','"Esticado". O pé desliza pelo chão até ficar esticado, sem levantar a ponta.'],
      ['Jeté','"Lançado". Na barra, a perna é lançada um pouco acima do chão. No centro, o nome também é usado para saltos de uma perna para a outra, como o **grand jeté**.'],
      ['Relevé','"Elevado". Subir na meia-ponta ou na ponta.'],
      ['Développé','"Desenvolvido". A perna sobe dobrada e se abre devagar até ficar esticada no ar.'],
      ['Arabesque','A bailarina se equilibra numa perna, com a outra esticada para trás. O nome vem dos ornamentos "arabescos".'],
      ['Attitude','Parecida com a arabesque, mas com o joelho da perna levantada dobrado. Foi inspirada numa estátua de Mercúrio do escultor Giambologna.'],
      ['Pirouette','Giro sobre uma perna, com a outra apoiada na altura do joelho (posição de **passé** ou **retiré**).'],
      ['Port de bras','O movimento dos braços de uma posição para outra.'],
      ['Grand battement','"Grande batida". A perna esticada é lançada alto e volta com controle.']
    ]},
    {t:'img', obra:'barra'},
    {t:'p', x:'Em *Bailarinas na barra*, Degas mostra duas alunas com uma perna apoiada na barra, alongando. Os corpos repetem o mesmo desenho, como numa frase musical.'},
    {t:'h', x:'Direções do corpo'},
    {t:'p', x:'Além dos passos, a aula fala das direções em relação à plateia: **croisé** (as pernas parecem cruzadas para quem olha), **effacé** (abertas) e **écarté** (afastadas, em diagonal). O leve giro de ombros e cabeça que acompanha essas direções se chama **épaulement**, e é ele que dá vida às posições.'}
  ],
  pergunta: {q:'Em qual posição a perna levantada fica atrás, com o joelho dobrado?', opcoes:['Arabesque','Attitude','Plié','Tendu'], certa:1, dica:'A arabesque tem a perna esticada; esta tem o joelho dobrado.', explica:'Na **attitude** a perna de trás fica dobrada. A arabesque é a versão com a perna esticada.'}
},
{
  titulo: 'A aula de balé: barra, centro, adágio e allegro',
  resumo: 'A estrutura que se repete todos os dias, dos estudantes às companhias profissionais.',
  blocos: [
    {t:'p', x:'A aula de balé tem uma ordem quase fixa, e quem dança profissionalmente faz essa aula todos os dias, mesmo em dia de espetáculo. A ideia é aquecer o corpo do mais simples ao mais complexo, das partes para o todo.'},
    {t:'h', x:'A barra'},
    {t:'p', x:'A primeira parte, que costuma durar uns 40 minutos, é feita apoiada numa barra de madeira presa à parede. A sequência típica é: **pliés, tendus, jetés, rond de jambe à terre, fondus, frappés, adágio** (développés) e **grand battements**, terminando com alongamentos. A barra trabalha o en dehors, o equilíbrio e a força dos pés.'},
    {t:'img', obra:'aula_degas'},
    {t:'p', x:'*A aula de dança*, de Degas, mostra uma sala da Ópera de Paris num momento de pausa. O velho mestre Jules Perrot, de bengala, comanda a turma; algumas alunas ensaiam, outras se coçam, ajeitam a roupa ou conversam. Degas pintou dezenas de cenas assim, mais interessado nos bastidores do que no espetáculo.'},
    {t:'h', x:'O centro'},
    {t:'p', x:'Depois, sem apoio, a turma vai para o meio da sala. O **centro** começa com port de bras e **adágio**, sequências lentas que pedem equilíbrio e controle. Vêm as **pirouettes** e depois o **allegro**, passos rápidos e saltados: primeiro o **petit allegro** (pequenos saltos ágeis), depois o **grand allegro** (grandes saltos que atravessam a sala, muitas vezes em diagonal).'},
    {t:'p', x:'A aula termina com a **révérence**, uma saudação ao professor e ao pianista.'},
    {t:'cur', x:'Na pintura de Degas *Bailarinas na barra*, aparece um regador no canto. Ele servia para molhar o assoalho de madeira e diminuir a poeira e os escorregões.'},
    {t:'video', titulo:'Uma aula completa de companhia', x:'Procure uma aula de barra e centro de uma grande companhia. O Royal Ballet e o Bolshoi costumam transmitir as suas no Dia Mundial do Balé.', busca:'Royal Ballet class full barre centre World Ballet Day'}
  ],
  pergunta: {q:'Na aula de balé, o que vem logo depois da barra?', opcoes:['O grand allegro','O centro, começando por port de bras e adágio','A révérence','O espetáculo'], certa:1, dica:'Primeiro sem apoio e devagar, depois rápido.', explica:'Depois da barra vem o **centro**, que começa com movimentos lentos e vai acelerando até o allegro.'}
},
{
  titulo: 'Como é um balé de repertório',
  resumo: 'Atos, corpo de baile, solistas, mímica e divertissements.',
  blocos: [
    {t:'p', x:'**Repertório** são os balés que as companhias guardam e remontam há gerações: *O Lago dos Cisnes*, *Giselle*, *A Bela Adormecida*, *O Quebra-Nozes*, *Dom Quixote*. Quase todos são do século XIX e seguem uma estrutura parecida.'},
    {t:'h', x:'Atos e cenas'},
    {t:'p', x:'Como numa ópera, a história é dividida em **atos**, com intervalos. Muitas vezes há um contraste entre um ato "real", numa aldeia ou num palácio, e um ato "branco", num mundo de sonho, com fantasmas, espíritos ou cisnes vestidos de tutu branco.'},
    {t:'h', x:'A hierarquia da companhia'},
    {t:'lista', itens:[
      '**Corpo de baile:** o grupo que dança em conjunto, formando linhas, diagonais e desenhos. Exige uma precisão enorme: todos precisam parecer um só.',
      '**Corifeus:** bailarinos que lideram pequenos grupos ou fazem papéis curtos.',
      '**Solistas:** dançam variações sozinhos ou em pequenos grupos.',
      '**Primeiros bailarinos:** dançam os papéis principais. O título varia: principal, étoile em Paris, prima ballerina em algumas tradições.'
    ]},
    {t:'img', obra:'etoile'},
    {t:'p', x:'Em *A Estrela*, Degas mostra uma primeira bailarina sozinha no palco, vista de cima, como de um camarote. Atrás do cenário, à esquerda, um homem de casaca preta observa: era um dos assinantes ricos da Ópera, que podiam circular pelos bastidores.'},
    {t:'h', x:'Mímica e divertissement'},
    {t:'p', x:'Para contar a história sem palavras, o balé clássico usa uma **mímica** codificada: apontar para o dedo anelar quer dizer casamento, girar as mãos acima da cabeça quer dizer dançar, mãos cruzadas com punhos fechados querem dizer morte. Os **divertissements** são números de dança que param a história para mostrar virtuosismo, como as danças nacionais (espanhola, húngara, russa) no terceiro ato de *O Lago dos Cisnes*.'},
    {t:'video', titulo:'Dança dos pequenos cisnes, O Lago dos Cisnes', x:'Quatro bailarinas de braços entrelaçados, em perfeita sincronia, no segundo ato. É um exemplo de como o corpo de baile vira um só desenho.', busca:'Dance of the Little Swans Swan Lake Act 2'},
    {t:'video', titulo:'Entrada das Sombras, La Bayadère', x:'Uma fila de bailarinas desce uma rampa repetindo a mesma arabesque, uma atrás da outra. É um dos grandes momentos do corpo de baile.', busca:'La Bayadere Kingdom of the Shades entrance'}
  ],
  pergunta: {q:'Como se chama o grupo de bailarinos que dança em conjunto, formando linhas e desenhos no palco?', opcoes:['Solistas','Corpo de baile','Coreógrafos','Primeiros bailarinos'], certa:1, dica:'É a base da companhia, o grupo maior.', explica:'O **corpo de baile** é o grupo que dança em uníssono. Sem ele não há "atos brancos".'}
},
{
  titulo: 'O grand pas de deux',
  resumo: 'A estrutura em cinco partes que o coreógrafo Marius Petipa fixou no século XIX.',
  blocos: [
    {t:'p', x:'O **pas de deux** é uma dança a dois. O **grand pas de deux** é o grande número do casal principal, quase sempre no fim do balé. Marius Petipa, coreógrafo francês que trabalhou na Rússia, deu a ele uma forma fixa, que o público aprende a reconhecer.'},
    {t:'lista', itens:[
      '**1. Entrada (entrée):** o casal entra e se apresenta.',
      '**2. Adágio:** parte lenta. Ele sustenta, gira e levanta a bailarina; ela mostra equilíbrio, extensão e linhas longas.',
      '**3. Variação masculina:** solo dele, com grandes saltos e giros no ar.',
      '**4. Variação feminina:** solo dela, com giros, equilíbrios e trabalho delicado de pés.',
      '**5. Coda:** final rápido, os dois se alternam e terminam juntos, muitas vezes com uma sequência de giros brilhantes.'
    ]},
    {t:'p', x:'Em *Dom Quixote*, a coda tem os famosos **32 fouettés**: a bailarina gira 32 vezes seguidas sobre uma perna, impulsionando o giro com a outra, sem sair do lugar. A variação de Kitri, a protagonista, é dançada com um leque.'},
    {t:'video', titulo:'Grand pas de deux de Dom Quixote', x:'Observe as cinco partes: entrada, adágio, variação dele, variação dela com o leque e a coda com os fouettés.', busca:'Don Quixote grand pas de deux Kitri Basilio full'},
    {t:'obs', x:'Na próxima vez que assistir a um grand pas de deux, tente nomear cada parte enquanto ela acontece. Os aplausos entre as partes também ajudam a marcar as divisões.'}
  ],
  pergunta: {q:'Qual é a ordem do grand pas de deux?', opcoes:['Coda, adágio, entrada, variações','Entrada, adágio, variação masculina, variação feminina, coda','Adágio, coda, entrada','Variações, entrada, adágio, coda'], certa:1, dica:'Começa com a apresentação do casal e termina com o final rápido.', explica:'**Entrada, adágio, variações e coda**: a forma que Petipa fixou e que se repete em muitos balés.'}
},
{
  titulo: 'Assistir de verdade: música, espaço, figurino, cenário e luz',
  resumo: 'Um roteiro para assistir a qualquer dança prestando atenção no que importa.',
  blocos: [
    {t:'p', x:'Assistir a um balé não é só olhar os passos. A dança é feita junto com a música, num espaço, com roupas, cenário e luz. Cada um desses elementos foi pensado.'},
    {t:'h', x:'Espaço'},
    {t:'svg', id:'palco', leg:'O palco visto de cima. A diagonal é o caminho mais longo e mais usado para saltos e giros.'},
    {t:'p', x:'Repare **onde** a dança acontece: no centro (o lugar de destaque), na frente, no fundo, em diagonal, em círculo, em linhas. A **diagonal** é o caminho mais longo do palco e por isso é usada para sequências de saltos e giros que atravessam o espaço.'},
    {t:'h', x:'Música'},
    {t:'p', x:'A dança pode seguir a música nota por nota, contrastar com ela ou dialogar com ela. Compositores como Tchaikovsky escreveram especialmente para o balé. Preste atenção em como uma mudança de ritmo ou de instrumento muda o movimento.'},
    {t:'h', x:'Figurino, cenário e luz'},
    {t:'p', x:'O **tutu romântico**, longo até o meio da canela, dá leveza etérea, como em *Giselle*. O **tutu clássico**, curto e armado como um prato, deixa as pernas inteiras visíveis para mostrar a técnica. O cenário situa a história; a luz cria clima e dirige o olhar, como o ponto focal de um quadro.'},
    {t:'img', obra:'pavlova'},
    {t:'p', x:'Anna Pavlova em *A Morte do Cisne*, solo criado por Mikhail Fokine para ela em 1905, com a música *O Cisne*, de Saint-Saëns. Em poucos minutos, só com os braços ondulando e os pés em pequenos passos rápidos na ponta, ela mostrava um cisne morrendo. Pavlova dançou esse solo milhares de vezes pelo mundo, inclusive no Brasil.'},
    {t:'h', x:'Os quatro passos para ler uma dança'},
    {t:'lista', itens:['**1. Quem dança:** um solista, um casal, o corpo de baile?','**2. Que passos aparecem:** saltos, giros, equilíbrios, mímica?','**3. Como usam o espaço:** centro, diagonal, círculo, linhas?','**4. Como conversam com a música:** seguem, contrastam, dialogam?']}
  ],
  pergunta: {q:'Por que o tutu clássico é curto e armado como um prato?', opcoes:['Para esconder os pés','Para deixar as pernas inteiras visíveis e mostrar a técnica','Porque é mais barato','Para imitar uma saia de camponesa'], certa:1, dica:'Pense no que a plateia quer ver num balé de virtuosismo.', explica:'O **tutu clássico** mostra as pernas por inteiro. Surgiu no fim do século XIX, com balés de técnica cada vez mais difícil.'}
}
],

obras: {
  barra: {titulo:'Bailarinas na barra', autor:'Edgar Degas', data:'1877', tecnica:'Técnica mista sobre tela (tinta a óleo diluída)', local:'Metropolitan Museum of Art, Nova York', img:'barra.webp', alt:'Duas bailarinas de tutu branco com uma perna apoiada na barra, numa sala de assoalho claro, com um regador no canto', credito:'Edgar Degas, Metropolitan Museum of Art, CC0.',
    texto:['Duas alunas alongam com a perna na barra, quase iguais, como se uma fosse o eco da outra. O ponto de vista é alto e o assoalho ocupa boa parte do quadro.','Degas diluía a tinta a óleo com terebintina para conseguir um aspecto opaco e seco, parecido com o pastel. No canto esquerdo, um regador: servia para molhar o chão de madeira.'],
    observar:['As duas figuras repetindo o mesmo desenho.','O grande espaço vazio do assoalho.','O regador no canto, quase uma "assinatura" do cotidiano.']},
  aula_degas: {titulo:'A aula de dança', autor:'Edgar Degas', data:'1874', tecnica:'Óleo sobre tela', local:'Metropolitan Museum of Art, Nova York', img:'aula_degas.webp', alt:'Sala de dança com muitas bailarinas de tutu, um velho mestre de bengala à direita e uma aluna de cabeça baixa em primeiro plano', credito:'Edgar Degas, Metropolitan Museum of Art, CC0.',
    texto:['Uma turma da Ópera de Paris espera ou ensaia diante do mestre Jules Perrot, bailarino e coreógrafo famoso do período romântico, aqui já velho, apoiado numa bengala.','Degas monta a cena com cortes e ângulos inspirados na fotografia e nas gravuras japonesas: figuras cortadas pela borda, primeiro plano muito próximo, um espaço que foge em diagonal.'],
    observar:['O mestre de bengala, centro da autoridade da sala.','A aluna em primeiro plano, com enfeite vermelho no cabelo.','Os gestos cotidianos: coçar as costas, ajeitar o brinco, conversar.']},
  etoile: {titulo:'A Estrela (L\'Étoile)', autor:'Edgar Degas', data:'c. 1876 a 1878', tecnica:'Pastel sobre monotipia', local:'Museu d\'Orsay, Paris', img:'etoile.webp', alt:'Bailarina de tutu branco em arabesque no palco, vista de cima, com um homem de preto meio escondido atrás do cenário', credito:'Edgar Degas, Museu d\'Orsay, via Wikimedia Commons, domínio público.',
    texto:['Vista de cima, como de um camarote, a primeira bailarina termina um movimento no palco iluminado. O resto do espaço é vazio, e o cenário é só uma mancha de cor.','À esquerda, atrás do cenário, um homem de casaca observa. Os assinantes ricos da Ópera tinham acesso aos bastidores, e a relação entre eles e as jovens bailarinas, quase sempre pobres, era uma realidade incômoda que Degas registrou.'],
    observar:['O ponto de vista alto, de camarote.','A luz de ribalta vindo de baixo, iluminando o rosto e o tutu.','O homem de preto, meio escondido.']},
  pavlova: {titulo:'Anna Pavlova em A Morte do Cisne', autor:'Fotógrafo desconhecido', data:'c. 1905', tecnica:'Fotografia', local:'Arquivo histórico', img:'pavlova.webp', alt:'Bailarina em fotografia preto e branco com tutu de plumas, na ponta dos pés, com os braços cruzados junto ao rosto', credito:'Autor desconhecido, via Wikimedia Commons, domínio público.',
    texto:['Anna Pavlova (1881 a 1931) foi a bailarina mais famosa do começo do século XX. Formada no Teatro Mariinsky, em São Petersburgo, fundou a própria companhia e levou o balé a lugares onde ele nunca tinha chegado, da Índia à América do Sul.','*A Morte do Cisne* é um solo curto criado por Mikhail Fokine. A técnica dos pés, em pequenos passos rápidos na ponta (os **pas de bourrée suivis**), faz o cisne parecer deslizar.'],
    observar:['O figurino de plumas, que transforma a bailarina em cisne.','Os braços cruzados junto ao rosto, como asas fechadas.','As sapatilhas de ponta, já fundamentais no balé do século XX.']}
},
ordemObras: ['barra','aula_degas','etoile','pavlova'],

leituraIntro: 'Dois quadros de Degas, o pintor das bailarinas, lidos como se fossem cenas de dança, e um diagrama das posições. Os quatro passos: quem dança, que passos aparecem, como usam o espaço e como conversam com a música ou o momento.',
leitura: [
  {obra:'aula_degas', titulo:'A aula de dança, de Degas', intro:'Uma sala da Ópera de Paris em 1874.',
   passos:[
    {q:'Passo 1, quem dança. Quem comanda a sala?', opcoes:['A aluna com enfeite vermelho no cabelo','O mestre de bengala, à direita','O pianista','Ninguém'], certa:1, dica:'Procure a única figura masculina em pé.', explica:'O mestre **Jules Perrot**, de bengala, que ele usava também para marcar o ritmo.'},
    {q:'Passo 2, que passos aparecem. A bailarina no centro, ao fundo, está em que tipo de exercício?', opcoes:['Um grand jeté atravessando a sala','Uma pose de demonstração, no centro, sem barra','Um exercício deitada no chão','Uma pirouette apoiada na barra'], certa:1, dica:'Ela está sozinha, sem apoio, diante do mestre.', explica:'Ela está no **centro**, provavelmente mostrando uma sequência ao mestre, enquanto as outras esperam.'},
    {q:'Passo 3, o espaço. Como Degas organiza o espaço?', opcoes:['Simetria perfeita','Uma diagonal que foge para o fundo, com figuras cortadas pela borda','Fundo dourado','Tudo no mesmo plano'], certa:1, dica:'Siga as tábuas do assoalho.', explica:'O assoalho cria uma **diagonal** forte. As figuras cortadas pela borda lembram uma fotografia.'},
    {q:'Passo 4, o momento. O que o quadro mostra mais: o espetáculo ou os bastidores?', opcoes:['O espetáculo, com plateia','Os bastidores: a espera, o cansaço e os gestos do dia a dia','Uma festa','Um casamento'], certa:1, dica:'Repare nas alunas se coçando e ajeitando a roupa.', explica:'Degas se interessava pelo **trabalho** por trás da beleza: a espera, o esforço, os gestos sem pose.'}
   ]},
  {obra:'etoile', titulo:'A Estrela, de Degas', intro:'Um instante de espetáculo visto de cima.',
   passos:[
    {q:'Passo 1, quem dança. Quem está em destaque?', opcoes:['O corpo de baile','Uma primeira bailarina, sozinha','Um casal','Uma criança'], certa:1, dica:'O título já diz.', explica:'É a **étoile**, a estrela, título das primeiras bailarinas da Ópera de Paris.'},
    {q:'Passo 2, que passos aparecem. Que tipo de posição a bailarina faz, com uma perna estendida atrás?', opcoes:['Plié','Uma pose próxima da arabesque','Grand plié','Quinta posição'], certa:1, dica:'Uma perna sustenta, a outra se estende para trás.', explica:'Uma pose próxima da **arabesque**, provavelmente no fim de uma variação.'},
    {q:'Passo 3, o espaço. De onde parece que olhamos a cena?', opcoes:['Do fosso da orquestra','De cima, de um camarote','De dentro da coxia','Do fundo do palco'], certa:1, dica:'Repare como o chão do palco ocupa boa parte do quadro.', explica:'O ponto de vista é **alto**, como de um camarote lateral.'},
    {q:'Passo 4, o momento. Quem é o homem de preto atrás do cenário?', opcoes:['O coreógrafo','Um assinante rico da Ópera, com acesso aos bastidores','O maquinista','Um bailarino'], certa:1, dica:'Ele está de casaca, observando.', explica:'Os **assinantes** da Ópera circulavam pelos bastidores. Degas registra essa presença, que fazia parte da vida das bailarinas.'}
   ]},
  {svg:'pes', titulo:'As cinco posições', intro:'Uma leitura de diagrama, para fixar as posições.',
   passos:[
    {q:'Na posição em que os calcanhares se tocam e os pés abrem para fora, numa linha só, qual é o número?', opcoes:['Primeira','Segunda','Terceira','Quinta'], certa:0, dica:'É a primeira que se aprende.', explica:'**Primeira posição**: calcanhares juntos, pés abertos.'},
    {q:'Qual posição é igual à primeira, mas com os pés afastados?', opcoes:['Terceira','Segunda','Quarta','Quinta'], certa:1, dica:'Mesma linha, com um espaço entre os calcanhares.', explica:'**Segunda posição**: os pés na mesma linha, afastados.'},
    {q:'Qual é a diferença entre a quarta e a quinta posição?', opcoes:['Na quarta os pés ficam paralelos','Na quarta os pés estão cruzados, mas afastados; na quinta, juntos','Não há diferença','Na quinta só um pé fica no chão'], certa:1, dica:'Compare a distância entre os pés.', explica:'A **quarta** é como uma quinta "aberta", com um espaço de mais ou menos um pé entre eles.'},
    {q:'De onde vem a rotação que abre os pés para fora?', opcoes:['Dos tornozelos','Dos joelhos','Do quadril','Dos dedos'], certa:2, dica:'É o segredo do en dehors.', explica:'O **en dehors** vem do quadril. Forçar pelos joelhos ou tornozelos machuca.'}
   ]}
],

glossario: [
  {termo:'Adágio', def:'Parte lenta da aula ou do pas de deux, com equilíbrios, extensões e controle.'},
  {termo:'Allegro', def:'Parte rápida da aula, com passos saltados; divide-se em petit e grand allegro.'},
  {termo:'Arabesque', def:'Equilíbrio numa perna, com a outra esticada para trás.'},
  {termo:'Attitude', def:'Como a arabesque, mas com o joelho da perna levantada dobrado.'},
  {termo:'Barra', def:'Apoio de madeira preso à parede; também o nome da primeira parte da aula.'},
  {termo:'Coda', def:'Final rápido e brilhante de um pas de deux ou de um ato.'},
  {termo:'Corpo de baile', def:'O grupo de bailarinos que dança em conjunto.'},
  {termo:'Développé', def:'A perna sobe dobrada e se estende devagar no ar.'},
  {termo:'Divertissement', def:'Número de dança que interrompe a história para mostrar virtuosismo.'},
  {termo:'En dehors', def:'Rotação das pernas para fora, a partir do quadril.'},
  {termo:'Épaulement', def:'Leve giro de ombros e cabeça que acompanha as posições e dá vida ao movimento.'},
  {termo:'Fouetté', def:'Giro em que a perna de trabalho "chicoteia" para impulsionar a volta seguinte.'},
  {termo:'Jeté', def:'Movimento lançado; na barra, a perna sai do chão; no centro, salto de uma perna para a outra.'},
  {termo:'Pas de deux', def:'Dança a dois. O grand pas de deux tem entrada, adágio, variações e coda.'},
  {termo:'Pirouette', def:'Giro sobre uma perna, com a outra apoiada na altura do joelho.'},
  {termo:'Plié', def:'Dobra dos joelhos sobre os pés abertos.'},
  {termo:'Port de bras', def:'Movimento dos braços de uma posição para outra.'},
  {termo:'Relevé', def:'Subir na meia-ponta ou na ponta.'},
  {termo:'Repertório', def:'Os balés que as companhias preservam e remontam ao longo do tempo.'},
  {termo:'Tendu', def:'O pé desliza pelo chão até ficar esticado, sem levantar.'},
  {termo:'Tutu', def:'Saia de tule do balé: o romântico é longo, o clássico é curto e armado.'},
  {termo:'Variação', def:'Solo dentro de um balé, geralmente para mostrar a técnica de um bailarino.'}
],

desafioIntro: 'Oito perguntas, algumas com desenhos de posições. Só vale a primeira resposta. Acerte 6 para ganhar a medalha **Olhar de plateia**.',
desafio: [
  {svg:'pe5', q:'Que posição dos pés é esta?', opcoes:['Terceira','Quarta','Quinta','Primeira'], certa:2, explica:'Pés juntos e totalmente cruzados: **quinta posição**.'},
  {svg:'pe2', q:'E esta?', opcoes:['Primeira','Segunda','Quarta','Terceira'], certa:1, explica:'Pés na mesma linha, afastados: **segunda posição**.'},
  {svg:'pe4', q:'Pés cruzados, mas afastados um do outro. Que posição é?', opcoes:['Quarta','Quinta','Segunda','Terceira'], certa:0, explica:'**Quarta posição**: cruzada, com espaço entre os pés.'},
  {svg:'br-haut', q:'Que posição de braços é esta?', opcoes:['Preparatória','Primeira','Segunda','Em cima (en haut)'], certa:3, explica:'Braços arredondados acima da cabeça: **en haut**.'},
  {q:'A bailarina se equilibra numa perna, com a outra esticada para trás. Que posição é essa?', opcoes:['Attitude','Arabesque','Plié','Passé'], certa:1, explica:'**Arabesque**: perna de trás esticada. Com o joelho dobrado, seria attitude.'},
  {q:'Numa aula, depois dos tendus e jetés na barra, a turma vai para o centro e começa por movimentos lentos. Como se chama essa parte lenta?', opcoes:['Allegro','Coda','Adágio','Révérence'], certa:2, explica:'**Adágio**: lento, com equilíbrio e extensão.'},
  {q:'No fim do grand pas de deux de Dom Quixote, a bailarina gira 32 vezes seguidas sobre uma perna. Em que parte isso acontece?', opcoes:['Na entrada','No adágio','Na coda','Na variação masculina'], certa:2, explica:'Os **32 fouettés** fazem parte da **coda**, o final rápido.'},
  {q:'Um tutu longo, até o meio da canela, que dá aspecto etéreo, como em Giselle. Que tipo de tutu é?', opcoes:['Tutu clássico','Tutu romântico','Tutu de prato','Collant'], certa:1, explica:'O **tutu romântico** é longo e leve; o clássico é curto e armado.'}
]
};
