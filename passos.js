/* Academia das Artes: dicionário de passos de balé (texto em data/passos.js, desenhos em data/figuras.js e data/diagramas.js). */
(function(){
'use strict';
const $ = s => document.querySelector(s);
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  if(attrs) for(const k in attrs){ const v = attrs[k]; if(v==null || v===false) continue;
    if(k==='class') el.className = v; else if(k==='html') el.innerHTML = v; else if(k.startsWith('on')) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v===true? '' : v); }
  for(const k of kids.flat(Infinity)){ if(k==null || k===false) continue; el.append(k.nodeType? k : document.createTextNode(String(k))); }
  return el;
}
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
const P = (tag, txt, cls) => h(tag, {class:cls||null, html:fmt(txt)});
const norm = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

const PASSOS = window.PASSOS || [], FIG = window.FIGURAS || {}, DIA = window.DIAGRAMAS || {};
const POR_ID = Object.fromEntries(PASSOS.map(p=>[p.id,p]));
const CATS = [['tudo','Tudo'],['posicoes','Posições'],['barra','Barra'],['centro','Centro'],['saltos','Saltos'],['giros','Giros'],['ponta','Ponta'],['termos','Termos']];
const NOME_CAT = Object.fromEntries(CATS);
const DIAG = {pos1:'pe1',pos2:'pe2',pos3:'pe3',pos4:'pe4',pos5:'pe5','bras-bas':'br-bas','bras-prim':'br-prim','bras-seg':'br-seg','bras-haut':'br-haut'};
const MODS = {bd00:'Como ler uma dança', bd03:'Luís XIV e o nascimento do balé', bd05:'O balé romântico', bd06:'Petipa e o balé imperial russo', bd10:'Balanchine e o balé neoclássico'};
const VOZ = window.AA && AA.voz;
let ui = {cat:'tudo', busca:''};

function desenho(p){
  if(!p.fig) return null;
  const svg = DIAG[p.fig]? DIA[DIAG[p.fig]] : FIG[p.fig];
  return svg? h('div',{class:'pfig', html:svg, 'aria-hidden':'true'}) : null;
}
function ouvirTermo(p){
  if(!VOZ || !VOZ.ok) return null;
  return h('button',{type:'button', class:'btn ghost small pouvir', title:'Ouvir a pronúncia em francês', onclick:()=>VOZ.dizer(p.termo, 'fr-FR')}, '\u25B6 Ouvir');
}
function lista(){
  const q = norm(ui.busca).split(/\s+/).filter(Boolean);
  const itens = PASSOS.filter(p=>(ui.cat==='tudo' || p.cat===ui.cat) && (!q.length || q.every(t=>norm(p.termo+' '+p.trad+' '+p.resumo+' '+(p.texto||[]).join(' ')).includes(t))));
  if(!itens.length) return h('p',{class:'gvazio'}, 'Nenhum passo encontrado.');
  return h('div',{class:'plista'}, itens.map(p=>h('a',{href:'#'+p.id, class:'pcard'},
    desenho(p) || h('div',{class:'pfig vazio','aria-hidden':'true'}, p.termo.charAt(0)),
    h('div',{class:'ptxt'},
      h('b',{}, p.termo),
      h('span',{class:'ptrad'}, p.trad),
      P('small', p.resumo)))));
}
function detalhe(p){
  const video = 'https://www.youtube.com/results?search_query='+encodeURIComponent(p.busca||p.termo+' ballet');
  const ler = VOZ && VOZ.ok? h('button',{type:'button', class:'btn rose small btn-ouvir', onclick:()=>{
      const art = $('.pdet');
      VOZ.ler([{txt:p.termo, lang:'fr-FR'}, ...[...art.querySelectorAll('.presumo, .pcorpo p, .pdicas li')].map(el=>({el, txt:el.textContent}))], {lang:'pt-BR'});
    }}, '\u25B6 Ouvir a explicação') : null;
  return h('article',{class:'mbody pdet'},
    h('a',{href:'#', class:'voltar'}, '\u2190 Todos os passos'),
    h('div',{class:'pdtop'},
      desenho(p),
      h('div',{},
        h('span',{class:'ckick'}, NOME_CAT[p.cat]||''),
        h('h2',{class:'atit'}, p.termo),
        h('p',{class:'ppron'}, 'Pronúncia: ', h('b',{}, p.pron), ' \u00B7 quer dizer ', h('i',{}, p.trad)),
        h('div',{class:'pbts'}, ouvirTermo(p), ler),
        P('p', p.resumo, 'presumo'))),
    h('div',{class:'pcorpo'}, (p.texto||[]).map(t=>P('p',t))),
    p.dicas && p.dicas.length? h('aside',{class:'caixa obs pdicas'}, h('span',{class:'ct'}, 'Dicas para a aula'), h('ul',{class:'lista'}, p.dicas.map(d=>P('li',d)))) : null,
    h('div',{class:'video'}, h('span',{class:'vi','aria-hidden':'true'}, '\u25B6'),
      h('div',{}, h('b',{}, 'Ver o passo em vídeo'), h('p',{}, 'Abre a busca no YouTube. Precisa de internet.'),
        h('a',{href:video, target:'_blank', rel:'noopener noreferrer'}, 'Assistir no YouTube'))),
    p.rel && p.rel.length? h('div',{class:'prel'}, h('b',{}, 'Veja também: '), p.rel.filter(r=>POR_ID[r]).map(r=>h('a',{href:'#'+r, class:'chip'}, POR_ID[r].termo))) : null,
    p.mod && MODS[p.mod]? h('p',{class:'pmod'}, 'Esse passo aparece no módulo ', h('a',{href:'modulo.html?m='+p.mod}, MODS[p.mod]), '.') : null);
}
function render(){
  if(VOZ) VOZ.parar();
  const id = decodeURIComponent((location.hash||'').slice(1));
  const p = POR_ID[id];
  const chip = (v, rot) => h('button',{type:'button', class:'chip bd'+(ui.cat===v?' on':''), 'aria-pressed':ui.cat===v?'true':'false', onclick:()=>{ ui.cat=v; render(); }}, rot);
  const busca = h('input',{type:'search', class:'busca', placeholder:'Buscar passo ou tradução', 'aria-label':'Buscar passo', value:ui.busca});
  let corpo = h('div',{});
  busca.addEventListener('input', ()=>{ ui.busca = busca.value; corpo.replaceChildren(lista()); });
  corpo.append(lista());
  $('#app').replaceChildren(h('div',{class:'wrap'},
    h('header',{class:'topbar'},
      h('a',{class:'logo', href:'./'}, h('div',{class:'brand'}, 'Academia ', h('span',{},'das Artes')), h('div',{class:'sub'}, 'História da arte e do balé')),
      h('div',{class:'sp'}),
      window.AA? AA.botaoTV() : null,
      h('a',{class:'btn ghost small', href:'./'}, '\u2190 Índice')),
    p? detalhe(p) : [
      h('section',{class:'xcab'},
        h('div',{class:'ckick'}, `${PASSOS.length} passos e termos`),
        h('h1',{}, 'Passos de balé'),
        h('p',{class:'cintro'}, 'O vocabulário da aula de balé, com o que cada nome quer dizer, como se faz e dicas de execução. Toque em Ouvir para escutar a pronúncia em francês.')),
      h('div',{class:'ctrls gctrls'}, h('div',{class:'chips'}, CATS.map(([v,r])=>chip(v,r))), busca),
      corpo]));
  window.scrollTo(0,0);
  if(window.AA && AA.tv.ligado){ const f = document.querySelector(p? '.voltar' : '.chip'); if(f) f.focus({preventScroll:true}); }
}
window.addEventListener('hashchange', render);
render();
})();
