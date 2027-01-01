/* Gezeichnete Abzeichen für Fanthron (eigene SVG-Grafik, keine Emojis): Kronen, Thron, sechs Ränge in je fünf Stufen, Silhouette.
   FanthronArt.rank(Rang 0–5, Stufe 0–4 = Bronze, Silber, Gold, Platin, Diamant), .mystery(), .crown('b'|'s'|'g'|'t'), .throne(), .secret(), .url(svg) für Bilder auf Canvas.
   Farbverläufe stehen einmal in einem unsichtbaren SVG auf der Seite (ids fa-…); .url() packt sie mit hinein. */
window.FanthronArt=(()=>{
const lg=(id,st,v)=>`<linearGradient id="fa-${id}" ${v||'x1="0" y1="0" x2="0" y2="1"'}>${st.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const D='x1="0" y1="0" x2="1" y2="1"';
/* Metalle: hell, Grundton, dunkel, Glanzkante, dunkel */
const MET={e:['#eef2f4','#9aa7ae','#5d6a72','#c5d0d6','#4b575e'],b:['#ffdcb8','#cf8546','#7d4318','#eeb078','#64330f'],s:['#ffffff','#c3ced6','#7d8b96','#f2f6f9','#6a7782'],g:['#fff6c2','#f5c31c','#b27a05','#ffe67a','#8f5d00'],p:['#ffffff','#8fe0cf','#2f8b80','#d6fff5','#1f6f68'],d:['#ffffff','#7fd4ff','#2f7be6','#e2f8ff','#5a4be0']};
const DEFS=Object.entries(MET).map(([k,c])=>lg('m'+k,c.map((x,i)=>[[0,.32,.58,.74,1][i],x]),D)+lg('v'+k,[[0,c[0]],[.45,c[1]],[1,c[2]]])).join('')
 +[['f0','#5b6f7b','#26333b'],['f1','#c2452d','#5a160d'],['f2','#2468b8','#0c2750'],['f3','#1e8a4c','#07361c'],['f4','#3c3f8f','#14153d'],['f5','#8a3fd1','#2e0d5c']].map(x=>lg(x[0],[[0,x[1]],[1,x[2]]])).join('')
 +lg('red',[[0,'#ff6b5e'],[1,'#a5121f']])+lg('vel',[[0,'#a04be0'],[1,'#4a1683']])+lg('wh',[[0,'#ffffff'],[1,'#cfdbe2']])
 +lg('gl',[[0,'rgba(255,255,255,.5)'],[1,'rgba(255,255,255,0)']])+lg('sh',[[0,'rgba(255,255,255,0)'],[.5,'rgba(255,255,255,.75)'],[1,'rgba(255,255,255,0)']],'x1="0" y1="0" x2="1" y2="0"')
 +'<clipPath id="fa-cs"><path d="M60 15 99 28V64C99 89 83 106 60 115 37 106 21 89 21 64V28Z"/></clipPath>';
if(!document.getElementById('fa-defs')){const h=document.createElement('div');h.id='fa-defs';h.setAttribute('aria-hidden','true');h.style.cssText='position:absolute;width:0;height:0;overflow:hidden';h.innerHTML=`<svg width="0" height="0"><defs>${DEFS}</defs></svg>`;document.body.prepend(h)}
const u=k=>`url(#fa-${k})`;
/* Krone, 64×48 */
const crownIn=(m,gem)=>{const k=m==='t'?'g':m;return `<path d="M9 38 6 15l13 9L32 6l13 18 13-9-3 23Z" fill="${u('vel')}" opacity="${m==='t'||m==='g'?1:0}"/>
<path d="M7 39 4 13 19 26 32 5 45 26 60 13 57 39Z" fill="${u('v'+k)}" stroke="#2b1a05" stroke-opacity=".75" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M32 9 21 29 8 19" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M32 9v24l13-7Z" fill="#000" opacity=".13"/>
<rect x="6" y="36" width="52" height="9" rx="2.6" fill="${u('m'+k)}" stroke="#2b1a05" stroke-opacity=".75" stroke-width="1.6"/>
<g stroke="#2b1a05" stroke-opacity=".75" stroke-width="1.3" fill="${u('v'+k)}"><circle cx="4.6" cy="12" r="3.4"/><circle cx="32" cy="4.6" r="3.8"/><circle cx="59.4" cy="12" r="3.4"/></g>
<path d="m32 20 4.6 6-4.6 6-4.6-6Z" fill="${gem||u('red')}" stroke="#fff" stroke-opacity=".6" stroke-width=".9"/>
<g fill="#fff" fill-opacity=".9"><circle cx="16" cy="40.5" r="1.8"/><circle cx="24" cy="40.5" r="1.8"/><circle cx="32" cy="40.5" r="1.8"/><circle cx="40" cy="40.5" r="1.8"/><circle cx="48" cy="40.5" r="1.8"/></g>`};
const wrap=(vb,x,cls)=>`<svg xmlns="http://www.w3.org/2000/svg" class="${cls||''}" viewBox="${vb}" aria-hidden="true">${x}</svg>`;
const crown=(m,cls)=>wrap('0 0 64 47',crownIn(m),cls);
/* Thron, 64×76 */
const throne=cls=>wrap('-1 -4 66 80',`<path d="M14 68V27C14 15 22 11 32 11s18 4 18 16v41Z" fill="${u('mg')}" stroke="#2b1a05" stroke-opacity=".75" stroke-width="1.6"/>
<path d="M20 50V29c0-8 5-11.5 12-11.5S44 21 44 29v21Z" fill="${u('vel')}" stroke="#2b1a05" stroke-opacity=".6" stroke-width="1.2"/>
<g fill="#f5c31c"><circle cx="26" cy="29" r="1.5"/><circle cx="38" cy="29" r="1.5"/><circle cx="32" cy="36" r="1.5"/><circle cx="26" cy="43" r="1.5"/><circle cx="38" cy="43" r="1.5"/></g>
<path d="M12 50h40v9H12Z" fill="${u('vel')}" stroke="#2b1a05" stroke-opacity=".6" stroke-width="1.2"/><path d="M14 52.5h36" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>
<path d="M8 58h48v7H8Z" fill="${u('mg')}" stroke="#2b1a05" stroke-opacity=".75" stroke-width="1.5"/>
<g fill="${u('vg')}" stroke="#2b1a05" stroke-opacity=".75" stroke-width="1.5"><rect x="5" y="39" width="10" height="5.5" rx="2.7"/><rect x="49" y="39" width="10" height="5.5" rx="2.7"/><path d="M7.5 44.5h5V58h-5ZM51.500 44.5h5V58h-5ZM9 65h7l-2 9h-5ZM48 65h7v9h-5Z"/></g>
<g transform="translate(19.500 -1) scale(.39)">${crownIn('g')}</g>`,cls);
/* Lorbeer links, rechts gespiegelt */
const leaf=(x,y,r,k)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C-7-4-8-13 0-20 8-13 7-4 0 0Z" fill="${u('v'+k)}" stroke="#2b1a05" stroke-opacity=".55" stroke-width="1"/>`;
const laurel=k=>{const h=[[22,120,-78],[10,110,-62],[2,97,-46],[-3,82,-30],[-4,66,-14],[-1,50,2]].map(a=>leaf(...a,k)).join('');return `<g>${h}</g><g transform="matrix(-1 0 0 1 120 0)">${h}</g>`};
const SH='M60 3 110 20V65C110 97 88 118 60 128 32 118 10 97 10 65V20Z',IN='M60 15 99 28V64C99 89 83 106 60 115 37 106 21 89 21 64V28Z';
const star=(x,y,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p+=`${(x+q*Math.cos(a)).toFixed(1)} ${(y+q*Math.sin(a)).toFixed(1)} `}return `<polygon class="fa-st" points="${p}"/>`};
const W=u('wh'),K='stroke="#00000066" stroke-width="1.4" stroke-linejoin="round"';
const ICON=[
/* Sofa mit Ball */`<g ${K}><path d="M37 62V50a9 9 0 0 1 9-9h28a9 9 0 0 1 9 9v12Z" fill="${W}"/><path d="M60 41v21" stroke="#5b6f7b" stroke-width="1.600"/><path d="M36 64h48v14H36Z" fill="#dfe8ec"/><path d="M29 62a6.500 6.500 0 0 1 13 0v8h36v-8a6.500 6.500 0 0 1 13 0v20a3 3 0 0 1-3 3H32a3 3 0 0 1-3-3Z" fill="${W}"/><path d="M36 85h6v6h-6ZM78 85h6v6h-6Z" fill="#8a5a2b"/></g><circle cx="60" cy="61" r="10.500" fill="#fff" stroke="#26333b" stroke-width="2"/><path d="m60 55.500 5 3.700-1.900 5.900h-6.200l-1.900-5.900Z" fill="#26333b"/>`,
/* Megafon */`<g transform="rotate(-14 60 62)"><path d="M43 69h11l4 17a3 3 0 0 1-3 4h-5a3 3 0 0 1-3-2.400Z" fill="${u('vb')}" ${K}/><path d="M50 50 82 36v50L50 72Z" fill="${W}" ${K}/><rect x="31" y="49" width="20" height="24" rx="7" fill="${u('vb')}" ${K}/><ellipse cx="82" cy="61" rx="5.500" ry="25" fill="#ffdcb8" ${K}/><path d="M54 53 78 42" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></g><path d="M93 42l5-4M96 54l6-1" stroke="#ffdcb8" stroke-width="3" stroke-linecap="round"/>`,
/* Lupe mit Ball */`<path d="m69 72 16 17" stroke="#00000066" stroke-width="13" stroke-linecap="round"/><path d="m69 72 16 17" stroke="${u('vs')}" stroke-width="10" stroke-linecap="round"/><path d="m69 72 16 17" stroke="#8e9aa4" stroke-width="10" stroke-linecap="round"/><path d="m71 71 14 15" stroke="#fff" stroke-opacity=".7" stroke-width="2.500" stroke-linecap="round"/><circle cx="54" cy="56" r="23" fill="#dff1ff" stroke="#00000066" stroke-width="9"/><circle cx="54" cy="56" r="23" fill="#f6fbff" stroke="${u('ms')}" stroke-width="6.500"/><g fill="#12345f"><path d="m54 47 8.500 6.200-3.200 10H48.700l-3.200-10Z"/><path d="M54 36.500l5 3-5 4-5-4ZM35.500 50l5 1-.5 5.500-5 2.500ZM72.500 50l-5 1 .5 5.500 5 2.500ZM43 73l2-5 5.500 1 .5 6ZM65 73l-2-5-5.500 1-.5 6Z"/></g><path d="M41 47a16 16 0 0 1 9-7" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>`,
/* Taktiktafel */`<rect x="34" y="34" width="52" height="60" rx="6" fill="${u('vg')}" ${K}/><rect x="39" y="41" width="42" height="48" rx="2.500" fill="#f8fcf8"/><rect x="49" y="29" width="22" height="11" rx="4" fill="${u('ms')}" ${K}/><path d="M39 65h42" stroke="#1e8a4c" stroke-width="1.600"/><circle cx="60" cy="65" r="7" fill="none" stroke="#1e8a4c" stroke-width="1.600"/><path d="m45 47 7 7m0-7-7 7" stroke="#c2272d" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="80" r="4" fill="none" stroke="#1d3f91" stroke-width="3"/><path d="M54 79c13 1 18-6 17-20" fill="none" stroke="#0b2216" stroke-width="2.800" stroke-linecap="round" stroke-dasharray="5 4"/><path d="m65.500 60 5.500-8 5 8.500Z" fill="#0b2216"/>`,
/* Stadion-Palast */`<path d="M60 31 91 50H29Z" fill="${u('vg')}" ${K}/><path d="M60 37 78 48H42Z" fill="#14153d" opacity=".35"/><circle cx="60" cy="44.500" r="3.400" fill="#fff6c2"/><rect x="31" y="51" width="58" height="5.500" rx="1.500" fill="${u('vg')}" ${K}/><g fill="${W}" ${K}><rect x="35" y="58" width="9" height="22" rx="1.500"/><rect x="48.500" y="58" width="9" height="22" rx="1.500"/><rect x="62.500" y="58" width="9" height="22" rx="1.500"/><rect x="76" y="58" width="9" height="22" rx="1.500"/></g><rect x="31" y="81" width="58" height="5" rx="1.500" fill="${u('vg')}" ${K}/><rect x="27" y="86.500" width="66" height="5.500" rx="1.500" fill="${u('vg')}" ${K}/>`,
/* Krone */`<g transform="translate(24 35) scale(1.125)">${crownIn('g')}</g>`];
const METS=['b','s','g','p','d'],mir=h=>`<g>${h}</g><g transform="matrix(-1 0 0 1 120 0)">${h}</g>`,EDGE='stroke="#12101f" stroke-opacity=".6" stroke-width="1.300" stroke-linejoin="round"';
/* Jede Stufe hat ihre eigene Form: Bronze schlicht, Silber mit Zacken, Gold mit Lorbeer, Platin mit Flügeln, Diamant mit Kristallen und Flügeln */
const wings=k=>mir([['M14 34C-4 30-20 18-28 4-31 24-20 42 12 52Z'],['M13 50C-4 49-18 41-27 30-27 48-14 62 12 67Z'],['M14 66C0 67-12 62-20 54-18 69-5 80 16 82Z']].map(p=>`<path d="${p}" fill="${u('v'+k)}" ${EDGE}/>`).join(''));
const spikes=k=>mir(`<path d="M12 22-5 12 1 34-8 42 12 58Z" fill="${u('v'+k)}" ${EDGE}/><path d="M13 76-1 82 20 98Z" fill="${u('v'+k)}" ${EDGE}/>`);
const crystals=mir([[26,16,-32,30],[12,92,-112,34],[30,114,-142,28]].map(([x,y,a,l])=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-8 4-6-${l-9} 0-${l} 6-${l-9} 8 4Z" fill="${u('vd')}" ${EDGE}/><path d="M0-${l} 0 4-8 4-6-${l-9}Z" fill="#fff" opacity=".45"/></g>`).join(''));
const gem=k=>`<g transform="translate(60 4)"><path d="M-13-4-7-12H7L13-4 0 12Z" fill="${u('v'+k)}" ${EDGE}/><path d="M-13-4H13M-5-4 0 12 5-4 0-12Z" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-opacity=".8" stroke-width="1"/></g>`;
const frame=(m,f)=>`<path d="${SH}" fill="#00000040" transform="translate(0 4)"/><path d="${SH}" fill="${u('m'+m)}" stroke="#1a1206" stroke-opacity=".7" stroke-width="2"/>
<path d="M60 7.500 106 23V65" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
<path d="${IN}" fill="${f}" stroke="#1a1206" stroke-opacity=".6" stroke-width="2"/>
<g clip-path="url(#fa-cs)"><path d="M21 20h78v24C74 40 46 50 21 66Z" fill="${u('gl')}" opacity=".55"/></g>`;
const rankIn=(i,v)=>{const m=METS[v],n=v+1,x0=60-(n-1)*6;let st='';for(let k=0;k<n;k++)st+=star(x0+k*12,i===5?100:102,5.8);
 return `${v===4?crystals+wings('d'):v===3?wings('p'):v===2?laurel('g'):v===1?spikes('s'):''}
${frame(m,u('f'+i))}
${ICON[i]}<g fill="${u('vg')}" stroke="#00000080" stroke-width=".9" stroke-linejoin="round">${st}</g>
<g clip-path="url(#fa-cs)"><rect class="fa-sh" x="-40" y="0" width="34" height="130" fill="${u('sh')}"/></g>
${i===5?`<g transform="translate(39.500 -14) scale(.64)">${crownIn(v<2?METS[v]:'g')}</g>`:v>2?gem(m):''}`};
/* Verdeckter Rang */
const mystery=cls=>wrap(VB,`<path d="${SH}" fill="#3a3458" stroke="#8d86b3" stroke-opacity=".55" stroke-width="2.500" stroke-dasharray="7 6"/><path d="${IN}" fill="#221b3d"/><text x="60" y="86" text-anchor="middle" font-family="Archivo,Impact,sans-serif" font-weight="900" font-size="62" fill="#b9b2dd">?</text>`,'fa-r '+(cls||''));
const VB='-30 -18 180 156';
const rank=(i,v=0,cls)=>wrap(VB,rankIn(i,v),'fa-r '+(cls||''));
/* Unbekannter Spieler: Silhouette mit Fragezeichen */
const secret=(m='g',cls)=>wrap('0 0 120 110',`<path d="M12 110c0-26 16-36 34-39V60C37 54 33 45 33 34 33 17 44 6 60 6s27 11 27 28c0 11-4 20-13 26v11c18 3 34 13 34 39Z" fill="${u('m'+m)}"/><text x="60" y="52" text-anchor="middle" font-family="Archivo,Impact,sans-serif" font-weight="900" font-size="44" fill="#12261a">?</text>`,cls);
const url=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace(/viewBox="\S+ \S+ (\S+) (\S+)"/,(m,w,h)=>`${m} width="${w*6}" height="${h*6}"`).replace(/(<svg [^>]*>)/,`$1<defs>${DEFS}</defs>`));
const img=svg=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=url(svg)});
return{rank,mystery,crown,throne,secret,url,img};
})();
