/* Desenhos em SVG usados nas aulas de balé: posições dos pés, dos braços e o palco.
   Tudo é desenhado aqui mesmo, sem imagens de fora. */
(function(){
'use strict';
// um pé visto de cima, com o calcanhar na origem e os dedos para a direita
const PE = 'M8,-7 L44,-12 C56,-13 63,-7 63,0 C63,7 56,13 44,12 L8,7 C3,7 0,4 0,0 C0,-4 3,-7 8,-7Z';
function pe(x, y, dir, frente){
  const s = dir<0 ? -1 : 1;
  return `<g transform="translate(${x},${y}) scale(${s},1)"><path d="${PE}" fill="${frente?'#e4a6b1':'#f7dfe3'}" stroke="#a4546a" stroke-width="1.6"/>`+
    `<circle cx="7" cy="0" r="2.6" fill="#a4546a"/></g>`;
}
// posições: [pé de trás/esquerdo, pé da frente/direito], centro do quadro em 100,70
const POS = {
  1: [[98,70,-1,false],[102,70,1,true]],
  2: [[76,70,-1,false],[124,70,1,true]],
  3: [[131,58,-1,false],[100,82,1,true]],
  4: [[131,40,-1,false],[69,100,1,true]],
  5: [[131,58,-1,false],[69,82,1,true]]
};
const NOME = {1:'1ª posição',2:'2ª posição',3:'3ª posição',4:'4ª posição',5:'5ª posição'};
function quadroPe(n, ox, rotulo){
  const [a,b] = POS[n];
  return `<g transform="translate(${ox},0)"><g transform="translate(100,70) scale(1.15) translate(-100,-70)">${pe(...a)}${pe(...b)}</g>`+
    (rotulo? `<text x="100" y="172" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="22" fill="#4b3443">${NOME[n]}</text>` : '')+`</g>`;
}
const ROT = '<text x="{x}" y="{y}" text-anchor="middle" font-family="EB Garamond,serif" font-style="italic" font-size="14" fill="#7b6372">{t}</text>';
function svg(vb, corpo, titulo){
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${titulo}"><title>${titulo}</title>${corpo}</svg>`;
}
const D = {};
D['pes'] = svg('0 0 1075 182', [1,2,3,4,5].map((n,i)=>quadroPe(n, i*215+7, true)).join(''),
  'As cinco posições dos pés vistas de cima');
for(const n of [1,2,3,4,5]){
  D['pe'+n] = svg('-20 0 240 160', quadroPe(n, 0, false) + ROT.replace('{x}',100).replace('{y}',154).replace('{t}','vista de cima, plateia embaixo'), 'Uma posição dos pés vista de cima');
}

// braços, vista de frente
function boneco(bracos){
  return `<circle cx="100" cy="42" r="14" fill="#fdf8ef" stroke="#4b3443" stroke-width="2"/>`+
    `<path d="M100,56 L100,150 M80,72 L120,72 M100,150 L88,236 M100,150 L112,236" stroke="#4b3443" stroke-width="2.4" fill="none" stroke-linecap="round"/>`+
    `<path d="${bracos}" stroke="#a4546a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
}
const BR = {
  bas:   ['M80,72 C64,102 76,142 95,152 M120,72 C136,102 124,142 105,152','Preparatória (bras bas)'],
  prim:  ['M80,72 C60,94 68,122 95,120 M120,72 C140,94 132,122 105,120','Primeira'],
  seg:   ['M80,72 C62,72 42,78 22,94 M120,72 C138,72 158,78 178,94','Segunda'],
  haut:  ['M80,72 C58,52 72,10 95,10 M120,72 C142,52 128,10 105,10','Em cima (en haut)']
};
const ordem = ['bas','prim','seg','haut'];
D['bracos'] = svg('0 0 800 290', ordem.map((k,i)=>`<g transform="translate(${i*200},0)">${boneco(BR[k][0])}<text x="100" y="272" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="20" fill="#4b3443">${BR[k][1]}</text></g>`).join(''),
  'Quatro posições básicas dos braços, vistas de frente');
for(const k of ordem){
  D['br-'+k] = svg('0 0 200 250', boneco(BR[k][0]), 'Uma posição de braços, vista de frente');
}

// palco visto de cima
D['palco'] = svg('0 0 640 380',
  `<rect x="40" y="30" width="560" height="280" fill="#f6ebc4" stroke="#8b6820" stroke-width="2"/>`+
  `<path d="M40,310 L600,310" stroke="#8b6820" stroke-width="6"/>`+
  `<path d="M70,60 L560,286" stroke="#a4546a" stroke-width="2.5" stroke-dasharray="8 6" fill="none" marker-end="url(#ponta)"/>`+
  `<defs><marker id="ponta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#a4546a"/></marker></defs>`+
  `<circle cx="320" cy="170" r="34" fill="none" stroke="#5f7f99" stroke-width="2" stroke-dasharray="4 5"/>`+
  `<text x="320" y="52" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="20" fill="#4b3443">fundo do palco</text>`+
  `<text x="320" y="176" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="17" fill="#5f7f99">centro</text>`+
  `<text x="320" y="300" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="18" fill="#4b3443">frente do palco (proscênio)</text>`+
  `<text x="320" y="345" text-anchor="middle" font-family="EB Garamond,serif" font-style="italic" font-size="18" fill="#7b6372">plateia</text>`+
  `<text x="22" y="170" text-anchor="middle" font-family="EB Garamond,serif" font-style="italic" font-size="15" fill="#7b6372" transform="rotate(-90 22 170)">coxia</text>`+
  `<text x="618" y="170" text-anchor="middle" font-family="EB Garamond,serif" font-style="italic" font-size="15" fill="#7b6372" transform="rotate(90 618 170)">coxia</text>`+
  `<text x="440" y="222" font-family="EB Garamond,serif" font-style="italic" font-size="16" fill="#a4546a">a diagonal</text>`,
  'O palco visto de cima, com a diagonal e o centro');

window.DIAGRAMAS = D;
})();
