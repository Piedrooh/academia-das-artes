/* Academia das Artes: índice do curso. Sem dependências externas.
   Dados em data/eras.js, data/artes-visuais.js e data/bale.js. */
(function(){
'use strict';
const $ = s => document.querySelector(s);
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  if(attrs) for(const k in attrs){
    const v = attrs[k];
    if(v==null || v===false) continue;
    if(k==='class') el.className = v;
    else if(k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v===true? '' : v);
  }
  for(const k of kids.flat(Infinity)){
    if(k==null || k===false) continue;
    el.append(k.nodeType? k : document.createTextNode(String(k)));
  }
  return el;
}

const TRILHAS = {
  av:{nome:'Artes visuais', curto:'Artes visuais', mods:window.MOD_AV||[], cor:'av',
      desc:'Pintura, escultura, arquitetura, gravura, fotografia e instalação, da Pré-história até hoje, passando por Ásia, África, Américas e Brasil.'},
  bd:{nome:'Balé e dança', curto:'Balé e dança', mods:window.MOD_BD||[], cor:'bd',
      desc:'Das danças rituais e de corte ao balé clássico, moderno e contemporâneo, com as escolas, os coreógrafos e a dança no Brasil.'}
};
const TODOS = [...TRILHAS.av.mods.map(m=>({...m,t:'av'})), ...TRILHAS.bd.mods.map(m=>({...m,t:'bd'}))];
const ERAS = window.ERAS||[];
const eraNome = id => (ERAS.find(e=>e.id===id)||{}).nome || '';
const num = m => String(m.n).padStart(2,'0');
/* módulos já montados (têm página própria) e progresso salvo pela página do módulo */
const PRONTOS = ['av00','av01','av02','av03','av04','av05','av06','av07','av08','av09','av10','av11','av12','av13','av14','av15','av16','av17','av18','av19','av20','av21','av22','av23','av24','av25','av26','av27','av28','av29','bd00','bd01','bd02','bd03','bd04','bd05','bd06','bd07','bd08','bd09','bd10','bd11','bd12','bd13'];
const pronto = m => PRONTOS.includes(m.id);
const linkMod = m => 'modulo.html?m='+m.id;
let PROG = {}; try{ PROG = JSON.parse(localStorage.getItem('aa-prog')||'{}')||{}; }catch(e){}
const ganhou = m => !!(PROG[m.id] && PROG[m.id].medalha);
const codigo = m => (m.t==='av'?'AV':'BD')+' '+num(m);

let ui = {view:'trilhas', filtro:'tudo', busca:''};
try{ const s = JSON.parse(localStorage.getItem('aa-ui')||'{}'); if(s.view) ui.view=s.view; if(s.filtro) ui.filtro=s.filtro; }catch(e){}
const salvar = () => { try{ localStorage.setItem('aa-ui', JSON.stringify({view:ui.view, filtro:ui.filtro})); }catch(e){} };

/* busca sem acento e sem maiúscula */
const norm = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const CAMPOS = [['titulo','título'],['periodo','período'],['resumo','resumo'],['aulas','aulas'],['destaques','obras em destaque'],['glossario','glossário']];
function achou(m, q){
  if(!q) return null;
  const termos = norm(q).split(/\s+/).filter(Boolean);
  const onde = new Set(); const trechos = [];
  for(const t of termos){
    let ok = false;
    for(const [k,rot] of CAMPOS){
      const vals = Array.isArray(m[k])? m[k] : [m[k]];
      for(const v of vals){ if(norm(v).includes(t)){ ok=true; onde.add(rot); if((k==='destaques'||k==='aulas'||k==='glossario') && !trechos.includes(v)) trechos.push(v); } }
    }
    if(!ok) return false;
  }
  return {onde:[...onde], trechos:trechos.slice(0,3)};
}

/* ---------- peças ---------- */
function medalha(m, size){
  const g = ganhou(m), st = g? 'conquistada' : 'ainda não conquistada';
  return h('span',{class:`medal ${m.t} ${size||''}${g?' ganha':''}`, title:`${m.medalha} · ${st}`, 'aria-label':`${m.medalha}, ${st}`},
    h('span',{class:'mn'}, m.n===0?'0':m.n));
}

function card(m, extra){
  const t = TRILHAS[m.t];
  return h('button',{class:`card ${m.t}${m.n===0?' zero':''}${pronto(m)?' pronto':''}`, type:'button', onclick:()=>abrir(m), 'aria-label':`${codigo(m)}: ${m.titulo}. Ver o conteúdo do módulo`},
    h('div',{class:'ctop'},
      h('span',{class:'lvl'}, m.n===0? `${t.curto} · primeiros passos` : `Módulo ${num(m)}`),
      medalha(m)),
    h('span',{class:'per'}, m.periodo),
    h('h3',{}, m.titulo),
    h('p',{}, m.resumo),
    extra && extra.trechos && extra.trechos.length? h('div',{class:'hit'}, h('b',{},'Encontrado em '+extra.onde.join(', ')+': '), extra.trechos.join(' · ')) : null,
    h('div',{class:'foot'},
      h('span',{class:'meta'}, `${m.aulas.length} aulas · ${m.destaques.length} ${m.t==='bd'?'obras e coreografias':'obras'} em destaque`),
      pronto(m)? h('span',{class:'ver disp'}, 'Disponível') : h('span',{class:'ver'}, 'Ver conteúdo'))
  );
}

/* ---------- música da tela inicial: playlist de gravações reais com licença livre ---------- */
const PLAYLIST = (window.PLAYLIST && window.PLAYLIST.length)? window.PLAYLIST : [
  {titulo:'Pachelbel, Cânone em Ré', interp:'Lee Galloway, piano', src:'audio/canon-piano.mp3', credito:'Lee Galloway (leegalloway.com), Wikimedia Commons, CC BY-SA 3.0'}
];
const MUSICA = {titulo: PLAYLIST.map(f=>f.titulo).join(', ')};
let audio = null, tocando = false, faixa = 0;
try{ faixa = Math.min(PLAYLIST.length-1, Math.max(0, parseInt(localStorage.getItem('aa-faixa')||'0',10)||0)); }catch(e){}
if(window.AA) AA.musica.aoPausar = ()=>{ if(tocando) tocar(false); };
let querMusica = false; try{ querMusica = localStorage.getItem('aa-musica')==='1'; }catch(e){}
function carregar(i){
  faixa = (i+PLAYLIST.length)%PLAYLIST.length;
  try{ localStorage.setItem('aa-faixa', String(faixa)); }catch(e){}
  if(!audio){ audio = new Audio(); audio.volume = 0.4; audio.preload = 'auto'; audio.addEventListener('ended', ()=>{ carregar(faixa+1); tocar(true); }); }
  audio.loop = PLAYLIST.length===1;
  audio.src = PLAYLIST[faixa].src;
  marcarBtn();
}
function tocar(liga){
  if(!audio) carregar(faixa);
  if(liga){ if(window.AA && AA.voz.falando) AA.voz.parar(); audio.play().then(()=>{ tocando = true; marcarBtn(); }).catch(()=>{ tocando = false; marcarBtn(); }); }
  else { audio.pause(); tocando = false; marcarBtn(); }
  querMusica = liga; try{ localStorage.setItem('aa-musica', liga?'1':'0'); }catch(e){}
}
function marcarBtn(){
  const b = $('.musica'); if(!b) return;
  b.setAttribute('aria-pressed', tocando?'true':'false');
  b.classList.toggle('on', tocando);
  b.querySelector('.ml').textContent = tocando? 'Pausar música' : 'Tocar música';
  const f = PLAYLIST[faixa]; b.title = f.titulo+' · '+f.interp;
  const n = $('.faixa'); if(n){ n.textContent = tocando? f.titulo+' · '+f.interp : ''; }
  const px = $('.musica-prox'); if(px) px.hidden = !tocando || PLAYLIST.length<2;
}
function botaoMusica(){
  const f = PLAYLIST[faixa];
  return h('span',{class:'musicabox'},
    h('button',{type:'button', class:'btn ghost small musica'+(tocando?' on':''), 'aria-pressed':tocando?'true':'false', title:f.titulo+' · '+f.interp, onclick:()=>tocar(!tocando)},
      h('span',{class:'mi','aria-hidden':'true'}, '\u266A'), h('span',{class:'ml'}, tocando? 'Pausar música' : 'Tocar música')),
    h('button',{type:'button', class:'btn ghost small musica-prox', hidden:!tocando || PLAYLIST.length<2, 'aria-label':'Próxima música', title:'Próxima música', onclick:()=>{ carregar(faixa+1); tocar(true); }}, '\u23ED'),
    h('span',{class:'faixa', 'aria-live':'polite'}, tocando? f.titulo+' · '+f.interp : ''));
}
/* o navegador só deixa tocar som depois de um toque na página: se ela deixou ligada, volta a tocar no primeiro toque */
if(querMusica){
  const primeiro = (e)=>{ document.removeEventListener('pointerdown', primeiro, true); if(!(e.target.closest && e.target.closest('.musica'))) tocar(true); };
  document.addEventListener('pointerdown', primeiro, true);
}

/* ---------- topo ---------- */
function topo(){
  const nAv = TRILHAS.av.mods.length, nBd = TRILHAS.bd.mods.length;
  const aulas = TODOS.reduce((s,m)=>s+m.aulas.length,0);
  const obras = TODOS.reduce((s,m)=>s+m.destaques.length,0);
  const top = h('header',{class:'topbar'},
    h('div',{class:'logo'},
      h('div',{class:'brand'}, 'Academia ', h('span',{},'das Artes')),
      h('div',{class:'sub'}, 'História da arte e do balé'),
      h('div',{class:'amor'}, 'Eu te amo, minha pipinha')),
    h('div',{class:'sp'}),
    h('a',{class:'btn ghost small', href:'#trilhas', onclick:(e)=>{e.preventDefault(); mudar({view:'trilhas'}); document.getElementById('trilhas').scrollIntoView({behavior:'smooth'});}}, 'Índice'),
    h('a',{class:'btn ghost small', href:'#trilhas', onclick:(e)=>{e.preventDefault(); mudar({view:'tempo'}); document.getElementById('trilhas').scrollIntoView({behavior:'smooth'});}}, 'Linha do tempo'),
    h('a',{class:'btn ghost small', href:'galeria.html'}, 'Galeria'),
    h('a',{class:'btn ghost small', href:'passos.html'}, 'Passos de balé'),
    h('a',{class:'btn ghost small', href:'anotacoes.html'}, 'Meu caderno'),
    h('a',{class:'btn ghost small', href:'tv.html'}, 'Ver na TV'),
    window.AA? AA.botaoTV() : null,
    botaoMusica());
  const hero = h('section',{class:'hero'},
    h('figure',{class:'quadro'},
      h('img',{src:'img/camargo-lancret.webp', alt:'Pintura rococó: a bailarina Marie Camargo dança num jardim, de vestido branco bordado de flores, cercada de músicos e convidados', width:1387, height:992}),
      h('figcaption',{}, 'Nicolas Lancret, La Camargo Dançando, c. 1730')),
    h('div',{class:'txt'},
      h('div',{class:'kick'}, `Curso completo · ${nAv+nBd} módulos`),
      h('h1',{}, 'A história da arte, ', h('em',{},'do primeiro traço ao palco')),
      h('p',{}, 'Duas trilhas que caminham juntas numa linha do tempo: as artes visuais, da caverna à arte contemporânea, e o balé e a dança, dos rituais antigos ao contemporâneo. Cada módulo tem aulas de tamanho médio, obras analisadas a fundo, glossário, flashcards e um desafio final que vale uma medalha.'),
      h('div',{class:'crow'},
        h('a',{class:'btn gold big', href:'modulo.html?m=av00'}, 'Começar pelo Módulo 0'),
        h('button',{class:'btn rose big', type:'button', onclick:()=>{mudar({view:'tempo'}); document.getElementById('trilhas').scrollIntoView({behavior:'smooth'});}}, 'Ver a linha do tempo'))),
    h('div',{class:'moldura','aria-hidden':'true'}));
  const nums = h('div',{class:'stats'},
    stat(nAv,'módulos de artes visuais','av'), stat(nBd,'módulos de balé e dança','bd'),
    stat(aulas,'aulas'), stat(obras,'obras e coreografias em destaque'));
  return [top, hero, nums];
}
function stat(n, rot, cls){ return h('div',{class:'stat '+(cls||'')}, h('b',{},n), h('span',{},rot)); }

/* floreio rococó (volutas simétricas) usado entre as seções */
function floreio(){
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg'); svg.setAttribute('viewBox','0 0 240 30'); svg.setAttribute('class','floreio'); svg.setAttribute('aria-hidden','true');
  svg.innerHTML = '<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">'
    + '<path d="M120 15 C 104 3, 86 3, 80 13 C 76 20, 84 25, 90 20 C 94 16, 90 11, 86 13"/>'
    + '<path d="M120 15 C 136 3, 154 3, 160 13 C 164 20, 156 25, 150 20 C 146 16, 150 11, 154 13"/>'
    + '<path d="M80 15 C 60 15, 40 9, 6 15" opacity=".7"/><path d="M160 15 C 180 15, 200 9, 234 15" opacity=".7"/>'
    + '<path d="M120 15 C 112 22, 104 25, 98 24" opacity=".6"/><path d="M120 15 C 128 22, 136 25, 142 24" opacity=".6"/></g>'
    + '<path d="M120 7 L124 15 L120 23 L116 15 Z" fill="#d9a9b3" stroke="currentColor" stroke-width="1"/>'
    + '<circle cx="6" cy="15" r="2" fill="currentColor"/><circle cx="234" cy="15" r="2" fill="currentColor"/>';
  return svg;
}

/* ---------- controles ---------- */
function controles(){
  const tab = (v, rot) => h('button',{type:'button', class:'tab'+(ui.view===v?' on':''), 'aria-pressed':ui.view===v?'true':'false', onclick:()=>mudar({view:v})}, rot);
  const chip = (f, rot) => h('button',{type:'button', class:`chip ${f}`+(ui.filtro===f?' on':''), 'aria-pressed':ui.filtro===f?'true':'false', onclick:()=>mudar({filtro:f})}, rot);
  const busca = h('input',{type:'search', class:'busca', placeholder:'Buscar artista, obra, passo ou termo', 'aria-label':'Buscar no curso', value:ui.busca});
  busca.addEventListener('input', ()=>{ ui.busca = busca.value; desenharLista(); });
  return h('div',{class:'ctrls', id:'trilhas'},
    h('div',{class:'tabs'}, tab('trilhas','Trilhas'), tab('tempo','Linha do tempo')),
    h('div',{class:'chips'}, chip('tudo','Tudo'), chip('av','Artes visuais'), chip('bd','Balé e dança')),
    busca);
}

function mudar(p){
  Object.assign(ui,p); salvar();
  const c = document.getElementById('trilhas');
  if(!c || !listaEl){ render(); return; }
  const foco = document.activeElement && document.activeElement.classList.contains('busca');
  const novo = controles(); c.replaceWith(novo); desenharLista();
  if(foco){ const b=novo.querySelector('.busca'); b.focus(); }
}

/* ---------- listas ---------- */
let listaEl = null;
function desenharLista(){
  if(!listaEl) return;
  listaEl.replaceChildren(ui.view==='tempo'? linhaDoTempo() : trilhas());
}

function trilhas(){
  const frag = document.createDocumentFragment();
  const q = ui.busca.trim();
  let total = 0;
  for(const k of ['av','bd']){
    if(ui.filtro!=='tudo' && ui.filtro!==k) continue;
    const t = TRILHAS[k];
    const mods = t.mods.map(m=>({...m,t:k}));
    const res = mods.map(m=>[m, achou(m,q)]).filter(([,a])=>a!==false);
    total += res.length;
    if(q && !res.length) continue;
    frag.append(
      h('div',{class:'sechead '+k}, floreio(), h('span',{class:'tag'}, k==='av'?'Primeira trilha':'Segunda trilha'), h('h2',{class:'sec'}, t.nome, h('small',{}, `${mods.length} módulos`))),
      q? null : h('p',{class:'secdesc'}, t.desc),
      h('div',{class:'cards'}, res.map(([m,a])=>card(m,a))));
  }
  if(q) frag.prepend(h('p',{class:'found'}, total? `${total} ${total===1?'módulo encontrado':'módulos encontrados'} para "${q}".` : `Nada encontrado para "${q}". Tente outro nome, como Degas, Giselle ou afresco.`));
  return frag;
}

function linhaDoTempo(){
  const wrap = h('div',{class:'tl'});
  const q = ui.busca.trim();
  const zeros = TODOS.filter(m=>m.n===0 && (ui.filtro==='tudo'||ui.filtro===m.t) && achou(m,q)!==false);
  if(zeros.length) wrap.append(h('div',{class:'era zero'},
    h('div',{class:'ehead'}, h('span',{class:'dot'}), h('div',{}, h('h3',{},'Antes de começar'), h('span',{class:'anos'},'os dois módulos de primeiros passos'))),
    h('div',{class:'cols'}, colTempo('av', zeros.filter(m=>m.t==='av')), colTempo('bd', zeros.filter(m=>m.t==='bd')))));
  let algum = zeros.length>0;
  for(const e of ERAS){
    const mods = TODOS.filter(m=>m.eras.includes(e.id) && (ui.filtro==='tudo'||ui.filtro===m.t) && achou(m,q)!==false);
    if(q && !mods.length) continue;
    algum = algum || mods.length>0;
    wrap.append(h('div',{class:'era'},
      h('div',{class:'ehead'}, h('span',{class:'dot'}), h('div',{}, h('h3',{}, e.nome), h('span',{class:'anos'}, e.anos))),
      h('div',{class:'ctx'},
        h('div',{}, h('b',{},'Na história'), e.historia),
        h('div',{}, h('b',{},'Na música'), e.musica)),
      h('div',{class:'cols'+(ui.filtro!=='tudo'?' one':'')}, colTempo('av', mods.filter(m=>m.t==='av'), e.id), colTempo('bd', mods.filter(m=>m.t==='bd'), e.id))));
  }
  if(q && !algum) wrap.append(h('p',{class:'found'}, `Nada encontrado para "${q}".`));
  return wrap;
}
function colTempo(k, mods, eraId){
  if(ui.filtro!=='tudo' && ui.filtro!==k) return null;
  return h('div',{class:'col '+k},
    h('div',{class:'colt'}, TRILHAS[k].nome),
    mods.length? mods.map(m=>{
      const cont = eraId && m.eras.length>1 && m.eras[0]!==eraId;
      return h('button',{type:'button', class:'mini '+k, onclick:()=>abrir(m)},
        medalha(m,'sm'),
        h('span',{class:'mt'}, h('b',{}, m.titulo), h('small',{}, (cont?'continua · ':'')+m.periodo)));
    }) : h('div',{class:'vazio'}, k==='bd'? 'Sem módulo de dança nesta época.' : 'Sem módulo de artes visuais nesta época.'));
}

/* ---------- módulo aberto ---------- */
let ultimoFoco = null;
function abrir(m){
  if(!m) return;
  ultimoFoco = document.activeElement;
  const fechar = ()=>{ box.remove(); document.body.classList.remove('modal'); document.removeEventListener('keydown', tecla); if(ultimoFoco) ultimoFoco.focus(); };
  const tecla = e=>{ if(e.key==='Escape') fechar(); };
  const outra = m.t==='av'? 'bd':'av';
  const mesmaEpoca = TODOS.filter(x=>x.t===outra && x.n>0 && x.eras.some(e=>m.eras.includes(e)));
  const t = TRILHAS[m.t];
  const box = h('div',{class:'setbox', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'mt-'+m.id, onclick:e=>{ if(e.target===box) fechar(); }},
    h('div',{class:'in '+m.t},
      h('div',{class:'mhead'},
        medalha(m,'lg'),
        h('div',{class:'mh'},
          h('span',{class:'lvl'}, `${t.nome} · ${m.n===0?'primeiros passos':'Módulo '+num(m)}`),
          h('h2',{id:'mt-'+m.id}, m.titulo),
          h('span',{class:'per'}, m.periodo + (m.eras.length? ' · '+m.eras.map(eraNome).join(', ') : ''))),
        h('button',{type:'button', class:'x', 'aria-label':'Fechar', onclick:fechar}, '×')),
      h('p',{class:'lead'}, m.resumo),
      h('div',{class:'grid2'},
        h('section',{},
          h('h4',{}, 'Aulas'),
          h('ol',{class:'aulas'}, m.aulas.map(a=>h('li',{},a)))),
        h('section',{},
          h('h4',{}, m.t==='bd'?'Obras e coreografias em destaque':'Obras em destaque'),
          h('ul',{class:'obras'}, m.destaques.map(d=>h('li',{},d))),
          pronto(m)? null : h('p',{class:'mais'}, 'O módulo completo terá de 10 a 20 '+(m.t==='bd'?'obras e coreografias':'obras')+' analisadas, com '+(m.t==='bd'?'trechos de apresentações em vídeo.':'imagens de acervos abertos de museus.')))),
      h('section',{class:'pratica'},
        h('div',{}, h('h4',{},'Leitura guiada'), h('p',{}, m.leitura)),
        h('div',{}, h('h4',{},'Glossário e flashcards'), h('div',{class:'gl'}, m.glossario.map(g=>h('span',{},g)))),
        h('div',{}, h('h4',{},'Desafio final'), h('p',{}, m.t==='bd'
          ? 'Assistir a trechos de coreografias que não apareceram nas aulas e dizer a época, a escola e o coreógrafo. Acertando, ganha a '+m.medalha+'.'
          : 'Ver obras que não apareceram nas aulas e dizer a época, o estilo e o artista. Acertando, ganha a '+m.medalha+'.'))),
      mesmaEpoca.length? h('section',{class:'cruza'},
        h('h4',{}, 'Na mesma época, na trilha de '+TRILHAS[outra].nome.toLowerCase()),
        h('div',{class:'cz'}, mesmaEpoca.map(x=>h('button',{type:'button', class:'mini '+x.t, onclick:()=>{ fechar(); abrir(x); }}, medalha(x,'sm'), h('span',{class:'mt'}, h('b',{},x.titulo), h('small',{},x.periodo)))))) : null,
      pronto(m)
        ? h('div',{class:'mfoot'}, h('span',{class:'breve'}, ganhou(m)? 'Medalha conquistada. Pode rever quando quiser.' : 'Módulo disponível'), h('a',{class:'btn gold', href:linkMod(m)}, ganhou(m)? 'Rever o módulo' : 'Abrir módulo'))
        : h('div',{class:'mfoot'}, h('span',{class:'breve'}, 'Este módulo ainda vai ser montado'), h('button',{type:'button', class:'btn gold', onclick:fechar}, 'Voltar ao índice'))
    ));
  document.body.append(box); document.body.classList.add('modal');
  document.addEventListener('keydown', tecla);
  box.querySelector('.x').focus();
}

/* ---------- rodapé ---------- */
function medalhas(){
  return h('section',{class:'galeria'},
    h('div',{class:'sechead'}, floreio(), h('span',{class:'tag'}, 'suas conquistas'), h('h2',{class:'sec'}, 'Galeria de medalhas', h('small',{}, `${TODOS.filter(ganhou).length} de ${TODOS.length}`))),
    h('div',{class:'rowm'}, TODOS.map(m=>h('button',{type:'button', class:'mbtn', title:`${m.medalha} · ${m.titulo}`, 'aria-label':`${m.medalha}, ${m.titulo}`, onclick:()=>abrir(m)}, medalha(m,'sm')))));
}
function como(){
  return h('div',{class:'howto'},
    h('h3',{}, 'Como cada módulo funciona'),
    h('ol',{},
      h('li',{}, h('b',{},'Aulas em capítulos. '), 'Cada módulo tem de 5 a 7 aulas de tamanho médio, que dá para fazer uma por vez.'),
      h('li',{}, h('b',{},'Obras analisadas a fundo. '), 'De 10 a 20 obras ou coreografias por módulo, com imagem ou vídeo, contexto e detalhes para observar.'),
      h('li',{}, h('b',{},'Leitura guiada. '), 'Do mesmo jeito que o Champion Academy pergunta qual a jogada, aqui a pergunta é sobre a obra: onde o olho bate primeiro, que técnica é, de que época parece. No balé: que passo é, que escola, que época. Cada resposta vem com dica e explicação.'),
      h('li',{}, h('b',{},'Glossário e flashcards. '), 'Os termos de cada aula viram cartões de revisão.'),
      h('li',{}, h('b',{},'Desafio final. '), 'Obras e coreografias novas para reconhecer. Acertou, ganha a medalha do módulo.')));
}
function nota(){
  return h('div',{class:'note'}, 'Os 44 módulos estão disponíveis, 30 de artes visuais e 14 de balé e dança. As imagens vêm de acervos abertos, em domínio público ou com licença livre, e cada ficha de obra traz o crédito. Os vídeos abrem a busca no YouTube. Pintura do topo: La Camargo Dançando, de Nicolas Lancret, c. 1730, National Gallery of Art, Washington (domínio público). Músicas da tela inicial (gravações convertidas para MP3): '+PLAYLIST.map(f=>f.titulo+', '+f.interp+' ('+f.credito+')').join('; ')+'.');
}

/* ---------- tela ---------- */
function render(){
  const app = $('#app');
  const busca = document.activeElement && document.activeElement.classList.contains('busca');
  app.replaceChildren();
  listaEl = h('div',{class:'lista'});
  app.append(h('div',{class:'wrap'}, ...topo(), controles(), listaEl, medalhas(), como(), nota()));
  desenharLista();
  if(busca){ const b=$('.busca'); b.focus(); b.setSelectionRange(b.value.length,b.value.length); }
}
render();
})();
