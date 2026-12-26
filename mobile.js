/* No celular, os botões do topo vão para um menu que abre de baixo. */
(function(){
'use strict';
function montar(){
  const top = document.querySelector('.topbar'); if(!top || top.querySelector('.mmenu-btn')) return;
  document.querySelectorAll('body > .mmenu, body > .mmenu-fundo').forEach(e=>e.remove());
  const itens = [...top.querySelectorAll(':scope > .btn, :scope > .musicabox')];
  if(!itens.length) return;
  const bt = document.createElement('button'); bt.type='button'; bt.className='mmenu-btn'; bt.setAttribute('aria-expanded','false'); bt.innerHTML='<span aria-hidden="true">&#9776;</span> Menu';
  const fundo = document.createElement('div'); fundo.className='mmenu-fundo';
  const menu = document.createElement('nav'); menu.className='mmenu'; menu.setAttribute('aria-label','Menu');
  menu.innerHTML = '<div class="mmh"><span>Menu</span><button type="button" aria-label="Fechar">&times;</button></div><div class="mml"></div>';
  const lista = menu.querySelector('.mml');
  // fora da página inicial, o menu traz sempre as mesmas páginas, na mesma ordem
  const aqui = (location.pathname.split('/').pop()||'index.html');
  const norm = el => { let h=(el.getAttribute('href')||'').split(/[#?]/)[0]; if(el.hasAttribute('href') && (h===''||h==='./'||h==='.')) h='index.html'; return h; };
  const extras = [];
  if(aqui!=='index.html'){
    const tem = h => itens.some(el=>norm(el)===h);
    [['index.html','Índice'],['galeria.html','Galeria'],['passos.html','Passos de balé'],['anotacoes.html','Meu caderno'],['tv.html','Ver na TV']].forEach(([h,t])=>{
      if(h===aqui || tem(h)) return;
      const a=document.createElement('a'); a.className='btn mmx'; a.href=h; a.textContent=t; extras.push(a);
    });
  }
  const par = new Map();
  itens.forEach(el=>{ const c = el.cloneNode(true); par.set(el,c); c.style.display=''; if(c.matches('a.btn')) c.textContent=c.textContent.replace(/^\s*←\s*/,''); lista.append(c);
    // o clone repassa o toque ao botão original (que continua no topo, escondido)
    const alvos = c.matches('.musicabox')? [...c.querySelectorAll('button')] : [c];
    const origs = el.matches('.musicabox')? [...el.querySelectorAll('button')] : [el];
    alvos.forEach((a,i)=>a.addEventListener('click', ev=>{ ev.preventDefault(); ev.stopPropagation(); origs[i].click(); setTimeout(()=>{ sincronizar(); if(!a.closest('.musicabox')) fechar(); }, 50); }));
  });
  extras.forEach(a=>lista.append(a));
  const ordem=['index.html','galeria.html','passos.html','anotacoes.html','tv.html'];
  const pos=el=>{ const h=norm(el); const i=ordem.indexOf(h); return i<0? 50 : i; };
  if(aqui!=='index.html') [...lista.children].sort((a,b)=>pos(a)-pos(b)).forEach(el=>lista.append(el));
  function sincronizar(){ itens.forEach(el=>{ const c = par.get(el); if(!c) return; if(el.matches('.musicabox')){ c.replaceWith(el.cloneNode(true)); montarDeNovo(); } else { c.className = el.className; c.textContent = el.textContent.replace(/^\s*←\s*/,''); } }); }
  function montarDeNovo(){ menu.remove(); fundo.remove(); bt.remove(); montar(); abrir(); }
  function abrir(){ menu.classList.add('aberto'); fundo.classList.add('aberto'); bt.setAttribute('aria-expanded','true'); }
  function fechar(){ menu.classList.remove('aberto'); fundo.classList.remove('aberto'); bt.setAttribute('aria-expanded','false'); }
  bt.addEventListener('click', ()=> menu.classList.contains('aberto')? fechar() : abrir());
  fundo.addEventListener('click', fechar);
  menu.querySelector('.mmh button').addEventListener('click', fechar);
  top.append(bt); document.body.append(fundo, menu);
  medir();
}
function medir(){ const t=document.querySelector('.topbar'); if(t) document.documentElement.style.setProperty('--topo', Math.round(t.getBoundingClientRect().height)+'px'); }
window.addEventListener('resize', medir);
const obs = new MutationObserver(()=>montar());
document.addEventListener('DOMContentLoaded', ()=>{ montar(); obs.observe(document.getElementById('app')||document.body, {childList:true}); });
if(document.readyState!=='loading'){ montar(); obs.observe(document.getElementById('app')||document.body, {childList:true}); }
})();
