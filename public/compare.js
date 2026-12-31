/* Tagesvergleich: „Besser als X % heute“. Ohne Konto.
   Erst nach einem Tipp auf „Mit allen vergleichen“ wird das Ergebnis der Tagesliste (nur Tag + Anzahl richtiger Namen)
   an den Server geschickt und dort in einer Strichliste mitgezählt. Danach automatisch nach jeder Tagesliste, abschaltbar.
   CMP_URL ist im Prototyp leer (kein Server, Vergleich unsichtbar); tools/build.py setzt '/api/daily'. */
window.FanthronCompare=({S,save,esc,$,today})=>{
const CMP_URL='/api/daily';
const MIN=10; /* ab so vielen anderen Spielern gibt es Prozent, darunter den Platz */
const C=()=>S.cmp=S.cmp||{};
let data=null,busy=false,err=false;
const mine=()=>S.days[today()];
const valid=()=>data&&data.day===today()&&mine();
function calc(){if(!valid())return null;const me=mine().n,c=data.c,sum=a=>a.reduce((x,y)=>x+y,0);
 const below=sum(c.slice(0,me)),above=sum(c.slice(me+1)),others=Math.max(0,sum(c)-1),same=Math.max(0,others-below-above);
 return{me,N:mine().N,below,above,same,others,total:others+1,pct:others?Math.floor(100*below/others):0}}
async function load(){if(!CMP_URL||busy||!mine())return;busy=true;err=false;draw();const day=today(),n=mine().n;
 try{const first=C().sent!==day;
  const r=await fetch(first?CMP_URL:CMP_URL+'?day='+day,first?{method:'POST',body:JSON.stringify({day,n})}:{cache:'no-store'});
  if(!r.ok)throw 0;const j=await r.json();if(first){C().sent=day;save(S)}data={day,c:j.c}}catch{err=true}
 busy=false;draw()}
const pl=(n,a,b)=>`${n.toLocaleString('de-DE')} ${n===1?a:b}`;
function head(r){
 if(!r.others)return['Du bist heute der Erste!','Noch hat sich niemand sonst verglichen. Schick die Liste einem Freund.'];
 if(r.others<MIN)return[`Platz ${r.above+1} von ${r.total} heute`,`${r.same?`Gleich gut wie ${pl(r.same,'anderer Spieler','andere Spieler')}. `:''}Ab ${MIN} anderen Spielern siehst du hier Prozent.`];
 const cnt=`${pl(r.total,'Spieler','Spieler')} im Vergleich heute.`;
 if(!r.pct)return[`Platz ${r.above+1} von ${r.total.toLocaleString('de-DE')} heute`,cnt+' Morgen gibt es eine neue Liste.'];
 return[`Besser als ${r.pct} % heute`,(r.me===r.N?'Volle Punktzahl, mehr geht nicht. ':'')+cnt]}
function html(){
 if(!C().on)return`<b class="cmt">Wie gut waren die anderen heute?</b><button class="btn" type="button" data-act="Con">Mit allen vergleichen</button>
  <small>Dafür zählt Fanthron dein Ergebnis (${mine().n}/${mine().N}) ohne Namen und ohne Konto mit, ab dann nach jeder Tagesliste. Jederzeit abschaltbar.</small>`;
 const r=calc();
 if(!r)return err?`<b class="cmt">Vergleich gerade nicht erreichbar</b><button class="btn ghost" type="button" data-act="Cre">Nochmal versuchen</button>`:'<b class="cmt">Vergleich wird geladen …</b>';
 const h=head(r),c=data.c.slice(0,r.N+1),mx=Math.max(1,...c);
 return`<b class="cmt big">${h[0]}</b><small>${h[1]}</small>
 <div class="cmb" role="img" aria-label="Verteilung heute: ${c.map((x,i)=>`${i} richtig: ${x}`).join(', ')}">${c.map((x,i)=>`<span class="${i===r.me?'cmy':''}"><em>${x}</em><i style="height:${Math.round(4+52*x/mx)}px"></i><u>${i}</u></span>`).join('')}</div>
 <small>So viele Spieler hatten 0 bis ${r.N} Namen richtig. Gelb bist du. <button class="cml" type="button" data-act="Cre">Aktualisieren</button> <button class="cml" type="button" data-act="Coff">Vergleich ausschalten</button></small>`}
function draw(){const e=$('cmpEnd');if(e)e.innerHTML=mine()?html():'';
 const m=$('cmpHome');if(m){const r=calc();m.textContent=r?head(r)[0]:'';m.hidden=!r}}
/* nach der Runde: nur bei der Tagesliste */
function end(daily){$('cmpEnd')?.remove();if(!CMP_URL||!daily||!mine())return;
 const d=document.createElement('div');d.id='cmpEnd';d.className='cmp';d.setAttribute('aria-live','polite');$('endS').after(d);draw();if(C().on)load()}
/* Startseite: eine Zeile in der Tageslisten-Karte */
function home(){const day=document.querySelector('#start .day');if(!CMP_URL||!day||!C().on||!mine())return;
 const p=document.createElement('p');p.id='cmpHome';p.className='cmh';p.hidden=true;(day.querySelector('.play')||day.lastChild).before(p);draw();load()}
/* für Text und Bild: nur zeigen, wenn es etwas zum Angeben ist */
function brag(){const r=calc();return r&&r.others>=MIN&&r.pct>=50?`Besser als ${r.pct} % heute`:''}
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]')?.dataset.act;
 if(a==='Con'){C().on=true;save(S);load()}else if(a==='Cre')load();else if(a==='Coff'){C().on=false;save(S);data=null;draw()}});
const st=document.createElement('style');st.textContent=`
.cmp{margin:16px 0 0;padding:14px 16px;border-radius:14px;background:var(--panel);color:#e9f2ea}
.cmp small{display:block;font-size:13px;line-height:1.5;color:#ffffffb0;margin-top:6px}
.cmt{display:block;font-family:Archivo,sans-serif;font-stretch:112%;font-weight:900;font-size:19px;line-height:1.15}
.cmt.big{font-size:clamp(24px,6.5vw,32px);color:var(--lite)}
.cmp .btn{margin-top:10px}.cmp .btn.ghost{color:#fff;border-color:#ffffff66}
.cmb{display:flex;gap:6px;align-items:flex-end;margin:14px 0 4px;max-width:360px}
.cmb span{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:13px}
.cmb em,.cmb u{font-style:normal;text-decoration:none}.cmb em{color:#ffffffa0;font-size:12px}
.cmb i{display:block;width:100%;border-radius:4px 4px 0 0;background:#ffffff40}
.cmb .cmy i{background:#f4c400}.cmb .cmy u,.cmb .cmy em{color:#f4c400;font-weight:800}
.cml{background:none;border:0;padding:8px 6px 8px 0;min-height:40px;color:#ffffffd0;font:inherit;text-decoration:underline;cursor:pointer}
.cml:focus-visible{outline:3px solid #f4c400;outline-offset:2px}
.cmh{margin:0 0 4px;font-weight:800;color:var(--lite)}`;document.head.append(st);
return{end,home,brag}};
