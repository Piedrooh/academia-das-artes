/* Academia das Artes: peças usadas em todas as páginas.
   - AA.voz: leitura em voz alta com a voz do próprio aparelho (prefere voz feminina em português)
   - AA.tv: modo TV (letras maiores e navegação pelas setas do controle remoto)
   - AA.musica: ponte para pausar a música quando a voz começa
   - funcionamento offline (service worker), quando o site é aberto pela internet */
(function(){
'use strict';
const AA = window.AA = window.AA || {};
const ls = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v==null? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
AA.ls = ls;

/* ---------- música: cada página que toca música registra aqui como pausar ---------- */
AA.musica = AA.musica || { pausar(){ document.querySelectorAll('audio').forEach(a=>{ try{ a.pause(); }catch(e){} }); if(AA.musica.aoPausar) AA.musica.aoPausar(); } };

/* ---------- voz ---------- */
const temVoz = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const FEM = /francisca|luciana|maria|vit[oó]ria|fernanda|thalita|raquel|camila|let[ií]cia|helo[ií]sa|yara|brenda|giovanna|leila|manuela|elza|female|feminin|mulher|google portugu[eê]s do brasil|pt-br-x-afs|pt-br-x-pte|amélie|amelie|aurélie|audrey|marie|julie|hortense|denise|celine|céline|google français/i;
const MASC = /daniel|ant[oô]nio|felipe|reed|eddy|rocko|grandpa|ralph|fred|jacques|thomas|paul|henri|claude|male|masculin|homem|pt-br-x-ptd|pt-br-x-pad|fr-fr-x-frd|fr-fr-x-vlf/i;
function vozes(){ return temVoz? speechSynthesis.getVoices() : []; }
function escolherVoz(lang){
  const pref = ls.get('aa-voz-'+lang.slice(0,2), null);
  const vs = vozes();
  if(pref){ const v = vs.find(v=>v.name===pref); if(v) return v; }
  const doIdioma = vs.filter(v=>(v.lang||'').toLowerCase().replace('_','-').startsWith(lang.toLowerCase()));
  const daLingua = doIdioma.length? doIdioma : vs.filter(v=>(v.lang||'').toLowerCase().startsWith(lang.slice(0,2)));
  const fem = daLingua.filter(v=>FEM.test(v.name) && !MASC.test(v.name));
  const naoMasc = daLingua.filter(v=>!MASC.test(v.name));
  const local = a => a.find(v=>v.localService) || a[0];
  return local(fem) || local(naoMasc) || daLingua[0] || null;
}
function limpar(t){ return String(t||'').replace(/\*\*(.+?)\*\*/g,'$1').replace(/\*(.+?)\*/g,'$1').replace(/\s+/g,' ').trim(); }
const voz = AA.voz = {
  ok: temVoz,
  falando: false, pausada: false,
  _fila: [], _i: 0, _fim: null, _cb: null, _gen: 0,
  vozesDo(lang){ return vozes().filter(v=>(v.lang||'').toLowerCase().startsWith(lang.slice(0,2))); },
  vozAtual(lang){ const v = escolherVoz(lang||'pt-BR'); return v? v.name : ''; },
  definirVoz(lang, nome){ ls.set('aa-voz-'+lang.slice(0,2), nome); },
  /* fala uma lista de trechos, um por vez; cada trecho pode ter um elemento para destacar */
  ler(trechos, opts){
    if(!temVoz) return false;
    opts = opts || {};
    voz.parar(true);
    AA.musica.pausar();
    voz._gen++; const gen = voz._gen;
    voz._fila = trechos.map(t=>typeof t==='string'? {txt:t} : t).filter(t=>limpar(t.txt));
    voz._i = 0; voz._fim = opts.fim || null; voz._cb = opts.cada || null; voz._lang = opts.lang || 'pt-BR'; voz._vel = opts.vel || 1;
    voz.falando = true; voz.pausada = false;
    const prox = () => {
      if(gen!==voz._gen) return;
      document.querySelectorAll('.lendo').forEach(e=>e.classList.remove('lendo'));
      if(voz._i >= voz._fila.length){ voz.falando=false; voz._muda(); const f=voz._fim; voz._fim=null; if(f) f(); return; }
      const t = voz._fila[voz._i];
      if(t.el){ t.el.classList.add('lendo'); if(opts.rolar!==false) try{ t.el.scrollIntoView({block:'center', behavior:'smooth'}); }catch(e){} }
      if(voz._cb) voz._cb(voz._i, t);
      const u = new SpeechSynthesisUtterance(limpar(t.txt));
      const v = escolherVoz(t.lang || voz._lang); if(v){ u.voice = v; u.lang = v.lang; } else u.lang = t.lang || voz._lang;
      u.rate = voz._vel; u.pitch = 1.05;
      u.onend = () => { if(gen!==voz._gen) return; voz._i++; setTimeout(prox, 250); };
      u.onerror = (e) => { if(gen!==voz._gen) return; if(e && (e.error==='interrupted' || e.error==='canceled')) return; voz._i++; setTimeout(prox, 250); };
      speechSynthesis.speak(u);
    };
    voz._muda();
    /* algumas TVs e celulares carregam as vozes depois */
    if(!vozes().length && 'onvoiceschanged' in speechSynthesis){ let f=false; speechSynthesis.onvoiceschanged=()=>{ if(!f){ f=true; prox(); } }; setTimeout(()=>{ if(!f){ f=true; prox(); } }, 1200); }
    else prox();
    return true;
  },
  /* um trecho só, sem destaque (ex.: pronúncia de um passo em francês) */
  dizer(txt, lang){ return voz.ler([{txt, lang:lang||'pt-BR'}], {lang:lang||'pt-BR', rolar:false}); },
  pausar(){ if(!temVoz || !voz.falando) return; speechSynthesis.pause(); voz.pausada = true; voz._muda(); },
  continuar(){ if(!temVoz || !voz.falando) return; speechSynthesis.resume(); voz.pausada = false; voz._muda(); },
  parar(silencioso){ if(!temVoz) return; voz._gen++; voz._fim = null; speechSynthesis.cancel(); voz.falando=false; voz.pausada=false; document.querySelectorAll('.lendo').forEach(e=>e.classList.remove('lendo')); if(!silencioso) voz._muda(); },
  _ouvintes: [],
  aoMudar(f){ voz._ouvintes.push(f); },
  _muda(){ voz._ouvintes.forEach(f=>{ try{ f(voz); }catch(e){} }); }
};
if(temVoz){ try{ speechSynthesis.getVoices(); }catch(e){} window.addEventListener('pagehide', ()=>{ try{ speechSynthesis.cancel(); }catch(e){} }); }

/* ---------- modo TV ---------- */
const UA_TV = /smart-?tv|tizen|web0s|webos|netcast|hbbtv|bravia|viera|aquos|philipstv|googletv|google tv|android tv|aftb|aftt|aftm|aftka|crkey|roku|vidaa/i;
let tvSalvo = ls.get('aa-tv', null);
const tv = AA.tv = {
  ligado: tvSalvo==null? UA_TV.test(navigator.userAgent) : !!tvSalvo,
  ehTV: UA_TV.test(navigator.userAgent),
  alternar(){ tv.definir(!tv.ligado); },
  definir(v){ tv.ligado = !!v; ls.set('aa-tv', tv.ligado); aplicar(); },
  /* leitura automática: na TV vem ligada; dá para mudar */
  get auto(){ const a = ls.get('aa-auto', null); return a==null? tv.ligado : !!a; },
  set auto(v){ ls.set('aa-auto', !!v); }
};
function aplicar(){
  document.documentElement.classList.toggle('tv', tv.ligado);
  document.querySelectorAll('.btn-tv').forEach(b=>{ b.setAttribute('aria-pressed', tv.ligado?'true':'false'); b.classList.toggle('on', tv.ligado); });
  if(tv.ligado && !document.querySelector(':focus')){ const f = focaveis()[0]; if(f) try{ f.focus({preventScroll:true}); }catch(e){} }
}
aplicar();
document.addEventListener('DOMContentLoaded', aplicar);

function focaveis(){
  return [...document.querySelectorAll('a[href], button:not([disabled]), input:not([type=hidden]), textarea, select, [tabindex]:not([tabindex="-1"])')]
    .filter(el=>{ const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width>0 && r.height>0 && s.visibility!=='hidden' && s.display!=='none' && !el.closest('[aria-hidden="true"]'); });
}
function centro(r){ return {x:r.left+r.width/2, y:r.top+r.height/2}; }
function mover(dir){
  const atual = document.activeElement && document.activeElement!==document.body ? document.activeElement : null;
  const lista = focaveis();
  if(!atual){ if(lista[0]){ lista[0].focus(); lista[0].scrollIntoView({block:'center'}); } return; }
  const ra = atual.getBoundingClientRect(), ca = centro(ra);
  let melhor = null, nota = Infinity;
  for(const el of lista){
    if(el===atual) continue;
    const r = el.getBoundingClientRect(), c = centro(r);
    const dx = c.x-ca.x, dy = c.y-ca.y;
    let principal, lateral;
    if(dir==='direita'){ if(r.left < ra.right-4 && dx<=4) continue; principal=dx; lateral=Math.abs(dy); }
    else if(dir==='esquerda'){ if(r.right > ra.left+4 && dx>=-4) continue; principal=-dx; lateral=Math.abs(dy); }
    else if(dir==='baixo'){ if(r.top < ra.bottom-4 && dy<=4) continue; principal=dy; lateral=Math.abs(dx); }
    else { if(r.bottom > ra.top+4 && dy>=-4) continue; principal=-dy; lateral=Math.abs(dx); }
    if(principal<=0) continue;
    const n = principal + lateral*2.2;
    if(n<nota){ nota=n; melhor=el; }
  }
  if(melhor){ melhor.focus({preventScroll:true}); melhor.scrollIntoView({block:'center', behavior:'smooth'}); }
  else { window.scrollBy({top: dir==='baixo'? 300 : dir==='cima'? -300 : 0, behavior:'smooth'}); }
}
const VOLTAR = new Set([10009, 461, 8]); // Tizen, webOS, Backspace
document.addEventListener('keydown', e=>{
  if(!tv.ligado) return;
  const alvo = e.target, digitando = alvo && (alvo.tagName==='TEXTAREA' || (alvo.tagName==='INPUT' && !/^(button|checkbox|radio|submit)$/i.test(alvo.type)) || alvo.isContentEditable);
  const k = e.key;
  if(!digitando){
    const mapa = {ArrowRight:'direita', ArrowLeft:'esquerda', ArrowDown:'baixo', ArrowUp:'cima'};
    if(mapa[k]){ e.preventDefault(); mover(mapa[k]); return; }
  } else if(k==='Escape'){ alvo.blur(); return; }
  if(k==='MediaPlayPause' || k==='MediaPlay' || k==='MediaPause' || e.keyCode===415 || e.keyCode===19 || e.keyCode===10252){
    e.preventDefault();
    if(voz.falando){ voz.pausada? voz.continuar() : voz.pausar(); } else { const b=document.querySelector('.btn-ouvir'); if(b) b.click(); }
    return;
  }
  if(k==='MediaStop' || e.keyCode===413){ voz.parar(); return; }
  if(!digitando && (k==='Escape' || k==='BrowserBack' || k==='GoBack' || VOLTAR.has(e.keyCode))){
    e.preventDefault();
    if(history.length>1) history.back(); else location.href='./';
  }
});
/* Tizen: pede as teclas de mídia do controle */
try{ if(window.tizen && tizen.tvinputdevice){ ['MediaPlayPause','MediaPlay','MediaPause','MediaStop'].forEach(k=>{ try{ tizen.tvinputdevice.registerKey(k); }catch(e){} }); } }catch(e){}

/* botão "Modo TV" para pôr em qualquer topo */
AA.botaoTV = function(){
  const b = document.createElement('button');
  b.type='button'; b.className='btn ghost small btn-tv'+(tv.ligado?' on':''); b.setAttribute('aria-pressed', tv.ligado?'true':'false');
  b.title='Letras maiores e navegação pelas setas do controle remoto';
  b.textContent='Modo TV';
  b.addEventListener('click', ()=>tv.alternar());
  return b;
};

/* ---------- prévia do visual novo (só para quem abriu previa/) ---------- */
if(ls.get('aa-previa', null)===1 || localStorage.getItem('aa-previa')==='1'){
  const l = document.createElement('link'); l.rel='stylesheet'; l.href='previa/mobile.css?v=1'; document.head.append(l);
  const sc = document.createElement('script'); sc.src='previa/mobile.js?v=1'; document.head.append(sc);
}

/* ---------- offline ---------- */
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  window.addEventListener('load', ()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); });
}
})();
