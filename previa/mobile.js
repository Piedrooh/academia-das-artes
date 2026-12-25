/* PRÉVIA: no celular, os botões do topo vão para um menu que abre de baixo. */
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
  itens.forEach(el=>{ const c = el.cloneNode(true); c.style.display=''; lista.append(c);
    // o clone repassa o toque ao botão original (que continua no topo, escondido)
    const alvos = c.matches('.musicabox')? [...c.querySelectorAll('button')] : [c];
    const origs = el.matches('.musicabox')? [...el.querySelectorAll('button')] : [el];
    alvos.forEach((a,i)=>a.addEventListener('click', ev=>{ ev.preventDefault(); ev.stopPropagation(); origs[i].click(); setTimeout(()=>{ sincronizar(); if(!a.closest('.musicabox')) fechar(); }, 50); }));
  });
  function sincronizar(){ itens.forEach((el,i)=>{ const c = lista.children[i]; if(!c) return; if(el.matches('.musicabox')){ c.replaceWith(el.cloneNode(true)); montarDeNovo(); } else { c.className = el.className; c.textContent = el.textContent; } }); }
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
// faixa para sair da prévia
const f = document.createElement('div'); f.className='previa-faixa'; f.innerHTML = 'Prévia do visual novo <a href="'+(location.pathname.includes('/previa/')?'':'previa/')+'sair.html">Voltar ao atual</a>';
(document.body? Promise.resolve() : new Promise(r=>document.addEventListener('DOMContentLoaded', r))).then(()=>document.body.append(f));
})();
