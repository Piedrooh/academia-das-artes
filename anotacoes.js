/* Academia das Artes: caderno de anotações, salvo no localStorage deste aparelho. */
(function(){
'use strict';
const CHAVE = 'aa-anotacoes';
const ta = document.getElementById('texto'), st = document.getElementById('status');
const hora = d => d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
let salvo = null; try{ salvo = JSON.parse(localStorage.getItem(CHAVE)||'null'); }catch(e){}
if(salvo && typeof salvo.texto==='string'){ ta.value = salvo.texto; if(salvo.em) st.textContent = 'Salvo em '+new Date(salvo.em).toLocaleDateString('pt-BR')+' às '+hora(new Date(salvo.em)); }
function ajustar(){ ta.style.height='auto'; ta.style.height = Math.max(360, ta.scrollHeight+4)+'px'; }
function salvar(){
  try{ localStorage.setItem(CHAVE, JSON.stringify({texto:ta.value, em:Date.now()})); st.textContent = 'Salvo às '+hora(new Date()); st.classList.remove('erro'); }
  catch(e){ st.textContent = 'Não consegui salvar neste navegador. Use "Baixar uma cópia".'; st.classList.add('erro'); }
}
let t = null;
ta.addEventListener('input', ()=>{ ajustar(); st.textContent = 'Salvando…'; clearTimeout(t); t = setTimeout(salvar, 600); });
window.addEventListener('pagehide', ()=>{ if(t){ clearTimeout(t); salvar(); } });
document.getElementById('data').addEventListener('click', ()=>{
  const d = new Date().toLocaleDateString('pt-BR',{weekday:'long', day:'numeric', month:'long', year:'numeric'});
  const cab = d.charAt(0).toUpperCase()+d.slice(1);
  const antes = ta.value.replace(/\s+$/,'');
  ta.value = (antes? antes+'\n\n' : '') + cab + '\n';
  ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); ajustar(); salvar();
});
document.getElementById('baixar').addEventListener('click', ()=>{
  const blob = new Blob([ta.value], {type:'text/plain;charset=utf-8'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = 'meu-caderno-academia-das-artes-'+new Date().toISOString().slice(0,10)+'.txt';
  document.body.append(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
});
ajustar();
if(window.AA){ const ind=document.querySelector('.topbar a.btn'); if(ind) ind.before(AA.botaoTV()); }
})();
