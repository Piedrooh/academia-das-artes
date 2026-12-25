/* Academia das Artes: galeria com todas as obras do curso e favoritas (salvas no aparelho). */
(function(){
'use strict';
const $ = s => document.querySelector(s);
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  if(attrs) for(const k in attrs){ const v = attrs[k]; if(v==null || v===false) continue;
    if(k==='class') el.className = v; else if(k.startsWith('on')) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v===true? '' : v); }
  for(const k of kids.flat(Infinity)){ if(k==null || k===false) continue; el.append(k.nodeType? k : document.createTextNode(String(k))); }
  return el;
}
const LS = window.AA? AA.ls : {get:(k,d)=>d, set(){}};
const OBRAS = window.GALERIA || [], ERAS = window.ERAS || [];
let fav = new Set(LS.get('aa-fav', []));
let ui = Object.assign({trilha:'tudo', era:'', busca:'', so:false}, LS.get('aa-gal-ui', {}));
ui.busca = '';
const norm = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function salvarUI(){ LS.set('aa-gal-ui', {trilha:ui.trilha, era:ui.era, so:ui.so}); }
function alternarFav(id, btn){
  fav.has(id)? fav.delete(id) : fav.add(id);
  LS.set('aa-fav', [...fav]);
  const on = fav.has(id);
  btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on?'true':'false');
  btn.setAttribute('aria-label', on? 'Tirar das favoritas' : 'Marcar como favorita');
  contar();
  if(ui.so && !on) desenhar();
}
function filtradas(){
  const q = norm(ui.busca).split(/\s+/).filter(Boolean);
  return OBRAS.filter(o=>{
    if(ui.so && !fav.has(o.img)) return false;
    if(ui.trilha!=='tudo' && o.t!==ui.trilha) return false;
    if(ui.era && !o.eras.includes(ui.era)) return false;
    if(q.length){ const t = norm(o.titulo+' '+o.autor+' '+o.data+' '+o.mt); if(!q.every(p=>t.includes(p))) return false; }
    return true;
  });
}
let grade, contador;
function cartao(o){
  const on = fav.has(o.img);
  return h('figure',{class:'gcard '+o.t},
    h('a',{href:'modulo.html?m='+o.m+'#obra-'+o.k, class:'gimg', 'aria-label':o.titulo+'. Abrir a ficha da obra'},
      h('img',{src:'img/mini/'+o.img, alt:o.alt, loading:'lazy', decoding:'async'})),
    h('figcaption',{},
      h('b',{}, o.titulo),
      h('span',{class:'gaut'}, [o.autor, o.data].filter(Boolean).join(' · ')),
      h('a',{href:'modulo.html?m='+o.m+'#obra-'+o.k, class:'gmod'}, (o.t==='av'?'Artes visuais':'Balé')+' · '+o.mt)),
    h('button',{type:'button', class:'gfav'+(on?' on':''), 'aria-pressed':on?'true':'false', 'aria-label':on?'Tirar das favoritas':'Marcar como favorita', onclick:e=>alternarFav(o.img, e.currentTarget)}, '\u2665'));
}
function contar(){ if(contador) contador.textContent = fav.size? `${fav.size} ${fav.size===1?'favorita':'favoritas'}` : 'Toque no coração para guardar as suas favoritas'; }
function desenhar(){
  const lista = filtradas();
  grade.replaceChildren(...(lista.length? lista.map(cartao) : [h('p',{class:'gvazio'}, ui.so? 'Nenhuma favorita com esses filtros ainda. Toque no coração de uma obra para guardá-la aqui.' : 'Nenhuma obra encontrada com esses filtros.')]));
  $('.gnum').textContent = `${lista.length} ${lista.length===1?'obra':'obras'}`;
}
function render(){
  const chip = (v, rot, cls) => h('button',{type:'button', class:'chip '+(cls||'')+(ui.trilha===v?' on':''), 'aria-pressed':ui.trilha===v?'true':'false', onclick:()=>{ ui.trilha=v; salvarUI(); render(); }}, rot);
  const era = h('select',{class:'gera', 'aria-label':'Filtrar por época'}, h('option',{value:''}, 'Todas as épocas'), ERAS.map(e=>{ const o=h('option',{value:e.id}, e.nome); if(ui.era===e.id) o.selected=true; return o; }));
  era.addEventListener('change', ()=>{ ui.era = era.value; salvarUI(); desenhar(); });
  const so = h('button',{type:'button', class:'chip fav'+(ui.so?' on':''), 'aria-pressed':ui.so?'true':'false', onclick:()=>{ ui.so=!ui.so; salvarUI(); render(); }}, '\u2665 Só as favoritas');
  const busca = h('input',{type:'search', class:'busca', placeholder:'Buscar obra, artista ou época', 'aria-label':'Buscar na galeria', value:ui.busca});
  busca.addEventListener('input', ()=>{ ui.busca = busca.value; desenhar(); });
  grade = h('div',{class:'ggrade'});
  contador = h('span',{class:'gcont'});
  $('#app').replaceChildren(h('div',{class:'wrap'},
    h('header',{class:'topbar'},
      h('a',{class:'logo', href:'./'}, h('div',{class:'brand'}, 'Academia ', h('span',{},'das Artes')), h('div',{class:'sub'}, 'História da arte e do balé')),
      h('div',{class:'sp'}),
      window.AA? AA.botaoTV() : null,
      h('a',{class:'btn ghost small', href:'./'}, '← Índice')),
    h('section',{class:'xcab'},
      h('div',{class:'ckick'}, 'Todas as obras do curso'),
      h('h1',{}, 'Galeria'),
      h('p',{class:'cintro'}, 'As obras dos 44 módulos num lugar só. Toque numa obra para abrir a ficha, ou no coração para guardar entre as favoritas.')),
    h('div',{class:'ctrls gctrls'},
      h('div',{class:'chips'}, chip('tudo','Tudo'), chip('av','Artes visuais','av'), chip('bd','Balé e dança','bd'), so),
      era, busca),
    h('div',{class:'ginfo'}, h('span',{class:'gnum'}), contador),
    grade));
  contar(); desenhar();
}
render();
})();
