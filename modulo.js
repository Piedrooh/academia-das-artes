/* Academia das Artes: página de um módulo (aulas, obras, leitura guiada, glossário,
   flashcards e desafio final). Dados em data/mod-<id>.js; progresso no localStorage. */
(function(){
'use strict';
const $ = s => document.querySelector(s);
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  if(attrs) for(const k in attrs){
    const v = attrs[k];
    if(v==null || v===false) continue;
    if(k==='class') el.className = v;
    else if(k==='html') el.innerHTML = v;
    else if(k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v===true? '' : v);
  }
  for(const k of kids.flat(Infinity)){
    if(k==null || k===false) continue;
    el.append(k.nodeType? k : document.createTextNode(String(k)));
  }
  return el;
}
/* texto do próprio curso: escapa tudo e só depois aplica *itálico* e **negrito** */
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
const P = (tag, txt, cls) => h(tag, {class:cls||null, html:fmt(txt)});

const ID = new URLSearchParams(location.search).get('m') || '';
const DADOS = (window.MODULOS||{})[ID];
const META = [...(window.MOD_AV||[]).map(m=>({...m,t:'av'})), ...(window.MOD_BD||[]).map(m=>({...m,t:'bd'}))].find(m=>m.id===ID);
const app = $('#app');

if(!DADOS || !META){
  app.append(h('div',{class:'wrap'}, h('div',{class:'howto'}, h('h3',{},'Este módulo ainda não está pronto'), h('p',{style:'text-align:center'}, h('a',{class:'btn gold',href:'./'},'Voltar ao índice')))));
  return;
}
document.title = META.titulo + ' · Academia das Artes';
const TR = META.t;                    // 'av' ou 'bd'
const OBRA = DADOS.obras || {};

/* ---------- progresso ---------- */
function lerProg(){ try{ return JSON.parse(localStorage.getItem('aa-prog')||'{}'); }catch(e){ return {}; } }
function salvarProg(p){ try{ localStorage.setItem('aa-prog', JSON.stringify(p)); }catch(e){} }
function meu(){ const p=lerProg(); p[ID]=p[ID]||{aulas:[],leituras:[],cards:{}}; p[ID].aulas=p[ID].aulas||[]; p[ID].leituras=p[ID].leituras||[]; p[ID].cards=p[ID].cards||{}; return p; }
function marcar(campo, i){ const p=meu(); if(!p[ID][campo].includes(i)){ p[ID][campo].push(i); salvarProg(p);} }

/* ---------- peças ---------- */
function medalha(size){
  const p = meu()[ID];
  return h('span',{class:`medal ${TR} ${size||''}${p.medalha?' ganha':''}`, title: META.medalha + (p.medalha?' · conquistada':' · ainda não conquistada')}, h('span',{class:'mn'}, META.n));
}
function figura(key, opts){
  const o = OBRA[key]; if(!o) return null;
  opts = opts || {};
  const fig = h('figure',{class:'obra'+(opts.cls?' '+opts.cls:'')},
    h('button',{type:'button', class:'zoom', 'aria-label':'Ampliar '+o.titulo, onclick:()=>ampliar(key)},
      h('img',{src:'img/obras/'+o.img, alt:o.alt||o.titulo, loading:'lazy'})),
    opts.semLegenda? null : h('figcaption',{},
      h('b',{}, o.titulo), o.autor? ', '+o.autor : '', o.data? ', '+o.data : '',
      opts.link===false? null : h('a',{href:'#obra-'+key, class:'ficha'}, ' Ver a ficha')));
  return fig;
}
function ampliar(key){
  const o = OBRA[key];
  const fechar = ()=>{ box.remove(); document.removeEventListener('keydown',tecla); };
  const tecla = e=>{ if(e.key==='Escape') fechar(); };
  const box = h('div',{class:'lightbox', role:'dialog', 'aria-modal':'true', 'aria-label':o.titulo, onclick:fechar},
    h('img',{src:'img/obras/'+o.img, alt:o.alt||o.titulo}),
    h('div',{class:'lbcap'}, o.titulo + (o.autor?' · '+o.autor:'') + (o.data?' · '+o.data:'')),
    h('button',{type:'button', class:'x', 'aria-label':'Fechar'}, '×'));
  document.body.append(box); document.addEventListener('keydown',tecla);
}
function video(b){
  const url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(b.busca);
  return h('div',{class:'video'},
    h('span',{class:'vi','aria-hidden':'true'}, '▶'),
    h('div',{}, h('b',{}, b.titulo), b.x? P('p', b.x) : null,
      h('a',{href:url, target:'_blank', rel:'noopener noreferrer'}, 'Assistir no YouTube')));
}
function bloco(b){
  switch(b.t){
    case 'h': return P('h3', b.x, 'sub');
    case 'p': return P('p', b.x);
    case 'img': return figura(b.obra, {cls:b.lado||''});
    case 'obs': return h('aside',{class:'caixa obs'}, h('span',{class:'ct'}, b.titulo||'Para observar'), P('p', b.x));
    case 'cur': return h('aside',{class:'caixa cur'}, h('span',{class:'ct'}, b.titulo||'Curiosidade'), P('p', b.x));
    case 'lista': return h('ul',{class:'lista'}, b.itens.map(i=>P('li', i)));
    case 'video': return video(b);
    case 'svg': return h('figure',{class:'diagrama', html:(window.DIAGRAMAS||{})[b.id]||''}, b.leg? P('figcaption', b.leg) : null);
    case 'termos': return h('dl',{class:'termos'}, b.itens.map(([t,d])=>[h('dt',{},t), P('dd', d)]));
    default: return null;
  }
}

/* pergunta com alternativas; cb(acertou) chamado na primeira resposta certa */
function pergunta(q, cb){
  const box = h('div',{class:'quiz'});
  const fb = h('div',{class:'fb', 'aria-live':'polite'});
  let tentou = 0;
  const ops = h('div',{class:'ops'}, q.opcoes.map((op,i)=>h('button',{type:'button', class:'op', onclick:e=>{
    if(box.classList.contains('feito')) return;
    tentou++;
    if(i===q.certa){
      e.currentTarget.classList.add('ok'); box.classList.add('feito');
      fb.replaceChildren(h('b',{}, tentou===1?'Isso! ':'Agora sim. '), h('span',{html:fmt(q.explica||'')}));
      fb.className='fb ok'; if(cb) cb(tentou===1);
    } else {
      e.currentTarget.classList.add('no'); e.currentTarget.disabled=true;
      fb.replaceChildren(h('b',{}, 'Ainda não. '), h('span',{html:fmt(q.dica || 'Tente outra alternativa.')}));
      fb.className='fb no';
    }
  }}, op)));
  box.append(P('p', q.q, 'qq'), ops, fb);
  return box;
}

/* ---------- cabeçalho e abas ---------- */
const ABAS = [['aulas','Aulas'],['obras','Obras'],['leitura','Leitura guiada'],['glossario','Glossário'],['flashcards','Flashcards'],['desafio','Desafio']];
function topo(aba){
  const p = meu()[ID];
  const nA = DADOS.aulas.length, lidas = p.aulas.length;
  return [
    h('header',{class:'topbar'},
      h('a',{class:'logo', href:'./'}, h('div',{class:'brand'}, 'Academia ', h('span',{},'das Artes')), h('div',{class:'sub'}, 'História da arte e do balé')),
      h('div',{class:'sp'}),
      h('a',{class:'btn ghost small', href:'anotacoes.html'}, 'Meu caderno'),
      window.AA? AA.botaoTV() : null,
      h('a',{class:'btn ghost small', href:'./'}, '← Índice')),
    h('section',{class:'mhero '+TR},
      medalha('lg'),
      h('div',{class:'mht'},
        h('span',{class:'lvl'}, `${TR==='av'?'Artes visuais':'Balé e dança'} · ${META.n===0?'primeiros passos':'Módulo '+String(META.n).padStart(2,'0')}`),
        h('h1',{}, META.titulo),
        h('span',{class:'per'}, META.periodo),
        h('div',{class:'prog'}, h('div',{class:'bar'}, h('i',{style:`width:${Math.round(100*lidas/nA)}%`})), h('span',{}, `${lidas} de ${nA} aulas lidas`, p.medalha? ' · medalha conquistada' : '')))),
    h('nav',{class:'mtabs', 'aria-label':'Partes do módulo'}, ABAS.map(([k,r])=>h('a',{href:'#'+k, class:'mtab'+(aba===k?' on':''), 'aria-current':aba===k?'page':null}, r)))
  ];
}

/* ---------- telas ---------- */
function telaAulas(){
  const p = meu()[ID];
  return h('div',{class:'mbody'},
    DADOS.intro? P('p', DADOS.intro, 'mintro') : null,
    h('ol',{class:'listaulas'}, DADOS.aulas.map((a,i)=>h('li',{},
      h('a',{href:'#aula-'+(i+1), class:'aitem'+(p.aulas.includes(i)?' lida':'')},
        h('span',{class:'an'}, i+1),
        h('span',{class:'at'}, h('b',{}, a.titulo), a.resumo? h('small',{}, a.resumo) : null),
        h('span',{class:'ast'}, p.aulas.includes(i)? '✓ lida' : 'Ler'))))),
    h('div',{class:'mnext'}, h('a',{class:'btn gold', href:'#aula-1'}, p.aulas.length? 'Continuar' : 'Começar a primeira aula')));
}
function telaAula(n){
  const i = n-1, a = DADOS.aulas[i];
  if(!a) return telaAulas();
  const ant = i>0? h('a',{class:'btn ghost', href:'#aula-'+i}, '← Aula anterior') : h('a',{class:'btn ghost', href:'#aulas'}, '← Todas as aulas');
  const prox = i<DADOS.aulas.length-1
    ? h('a',{class:'btn gold', href:'#aula-'+(n+1), onclick:()=>marcar('aulas',i)}, 'Próxima aula →')
    : h('a',{class:'btn gold', href:'#leitura', onclick:()=>marcar('aulas',i)}, 'Ir para a leitura guiada →');
  const art = h('article',{class:'mbody aula'},
    h('div',{class:'akick'}, `Aula ${n} de ${DADOS.aulas.length}`),
    h('h2',{class:'atit'}, a.titulo),
    barraOuvir(n),
    a.blocos.map(bloco),
    a.pergunta? h('section',{class:'fixar'}, h('h3',{class:'sub'}, 'Para fixar'), pergunta(a.pergunta, ()=>marcar('aulas',i))) : null,
    h('div',{class:'anav'}, ant, prox));
  if(sessionStorage.getItem('aa-continuar')===String(n)){ sessionStorage.removeItem('aa-continuar'); setTimeout(()=>lerAula(n, art), 700); }
  return art;
}

/* ---------- ouvir a aula (voz do aparelho) ---------- */
const VOZ = window.AA && AA.voz;
let lendoAula = 0;
function trechosDaAula(art){
  const sel = '.atit, :scope > p, :scope > h3.sub, :scope > ul.lista > li, :scope > dl.termos > dt, :scope > dl.termos > dd, :scope > aside .ct, :scope > aside p, :scope > .video b, :scope > figure figcaption';
  return [...art.querySelectorAll(sel)].map(el=>({el, txt: el.matches('dt')? el.textContent+'.' : el.textContent.replace(/\s*Ver a ficha\s*$/,'')}));
}
/* narração gravada (voz Dora, Kokoro): data/narracao.js traz, por aula, o início de cada trecho em segundos */
const NARR = window.NARRACAO || {};
let narr = null;
function temNarracao(n){ return !!NARR[ID+'-'+n]; }
function urlNarr(n){ return 'audio/aulas/'+ID+'-'+n+'.mp3'; }
// guarda o áudio no aparelho, para ouvir de novo sem internet
async function guardarNarr(urls, aoAvancar){
  if(!('caches' in window)) return false;
  try{
    const c = await caches.open('aa-narracao'); let feitos = 0;
    for(const u of urls){
      if(!(await c.match(u))){ const r = await fetch(u); if(r.ok) await c.put(u, r); }
      feitos++; if(aoAvancar) aoAvancar(feitos, urls.length);
    }
    return true;
  }catch(e){ return false; }
}
function narrar(n, art){
  const marcas = NARR[ID+'-'+n];
  const els = trechosDaAula(art).map(t=>t.el);
  if(window.AA){ AA.musica.pausar(); if(AA.voz) AA.voz.parar(true); }
  if(narr){ narr.pause(); }
  narr = new Audio(urlNarr(n));
  guardarNarr([urlNarr(n)]);
  narr.preload = 'auto';
  lendoAula = n;
  let atual = -1;
  narr.addEventListener('timeupdate', ()=>{
    let k = 0; while(k+1 < marcas.length && marcas[k+1] <= narr.currentTime+0.05) k++;
    if(k!==atual && els[k]){ els.forEach(e=>e.classList.remove('lendo')); els[k].classList.add('lendo'); try{ els[k].scrollIntoView({block:'center', behavior:'smooth'}); }catch(e){} atual=k; }
  });
  narr.addEventListener('play', ()=>estadoNarr());
  narr.addEventListener('pause', ()=>estadoNarr());
  narr.addEventListener('ended', ()=>{ els.forEach(e=>e.classList.remove('lendo')); narr=null; lendoAula=0; estadoNarr(); fimDaAula(n); });
  narr.play().catch(()=>{ narr=null; lendoAula=0; estadoNarr(); });
  estadoNarr();
}
let estadoNarr = ()=>{};
function pararNarr(){ if(narr){ narr.pause(); narr=null; } lendoAula=0; document.querySelectorAll('.lendo').forEach(e=>e.classList.remove('lendo')); estadoNarr(); }
function fimDaAula(n){
  const i = n-1;
  marcar('aulas', i);
  if(!(window.AA && AA.tv.auto)) return;
  if(i < DADOS.aulas.length-1){ sessionStorage.setItem('aa-continuar', String(n+1)); location.hash = 'aula-'+(n+1); }
  else { const fimEl = $('.ouvir .ofim'); if(fimEl) fimEl.textContent = 'Fim das aulas deste módulo. Que tal a leitura guiada?'; }
}
function lerAula(n, art){
  art = art || $('article.aula');
  if(!art) return;
  if(temNarracao(n)) return narrar(n, art);
  if(!VOZ || !VOZ.ok) return;
  lendoAula = n;
  VOZ.ler(trechosDaAula(art), {fim: ()=>{ lendoAula = 0; fimDaAula(n); }});
}
function barraOuvir(n){
  const gravada = temNarracao(n);
  if(!gravada && (!VOZ || !VOZ.ok)) return null;
  const bt = h('button',{type:'button', class:'btn rose small btn-ouvir'});
  const st = h('button',{type:'button', class:'btn ghost small', hidden:true}, 'Parar');
  const auto = h('input',{type:'checkbox', id:'auto-aula'}); auto.checked = AA.tv.auto;
  auto.addEventListener('change', ()=>{ AA.tv.auto = auto.checked; });
  const fim = h('span',{class:'ofim', 'aria-live':'polite'});
  function estado(){
    if(gravada){
      const ativa = !!narr && lendoAula===n;
      bt.textContent = !ativa? '\u25B6 Ouvir a aula' : (narr.paused? '\u25B6 Continuar' : '\u275A\u275A Pausar');
      st.hidden = !ativa; return;
    }
    const ativa = VOZ.falando && lendoAula===n;
    bt.textContent = !ativa? '\u25B6 Ouvir a aula' : (VOZ.pausada? '\u25B6 Continuar' : '\u275A\u275A Pausar');
    st.hidden = !ativa;
  }
  bt.addEventListener('click', ()=>{
    if(gravada){ if(narr && lendoAula===n){ narr.paused? narr.play() : narr.pause(); } else { fim.textContent=''; lerAula(n); } estado(); return; }
    if(VOZ.falando && lendoAula===n){ VOZ.pausada? VOZ.continuar() : VOZ.pausar(); }
    else { fim.textContent=''; lerAula(n); }
    estado();
  });
  st.addEventListener('click', ()=>{ if(gravada) pararNarr(); else { VOZ.parar(); lendoAula=0; } estado(); });
  if(gravada) estadoNarr = estado; else { VOZ.aoMudar(estado); }
  estado();
  const vs = gravada? [] : VOZ.vozesDo('pt');
  let sel = null;
  if(vs.length>1){
    const atual = VOZ.vozAtual('pt-BR');
    sel = h('select',{class:'ovoz', 'aria-label':'Escolher a voz'}, vs.map(v=>{ const o=h('option',{value:v.name}, v.name.replace(/^(Microsoft|Google)\s*/,'').replace(/\s*\(.*\)$/,'').slice(0,40)); if(v.name===atual) o.selected=true; return o; }));
    sel.addEventListener('change', ()=>VOZ.definirVoz('pt', sel.value));
  }
  let guardar = null;
  if(gravada && 'caches' in window){
    const urls = DADOS.aulas.map((a,i)=>i+1).filter(temNarracao).map(urlNarr);
    guardar = h('button',{type:'button', class:'oguardar'}, 'Guardar o áudio do módulo para ouvir sem internet');
    guardar.addEventListener('click', async ()=>{
      guardar.disabled = true;
      const ok = await guardarNarr(urls, (f,t)=>{ guardar.textContent = 'Guardando o áudio: '+f+' de '+t+'…'; });
      guardar.textContent = ok? 'Áudio do módulo guardado neste aparelho' : 'Não deu para guardar agora. Tente com internet.';
      if(!ok) guardar.disabled = false;
    });
  }
  return h('div',{class:'ouvir'}, bt, st,
    h('label',{class:'oauto', for:'auto-aula'}, auto, ' Continuar para a próxima aula'),
    sel, fim, guardar);
}

function telaObras(){
  const keys = DADOS.ordemObras || Object.keys(OBRA).filter(k=>!OBRA[k].desafio);
  return h('div',{class:'mbody'},
    P('p', TR==='av'? 'As obras centrais do módulo. Toque numa imagem para ampliar, ou em **Ver a ficha** para ler a análise.' : 'As imagens e obras centrais do módulo. Toque numa imagem para ampliar, ou em **Ver a ficha** para ler a análise.', 'mintro'),
    h('div',{class:'galeria-obras'}, keys.map(k=>figura(k))));
}
function botaoFav(o){
  const LS = window.AA && AA.ls; if(!LS) return null;
  const on = () => new Set(LS.get('aa-fav', [])).has(o.img);
  const b = h('button',{type:'button', class:'btn ghost small ofav'});
  const pinta = () => { const v=on(); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v?'true':'false'); b.textContent = v? '\u2665 Nas favoritas' : '\u2661 Guardar nas favoritas'; };
  b.addEventListener('click', ()=>{ const f=new Set(LS.get('aa-fav', [])); f.has(o.img)? f.delete(o.img) : f.add(o.img); LS.set('aa-fav',[...f]); pinta(); });
  pinta();
  return h('div',{class:'ofavrow'}, b, h('a',{href:'galeria.html', class:'ofavlink'}, 'Ver a galeria'));
}
function telaObra(key){
  const o = OBRA[key]; if(!o) return telaObras();
  return h('article',{class:'mbody fichaobra'},
    h('a',{href:'#obras', class:'voltar'}, '← Todas as obras'),
    h('div',{class:'fo'},
      figura(key,{semLegenda:true}),
      h('div',{class:'fotxt'},
        h('h2',{class:'atit'}, o.titulo),
        botaoFav(o),
        h('dl',{class:'dados'},
          o.autor? [h('dt',{},'Autoria'), h('dd',{}, o.autor)] : null,
          o.data? [h('dt',{},'Data'), h('dd',{}, o.data)] : null,
          o.tecnica? [h('dt',{},'Técnica'), h('dd',{}, o.tecnica)] : null,
          o.local? [h('dt',{},'Onde está'), h('dd',{}, o.local)] : null),
        (o.texto||[]).map(t=>P('p',t)),
        o.observar? h('aside',{class:'caixa obs'}, h('span',{class:'ct'}, 'O que observar'), h('ul',{class:'lista'}, o.observar.map(t=>P('li',t)))) : null,
        o.credito? h('p',{class:'credito'}, 'Imagem: ' + o.credito) : null)));
}
function telaLeituras(){
  const p = meu()[ID];
  return h('div',{class:'mbody'},
    P('p', DADOS.leituraIntro || 'Aqui você treina o olhar, passo a passo. Cada pergunta tem dica se errar e explicação quando acertar.', 'mintro'),
    h('div',{class:'cardsl'}, DADOS.leitura.map((l,i)=>h('a',{href:'#leitura-'+(i+1), class:'lcard'+(p.leituras.includes(i)?' feita':'')},
      l.obra? h('img',{src:'img/obras/'+OBRA[l.obra].img, alt:'', loading:'lazy'}) : (l.svg? h('div',{class:'lsvg', html:(window.DIAGRAMAS||{})[l.svg]||''}) : null),
      h('div',{}, h('b',{}, l.titulo), h('small',{}, `${l.passos.length} passos`+(p.leituras.includes(i)?' · ✓ feita':'')))))));
}
function telaLeitura(n){
  const i = n-1, l = DADOS.leitura[i]; if(!l) return telaLeituras();
  const passosEl = h('div',{class:'passos'});
  let k = 0;
  const prox = ()=>{
    if(k>=l.passos.length){
      marcar('leituras', i);
      passosEl.append(h('div',{class:'fim'}, P('p', l.fecho || 'Leitura completa. É esse olhar, pergunta por pergunta, que vai aparecer no desafio final.'),
        h('div',{class:'anav'}, h('a',{class:'btn ghost', href:'#leitura'}, '← Outras leituras'),
          i<DADOS.leitura.length-1? h('a',{class:'btn gold', href:'#leitura-'+(n+1)}, 'Próxima leitura →') : h('a',{class:'btn gold', href:'#desafio'}, 'Ir para o desafio →'))));
      return;
    }
    const ps = l.passos[k];
    const el = h('div',{class:'passo'}, h('span',{class:'pn'}, `Passo ${k+1} de ${l.passos.length}`));
    el.append(pergunta(ps, ()=>{ k++; const b=h('button',{type:'button', class:'btn rose small cont', onclick:()=>{ b.remove(); prox(); }}, k>=l.passos.length? 'Concluir' : 'Próximo passo'); el.append(b); }));
    passosEl.append(el);
    el.scrollIntoView({block:'nearest', behavior:'smooth'});
  };
  const vis = l.obra? figura(l.obra) : (l.svg? h('figure',{class:'diagrama', html:(window.DIAGRAMAS||{})[l.svg]||''}) : null);
  const view = h('article',{class:'mbody leitura'},
    h('a',{href:'#leitura', class:'voltar'}, '← Todas as leituras'),
    h('h2',{class:'atit'}, l.titulo),
    l.intro? P('p', l.intro, 'mintro') : null,
    h('div',{class:'lgrid'}, h('div',{class:'lvis'}, vis), passosEl));
  setTimeout(prox, 0);
  return view;
}
function telaGlossario(){
  const termos = [...DADOS.glossario].sort((a,b)=>a.termo.localeCompare(b.termo,'pt'));
  const lista = h('dl',{class:'glossario'});
  const desenhar = q=>{
    const n = s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    lista.replaceChildren(...termos.filter(t=>!q || n(t.termo+' '+t.def).includes(n(q))).flatMap(t=>[h('dt',{}, t.termo), P('dd', t.def)]));
  };
  const busca = h('input',{type:'search', class:'busca', placeholder:'Procurar um termo', 'aria-label':'Procurar no glossário'});
  busca.addEventListener('input', ()=>desenhar(busca.value));
  desenhar('');
  return h('div',{class:'mbody'}, P('p', `${termos.length} termos deste módulo. Todos também viram flashcards.`, 'mintro'), busca, lista);
}
function baralho(){
  const extra = DADOS.cards || [];
  return [...DADOS.glossario.map(t=>({f:t.termo, b:t.def})), ...extra];
}
function telaFlashcards(){
  const todos = baralho();
  let fila = embaralhar(todos.map((_,i)=>i));
  let sei = 0, rever = 0, virada = false;
  const area = h('div',{class:'fcarea'});
  const placar = h('div',{class:'fcplacar'});
  const desenhar = ()=>{
    placar.textContent = `${todos.length - fila.length} de ${todos.length} vistos · ${sei} já sei · ${rever} para rever`;
    if(!fila.length){
      area.replaceChildren(h('div',{class:'fcfim'}, P('p', rever? `Fim do baralho. ${rever} cartões ficaram para rever.` : 'Fim do baralho. Você sabia todos.'),
        h('button',{type:'button', class:'btn gold', onclick:()=>{ fila=embaralhar(todos.map((_,i)=>i)); sei=0; rever=0; desenhar(); }}, 'Embaralhar de novo')));
      return;
    }
    const c = todos[fila[0]]; virada = false;
    const card = h('button',{type:'button', class:'fc', 'aria-label':'Virar o cartão', onclick:()=>{ virada=!virada; card.classList.toggle('virada', virada); }},
      h('div',{class:'fcf'}, h('span',{class:'fct'}, 'Frente'), h('b',{}, c.f), h('small',{}, 'toque para virar')),
      h('div',{class:'fcb'}, h('span',{class:'fct'}, 'Verso'), P('p', c.b)));
    area.replaceChildren(card, h('div',{class:'fcbtns'},
      h('button',{type:'button', class:'btn ghost', onclick:()=>{ rever++; fila.push(fila.shift()); if(rever>todos.length*3) fila.shift(); desenhar(); }}, 'Ainda não sei'),
      h('button',{type:'button', class:'btn gold', onclick:()=>{ sei++; fila.shift(); desenhar(); }}, 'Já sei')));
  };
  desenhar();
  return h('div',{class:'mbody'}, P('p','Leia a frente, tente lembrar e vire. Os que você marcar como **Ainda não sei** voltam para o fim da fila.','mintro'), placar, area);
}
function embaralhar(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

function telaDesafio(){
  const qs = DADOS.desafio;
  const minimo = Math.ceil(qs.length*0.7);
  const p = meu()[ID];
  const wrap = h('div',{class:'mbody desafio'});
  const inicio = ()=>{
    wrap.replaceChildren(...[
      P('p', DADOS.desafioIntro || `São ${qs.length} perguntas com obras que não apareceram nas aulas. Acerte ${minimo} na primeira tentativa para ganhar a **${META.medalha}**.`, 'mintro'),
      p.melhor!=null? P('p', `Seu melhor resultado: **${p.melhor} de ${qs.length}**.` + (p.medalha?' Medalha conquistada.':''), 'mintro') : null,
      h('div',{class:'mnext'}, h('button',{type:'button', class:'btn gold big', onclick:()=>rodada(0,0)}, p.melhor!=null? 'Tentar de novo' : 'Começar o desafio'))].filter(Boolean));
  };
  const rodada = (i, pts)=>{
    if(i>=qs.length) return fim(pts);
    const q = qs[i];
    const prox = h('div',{class:'anav'});
    const vis = q.obra? figura(q.obra,{link:false}) : (q.svg? h('figure',{class:'diagrama', html:(window.DIAGRAMAS||{})[q.svg]||''}) : null);
    let ganhou = false;
    wrap.replaceChildren(
      h('div',{class:'dkick'}, `Pergunta ${i+1} de ${qs.length} · ${pts} ${pts===1?'acerto':'acertos'}`),
      h('div',{class:'lgrid'+(vis?'':' so')}, vis? h('div',{class:'lvis'}, vis) : null,
        h('div',{}, umaChance(q, ok=>{ ganhou=ok; prox.append(h('button',{type:'button', class:'btn gold', onclick:()=>rodada(i+1, pts+(ganhou?1:0))}, i<qs.length-1?'Próxima pergunta →':'Ver resultado')); }), prox)));
    wrap.scrollIntoView({block:'start', behavior:'smooth'});
  };
  const fim = pts=>{
    const pr = meu(); const eu = pr[ID];
    eu.melhor = Math.max(eu.melhor||0, pts);
    const ganhou = pts>=minimo;
    if(ganhou) eu.medalha = true;
    salvarProg(pr);
    wrap.replaceChildren(h('div',{class:'resultado'+(ganhou?' ganhou':'')},
      medalha('xl'),
      h('h2',{class:'atit'}, ganhou? META.medalha + ' conquistada!' : `${pts} de ${qs.length}`),
      P('p', ganhou? `Você acertou ${pts} de ${qs.length}. A medalha já aparece no índice, na galeria.` : `Faltaram ${minimo-pts} para a medalha. Vale rever as aulas e as leituras guiadas e tentar de novo.`),
      h('div',{class:'anav'}, h('a',{class:'btn ghost', href:'./'}, 'Voltar ao índice'), h('button',{type:'button', class:'btn gold', onclick:()=>rodada(0,0)}, 'Tentar de novo'))));
    const m = $('.mhero .medal'); if(m && ganhou) m.classList.add('ganha');
  };
  inicio();
  return wrap;
}
/* no desafio vale só a primeira resposta */
function umaChance(q, cb){
  const box = h('div',{class:'quiz'});
  const fb = h('div',{class:'fb','aria-live':'polite'});
  const bts = q.opcoes.map((op,i)=>h('button',{type:'button', class:'op', onclick:()=>{
    if(box.classList.contains('feito')) return;
    box.classList.add('feito');
    bts.forEach((b,j)=>{ b.disabled=true; if(j===q.certa) b.classList.add('ok'); });
    const ok = i===q.certa;
    if(!ok) bts[i].classList.add('no');
    fb.className = 'fb '+(ok?'ok':'no');
    fb.replaceChildren(h('b',{}, ok?'Acertou. ':'Não foi dessa vez. '), h('span',{html:fmt(q.explica||'')}));
    cb(ok);
  }}, op));
  box.append(P('p', q.q, 'qq'), h('div',{class:'ops'}, bts), fb);
  return box;
}

/* ---------- roteamento por # ---------- */
function render(){
  const hs = (location.hash||'#aulas').slice(1);
  if(!sessionStorage.getItem('aa-continuar')){ if(VOZ) VOZ.parar(); if(narr){ narr.pause(); narr=null; } lendoAula = 0; }
  let aba = hs.split('-')[0], arg = hs.slice(aba.length+1);
  if(aba==='aula') aba='aulas';
  if(aba==='obra') aba='obras';
  if(!ABAS.some(a=>a[0]===aba)) aba='aulas';
  let corpo;
  if(hs.startsWith('aula-')) corpo = telaAula(parseInt(arg,10));
  else if(hs.startsWith('obra-')) corpo = telaObra(arg);
  else if(hs.startsWith('leitura-')) corpo = telaLeitura(parseInt(arg,10));
  else corpo = ({aulas:telaAulas, obras:telaObras, leitura:telaLeituras, glossario:telaGlossario, flashcards:telaFlashcards, desafio:telaDesafio}[aba])();
  app.replaceChildren(h('div',{class:'wrap'}, ...topo(aba), corpo,
    h('div',{class:'note'}, 'Imagens de acervos abertos, em domínio público ou com licença livre; a ficha de cada obra traz o crédito. Os vídeos abrem a busca no YouTube.')));
  if(hs.includes('-')) window.scrollTo({top: Math.max(0, $('.mtabs').offsetTop-8)});
}
window.addEventListener('hashchange', render);
render();
})();
