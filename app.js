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
  for(const k of kids.flat()){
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
  return h('span',{class:`medal ${m.t} ${size||''}`, title:`${m.medalha} · ainda não conquistada`, 'aria-label':`${m.medalha}, ainda não conquistada`},
    h('span',{class:'mn'}, m.n===0?'0':m.n));
}

function card(m, extra){
  const t = TRILHAS[m.t];
  return h('button',{class:`card ${m.t}${m.n===0?' zero':''}`, type:'button', onclick:()=>abrir(m), 'aria-label':`${codigo(m)}: ${m.titulo}. Ver o conteúdo do módulo`},
    h('div',{class:'ctop'},
      h('span',{class:'lvl'}, m.n===0? `${t.curto} · primeiros passos` : `Módulo ${num(m)}`),
      medalha(m)),
    h('span',{class:'per'}, m.periodo),
    h('h3',{}, m.titulo),
    h('p',{}, m.resumo),
    extra && extra.trechos && extra.trechos.length? h('div',{class:'hit'}, h('b',{},'Encontrado em '+extra.onde.join(', ')+': '), extra.trechos.join(' · ')) : null,
    h('div',{class:'foot'},
      h('span',{class:'meta'}, `${m.aulas.length} aulas · ${m.destaques.length} ${m.t==='bd'?'obras e coreografias':'obras'} em destaque`),
      h('span',{class:'ver'}, 'Ver conteúdo'))
  );
}

/* ---------- topo ---------- */
function topo(){
  const nAv = TRILHAS.av.mods.length, nBd = TRILHAS.bd.mods.length;
  const aulas = TODOS.reduce((s,m)=>s+m.aulas.length,0);
  const obras = TODOS.reduce((s,m)=>s+m.destaques.length,0);
  const top = h('header',{class:'topbar'},
    h('div',{class:'logo'},
      h('div',{class:'brand'}, 'Academia ', h('span',{},'das Artes')),
      h('div',{class:'sub'}, 'História da arte e do balé')),
    h('div',{class:'sp'}),
    h('a',{class:'btn ghost small', href:'#trilhas', onclick:(e)=>{e.preventDefault(); mudar({view:'trilhas'}); document.getElementById('trilhas').scrollIntoView({behavior:'smooth'});}}, 'Índice'),
    h('a',{class:'btn ghost small', href:'#trilhas', onclick:(e)=>{e.preventDefault(); mudar({view:'tempo'}); document.getElementById('trilhas').scrollIntoView({behavior:'smooth'});}}, 'Linha do tempo'));
  const hero = h('section',{class:'hero'},
    h('div',{class:'txt'},
      h('div',{class:'kick'}, `Curso completo · ${nAv+nBd} módulos`),
      h('h1',{}, 'A história da arte, ', h('em',{},'do primeiro traço ao palco')),
      h('p',{}, 'Duas trilhas que caminham juntas numa linha do tempo: as artes visuais, da caverna à arte contemporânea, e o balé e a dança, dos rituais antigos ao contemporâneo. Cada módulo tem aulas de tamanho médio, obras analisadas a fundo, glossário, flashcards e um desafio final que vale uma medalha.'),
      h('div',{class:'crow'},
        h('button',{class:'btn gold big', type:'button', onclick:()=>abrir(TODOS.find(m=>m.id==='av00'))}, 'Começar pelo Módulo 0'),
        h('button',{class:'btn rose big', type:'button', onclick:()=>{mudar({view:'tempo'}); document.getElementById('trilhas').scrollIntoView({behavior:'smooth'});}}, 'Ver a linha do tempo'))),
    h('div',{class:'art','aria-hidden':'true'}, arte()));
  const nums = h('div',{class:'stats'},
    stat(nAv,'módulos de artes visuais','av'), stat(nBd,'módulos de balé e dança','bd'),
    stat(aulas,'aulas'), stat(obras,'obras e coreografias em destaque'));
  return [top, hero, nums];
}
function stat(n, rot, cls){ return h('div',{class:'stat '+(cls||'')}, h('b',{},n), h('span',{},rot)); }

/* moldura dourada com arco clássico e a linha de uma bailarina em arabesque */
function arte(){
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg'); svg.setAttribute('viewBox','0 0 320 300'); svg.setAttribute('class','artsvg');
  svg.innerHTML = `
  <defs>
    <linearGradient id="g-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#e2b23f"/><stop offset="1" stop-color="#9c6d12"/></linearGradient>
    <linearGradient id="g-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f7a"/><stop offset="1" stop-color="#6b4fd1"/></linearGradient>
    <linearGradient id="g-rosa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd1e4"/><stop offset="1" stop-color="#ff8fbf"/></linearGradient>
  </defs>
  <rect x="34" y="22" width="190" height="236" rx="4" fill="url(#g-ouro)"/>
  <rect x="48" y="36" width="162" height="208" fill="url(#g-ceu)"/>
  <circle cx="129" cy="112" r="30" fill="#ffd36b" opacity=".92"/>
  <path d="M70 244 V150 A59 59 0 0 1 188 150 V244" fill="none" stroke="#f6e3b0" stroke-width="5"/>
  <path d="M86 244 V156 A43 43 0 0 1 172 156 V244" fill="none" stroke="#f6e3b0" stroke-width="2" opacity=".6"/>
  <rect x="48" y="226" width="162" height="18" fill="#1b1f63" opacity=".55"/>
  <g stroke="#f6e3b0" stroke-width="3" opacity=".9"><line x1="62" y1="244" x2="62" y2="160"/><line x1="196" y1="244" x2="196" y2="160"/></g>
  <path d="M8 286 C 70 250, 120 300, 182 262 S 288 214, 312 246" fill="none" stroke="url(#g-rosa)" stroke-width="5" stroke-linecap="round"/>
  <g fill="none" stroke="url(#g-rosa)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="262" cy="72" r="11" fill="#ffd1e4" stroke="none"/>
    <path d="M262 84 L258 132"/>
    <path d="M260 96 C 240 86, 226 70, 222 56"/>
    <path d="M261 96 C 280 90, 298 80, 308 70"/>
    <path d="M258 132 L 256 196"/>
    <path d="M258 132 C 278 128, 296 120, 312 104"/>
  </g>
  <path d="M236 138 Q 258 120 284 134 Q 262 150 236 138 Z" fill="#ffd1e4" opacity=".85"/>`;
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
      h('h2',{class:'sec '+k}, h('span',{class:'tag'}, k==='av'?'Trilha 1':'Trilha 2'), t.nome, h('small',{}, `${mods.length} módulos`)),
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
          h('p',{class:'mais'}, 'O módulo completo terá de 10 a 20 '+(m.t==='bd'?'obras e coreografias':'obras')+' analisadas, com '+(m.t==='bd'?'trechos de apresentações em vídeo.':'imagens de acervos abertos de museus.')))),
      h('section',{class:'pratica'},
        h('div',{}, h('h4',{},'Leitura guiada'), h('p',{}, m.leitura)),
        h('div',{}, h('h4',{},'Glossário e flashcards'), h('div',{class:'gl'}, m.glossario.map(g=>h('span',{},g))), h('p',{class:'mais'},'Mais termos entram com as aulas.')),
        h('div',{}, h('h4',{},'Desafio final'), h('p',{}, m.t==='bd'
          ? 'Assistir a trechos de coreografias que não apareceram nas aulas e dizer a época, a escola e o coreógrafo. Acertando, ganha a '+m.medalha+'.'
          : 'Ver obras que não apareceram nas aulas e dizer a época, o estilo e o artista. Acertando, ganha a '+m.medalha+'.'))),
      mesmaEpoca.length? h('section',{class:'cruza'},
        h('h4',{}, 'Na mesma época, na trilha de '+TRILHAS[outra].nome.toLowerCase()),
        h('div',{class:'cz'}, mesmaEpoca.map(x=>h('button',{type:'button', class:'mini '+x.t, onclick:()=>{ fechar(); abrir(x); }}, medalha(x,'sm'), h('span',{class:'mt'}, h('b',{},x.titulo), h('small',{},x.periodo)))))) : null,
      h('div',{class:'mfoot'}, h('span',{class:'breve'}, 'Este módulo ainda vai ser montado'), h('button',{type:'button', class:'btn gold', onclick:fechar}, 'Voltar ao índice'))
    ));
  document.body.append(box); document.body.classList.add('modal');
  document.addEventListener('keydown', tecla);
  box.querySelector('.x').focus();
}

/* ---------- rodapé ---------- */
function medalhas(){
  return h('section',{class:'galeria'},
    h('h2',{class:'sec'}, 'Galeria de medalhas', h('small',{}, `0 de ${TODOS.length}`)),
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
  return h('div',{class:'note'}, 'Índice do curso, versão 1. Os módulos ainda vão ser montados, um de cada vez. As imagens virão de acervos abertos de museus, em domínio público, como o Metropolitan Museum, o Rijksmuseum, a National Gallery of Art e o Art Institute of Chicago. Os trechos de balé virão de vídeos publicados pelas próprias companhias.');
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
