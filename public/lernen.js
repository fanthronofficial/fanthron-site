/* Fanthron – Lernwert: „Wusstest du?“, Fehlertrainer und Wissensprofil.
   Alles liegt nur auf dem Gerät (localStorage). Wird von index.html mit FanthronLearn({...}) gestartet, vor quiz.js geladen.
   Kein Konto, keine Übertragung. */

/* ---------- „Wusstest du?“: Frage-ID → [Satz, Quellen]. Jeder Satz ist mit mindestens zwei Quellen geprüft.
   Fehlt eine Frage hier, zeigt die Seite einfach keinen Kasten. ---------- */
window.FanthronFacts={
 cl02:['Es war das erste Champions-League-Finale zwischen zwei deutschen Vereinen.','UEFA.com, Finals zwischen Vereinen aus einem Land; Wikipedia „2013 UEFA Champions League final“'],
 cl03:['Ein Jahr vorher war Robben noch der Pechvogel: Im Finale 2012 scheiterte er in der Verlängerung mit einem Elfmeter an Petr Čech.','UEFA.com, Finale 2012; Wikipedia „2012 UEFA Champions League final“'],
 cl04:['Didier Drogba war an allem beteiligt: Er glich in der 88. Minute aus, verschuldete in der Verlängerung einen Elfmeter und verwandelte am Ende den entscheidenden.','UEFA.com, Finale 2012; Wikipedia „2012 UEFA Champions League final“'],
 cl06:['Erfunden hat den Wettbewerb eine Zeitung: Gabriel Hanot von der französischen Sportzeitung L’Équipe schlug ihn vor.','UEFA.com, Saison 1955/56; Wikipedia „Gabriel Hanot“'],
 cl07:['Real lag in diesem Finale schon nach zehn Minuten 0:2 zurück.','UEFA.com, Finale 1956; Wikipedia „1956 European Cup final“'],
 cl08:['Beide Torschützen waren eingewechselt worden. Zwischen ihren Toren lagen nur rund zwei Minuten.','UEFA.com, Finale 1999; Wikipedia „1999 UEFA Champions League final“'],
 cl09:['Zidanes Bewacher Paul Lambert schrieb Geschichte: Er gewann den Titel als erster Brite mit einem Verein aus dem Ausland.','bundesliga.com, Finale 1997; Wikipedia „Paul Lambert“'],
 cl10:['Ricken war 20 und erst 16 Sekunden auf dem Platz. Der Lupfer war sein erster Ballkontakt.','bundesliga.com, Finale 1997; Wikipedia „1997 UEFA Champions League final“'],
 cl11:['Für die drei Tore zum 3:3 brauchte Liverpool nur sechs Minuten, von der 54. bis zur 60.','UEFA.com, Finale 2005; Wikipedia „2005 UEFA Champions League final“'],
 cl12:['Bei seinem ersten Titel 1995 mit Ajax war Seedorf erst 19 Jahre alt.','UEFA.com, Finale 1995; Wikipedia „Clarence Seedorf“'],
 cl13:['Ancelotti kannte das Gefühl schon als Spieler: Mit Milan gewann er den Titel 1989 und 1990.','UEFA.com, Carlo Ancelotti; Wikipedia „Carlo Ancelotti“'],
 cl15:['Zidane hatte die Mannschaft erst im Januar 2016 übernommen. Keine fünf Monate später hatte er den ersten Titel.','UEFA.com, Finale 2016; Wikipedia „Zinedine Zidane“'],
 cl17:['Alle sieben Tore schossen nur zwei Spieler: Ferenc Puskás traf viermal, Alfredo Di Stéfano dreimal.','UEFA.com, Finale 1960; Wikipedia „1960 European Cup final“'],
 cl18:['Bayern gewann in dieser Saison alle elf Spiele. Das hatte vorher noch kein Sieger geschafft.','fcbayern.com, Champions League 2020; Wikipedia „2019–20 UEFA Champions League“'],
 cl19:['PSG hatte schon 2025 gewonnen. Seit 1992 hat außer Real Madrid kein anderer Verein den Titel verteidigt.','UEFA.com, Finale 2026; Wikipedia „2026 UEFA Champions League final“'],
 cl20:['HSV-Trainer Ernst Happel holte den Titel als Erster mit zwei Vereinen: 1970 mit Feyenoord, 1983 mit Hamburg.','UEFA.com, Siegertrainer; Wikipedia „Ernst Happel“'],
 cl21:['1974 rettete Schwarzenbeck Bayern in der 120. Minute das 1:1 gegen Atlético. Das Finale wurde zwei Tage später wiederholt, als einziges überhaupt, und Bayern gewann 4:0.','UEFA.com, Finale 1974; Wikipedia „1974 European Cup final“'],
 de02:['Bis 1987 hieß der Rekordmeister nicht Bayern, sondern 1. FC Nürnberg.','bundesliga.com, 1. FC Nürnberg; Wikipedia „1. FC Nürnberg“'],
 de04:['Lewandowskis 41. Tor fiel in letzter Minute: am letzten Spieltag gegen Augsburg, in der 90. Minute.','fcbayern.com, Lewandowski 41; Wikipedia „Robert Lewandowski“'],
 de05:['Leverkusen blieb wettbewerbsübergreifend 51 Spiele ohne Niederlage. Die Serie riss ausgerechnet im Finale der Europa League: 0:3 gegen Atalanta.','UEFA.com, Europa-League-Finale 2024; Wikipedia „2023–24 Bayer 04 Leverkusen season“'],
 de06:['Als Alonso im Oktober 2022 anfing, stand Leverkusen auf Platz 17. Vorher hatte er nur die zweite Mannschaft von Real Sociedad trainiert.','bundesliga.com, Xabi Alonso; Wikipedia „Xabi Alonso“'],
 de08:['Trainer des BVB war Otto Rehhagel. Er wurde am nächsten Tag entlassen und bekam den Spitznamen „Torhagel“.','bundesliga.com, das 12:0; Wikipedia „Otto Rehhagel“'],
 de10:['Der erste Pokalsieger hieß 1935 aber 1. FC Nürnberg: 2:0 im Finale gegen Schalke.','dfb.de, DFB-Pokal-Sieger; Wikipedia „DFB-Pokal“'],
 de11:['Berlin bekam das Endspiel als Trost: Auf Druck des Ostblocks durfte die Stadt kein Spielort der EM 1988 werden.','dfb.de, Geschichte des Pokalfinals; Wikipedia „DFB-Pokal“'],
 de12:['Körbel debütierte mit 17 gegen Bayern und musste gleich Gerd Müller bewachen. Sein Abschiedsspiel verpasste er: Er war nach der vierten Gelben Karte gesperrt.','bundesliga.com, Karl-Heinz Körbel; Wikipedia „Karl-Heinz Körbel“'],
 de13:['Grafite (28) und Džeko (26) schossen in dieser Saison zusammen 54 Tore.','bundesliga.com, Wolfsburg 2009; Wikipedia „2008–09 Bundesliga“'],
 de14:['Rund vier Minuten lang feierte Schalke im eigenen Stadion den Titel, dann traf Andersson.','bundesliga.com, Saisonfinale 2001; Wikipedia „2000–01 Bundesliga“'],
 de15:['Schon am ersten Spieltag gewann der Aufsteiger 1:0 bei Bayern. Für Trainer Rehhagel war das besonders süß: Bayern hatte ihn 1996 entlassen.','bundesliga.com, Kaiserslautern 1998; Wikipedia „Otto Rehhagel“'],
 de17:['Die Idee kam aus England: Dort gab es schon ab 1981 drei Punkte für einen Sieg.','Wikipedia „Three points for a win“; BBC Science Focus'],
 de19:['Matthäus spielte bei fünf Weltmeisterschaften und wurde 1991 der erste Weltfußballer der FIFA.','FIFA.com, Lothar Matthäus; Wikipedia „Lothar Matthäus“'],
 wc04:['Löw schickte Götze mit einem Auftrag aufs Feld: „Zeig der Welt, dass du besser bist als Messi.“','BBC Sport, 14. Juli 2014; Wikipedia „2014 FIFA World Cup final“'],
 wc10:['Fabio Grosso wurde gleich doppelt zum Helden: Er traf im Halbfinale kurz vor Schluss gegen Deutschland und verwandelte im Finale den letzten Elfmeter.','FIFA.com, WM 2006; Wikipedia „Fabio Grosso“'],
 wc14:['1976 wurde es knapp kein Titel: Uli Hoeneß schoss im Elfmeterschießen übers Tor, dann lupfte Antonín Panenka den Ball frech in die Mitte. So heißt der Trick bis heute.','UEFA.com, Finale 1976; Wikipedia „UEFA Euro 1976 final“'],
 wc16:['Bierhoff war erst in der zweiten Halbzeit eingewechselt worden. Sein 2:1 war das erste Golden Goal der EM-Geschichte.','UEFA.com, Finale 1996; Wikipedia „UEFA Euro 1996 final“'],
 fcb14:['Der erste deutsche Ballon-d’Or-Sieger überhaupt war 1970 ebenfalls ein Bayern-Stürmer: Gerd Müller.','UEFA.com, Ballon-d’Or-Sieger; RSSSF, European Footballer of the Year'],
 bvb17:['Sammer schoss auch die letzten Tore der DDR: beide beim 2:0 in Belgien am 12. September 1990.','DFB-Datencenter; Wikipedia „Matthias Sammer“'],
 rm13:['Modrić war als Kind Kriegsflüchtling und lebte mit seiner Familie jahrelang in einem Hotel in Zadar.','FourFourTwo, „How refugee Modric rose to rule Russia 2018“; Wikipedia „Luka Modrić“'],
 fb02:['Seine Mitspieler suchte Gamper per Zeitungsanzeige: Sie erschien am 22. Oktober 1899 in „Los Deportes“.','fcbarcelona.com, „125 years since the ad in Los Deportes“; Wikipedia „Joan Gamper“'],
 fb12:['Als Baby wurde Yamal 2007 bei einem Fototermin für UNICEF mit dem jungen Lionel Messi fotografiert.','ESPN, „Destiny brought Messi, Yamal together“; Wikipedia „Lamine Yamal“'],
 fb13:['Arsenals Torwart Jens Lehmann flog schon nach 18 Minuten vom Platz: die erste Rote Karte in der Geschichte dieses Finales.','Guinness World Records; Wikipedia „2006 UEFA Champions League final“'],
 /* Top-5-Listen */
 'l:clfin':['Kein Verein verlor so viele dieser Endspiele wie Juventus: sieben von neun.','UEFA.com, Final-Statistik; Wikipedia „List of European Cup and UEFA Champions League finals“'],
 'l:cln':['Von 1977 bis 1982 ging der Titel sechsmal hintereinander nach England.','UEFA.com, Siegerliste; Wikipedia „List of European Cup and UEFA Champions League finals“'],
 'l:dm':['Der 1. FC Nürnberg war bis 1987 Rekordmeister, erst dann zog Bayern vorbei.','bundesliga.com, 1. FC Nürnberg; Wikipedia „1. FC Nürnberg“'],
 'l:pok':['Der erste Pokalsieger war 1935 der 1. FC Nürnberg: 2:0 gegen Schalke.','dfb.de, DFB-Pokal-Sieger; Wikipedia „DFB-Pokal“'],
 'l:bdo':['Michel Platini gewann ihn als Erster dreimal in Folge: 1983, 1984 und 1985.','UEFA.com, Ballon-d’Or-Sieger; RSSSF, European Footballer of the Year'],
 'l:dfbs':['Lothar Matthäus spielte bei fünf Weltmeisterschaften und wurde 1991 der erste Weltfußballer der FIFA.','FIFA.com, Lothar Matthäus; Wikipedia „Lothar Matthäus“'],
 'l:eml':['Michel Platini schoss 1984 neun Tore in nur fünf Spielen.','UEFA.com, EM 1984; Wikipedia „UEFA Euro 1984“']
};

window.FanthronLearn=function(X){
const {S,save,esc,go,crumb,$,rr,dayNum,quiz}=X;
S.qa=S.qa||{};S.fx=S.fx||{};S.fg=S.fg||0;
const F=window.FanthronFacts;
const fact=id=>{const f=F[id];return f?`<div class="wd"><b>💡 Wusstest du?</b><p>${esc(f[0])}</p><small>Quellen: ${esc(f[1])}</small></div>`:''};

/* ---------- Fragen-Verzeichnis ---------- */
let IX=null;const ix=()=>{if(!IX){IX=new Map();for(const [set,qs] of Object.entries(quiz().sets))for(const q of qs)IX.set(q[0],{q,set})}return IX};

/* ---------- Fehlertrainer: falsch → sofort fällig; 1. Mal richtig → nach 3 Tagen nochmal; 2. Mal richtig → gekonnt ---------- */
const PAUSE=3,ROUND=10;
function answer(id,ok){
 S.qa[id]=ok?1:0;const f=S.fx[id],d=dayNum();let r='';
 if(!ok){S.fx[id]={n:0,due:d};r='new'}
 else if(f){if(!f.n){S.fx[id]={n:1,due:d+PAUSE};r='once'}else if(f.due<=d){delete S.fx[id];S.fg++;r='done'}}
 head();return r}
const known=()=>Object.keys(S.fx).filter(id=>ix().has(id));
const due=()=>known().filter(id=>S.fx[id].due<=dayNum()).sort((a,b)=>S.fx[a].due-S.fx[b].due||S.fx[a].n-S.fx[b].n);
const pick=()=>due().slice(0,ROUND).map(id=>ix().get(id));
const fr=n=>n===1?'1 Frage':n+' Fragen';
/* Zeile unter der Antwort */
const line=r=>r==='new'?'<p class="fxl">🎯 Kommt in deinen Fehlertrainer.</p>':r==='once'?`<p class="fxl">🎯 Gut! In ${PAUSE} Tagen fragen wir dich noch einmal.</p>`:r==='done'?'<p class="fxl">🎯 Zweimal gewusst – diese Frage kannst du jetzt.</p>':'';
function waitTxt(){const w=known();if(!w.length)return '';const d=Math.min(...w.map(id=>S.fx[id].due))-dayNum();return d<=0?'':d===1?'morgen':`in ${d} Tagen`}

/* ---------- Wissensprofil: zählt je Frage die letzte Antwort ---------- */
const AREAS=[{id:'qcl',name:'Champions League',acc:'#1f5fd1'},{id:'qde',name:'Bundesliga & DFB',acc:'#d0202b'},{id:'qwc',name:"WM, EM & Ballon d'Or",acc:'#0f7a5a'}];
const MINA=5,MINT=20;
function profile(){
 const Z=quiz(),all=[...AREAS,...Z.clubs.map(c=>({...c,club:true}))].map(a=>{const qs=Z.sets[a.id],dn=qs.filter(q=>q[0] in S.qa),ok=dn.filter(q=>S.qa[q[0]]);
  return {...a,N:qs.length,n:dn.length,c:ok.length,p:dn.length>=MINA?Math.round(100*ok.length/dn.length):null,pts:ok.reduce((s,q)=>s+q[1],0),max:dn.reduce((s,q)=>s+q[1],0)}});
 const sum=k=>all.reduce((s,a)=>s+a[k],0),n=sum('n'),max=sum('max');
 const sc=n>=MINT?Math.round(1000*sum('pts')/max):null;
 return {all,areas:all.filter(a=>!a.club),clubs:all.filter(a=>a.club&&a.n).sort((a,b)=>(b.p??-1)-(a.p??-1)||b.n-a.n),n,N:sum('N'),sc,tier:sc==null?null:Z.tier(sc)}}

/* ---------- Seite ---------- */
const bar=a=>`<button class="lb" type="button" data-act="Lq" data-id="${a.id}" style="--tacc:${a.acc}"><span class="lbt"><b>${esc(a.name)}</b><span class="lbp">${a.p==null?'–':a.p+' %'}</span></span><span class="lbb"><i style="width:${a.p??0}%"></i></span><small>${a.p==null?`noch ${fr(MINA-a.n)} bis zu deinem Wert`:`${a.c} von ${a.n} richtig · ${a.N-a.n?fr(a.N-a.n)+' noch neu':'alle Fragen gesehen'}`}</small></button>`;
function trainBox(){const d=due().length,w=known().length;
 return `<section class="ltr" aria-labelledby="ltrT"><h2 id="ltrT">🎯 Fehlertrainer</h2>
 <p>${d?`<b>${fr(d)}</b> ${d===1?'wartet':'warten'} auf dich. Was du zweimal richtig beantwortest, mit ${PAUSE} Tagen Abstand, gilt als gekonnt.`:w?`Für heute alles geschafft. Die nächste Wiederholung kommt ${waitTxt()}.`:'Hier landet jede Quizfrage, die du falsch beantwortest, bis du sie kannst.'}</p>
 ${d?`<button class="play" type="button" data-act="Ltrain">${d>ROUND?`${ROUND} Fragen üben`:fr(d)+' üben'}</button>`:''}
 <small>${w?`${w} offen · `:''}${S.fg} gekonnt</small></section>`}
function page(){
 const P=profile(),rated=P.all.filter(a=>a.p!=null).sort((a,b)=>b.p-a.p),lo=rated.length>1&&rated[rated.length-1].p<rated[0].p?rated[rated.length-1]:null;
 return crumb('Startseite › Mein Wissen')+`<h1>Mein Wissen</h1>
 <div class="bw lsc"><div class="bwl">Dein Ballwissen gesamt</div>${P.sc==null?`<div class="bwt">Noch ${fr(MINT-P.n)} bis zu deinem Wert</div><div class="bwbar"><i style="width:${100*P.n/MINT}%"></i></div>`:
  `<div class="bwn">${P.sc}<small> / 1000</small></div><div class="bwt">${esc(P.tier[1])}</div><div class="bwbar"><i style="width:${P.sc/10}%"></i></div>`}
  <div class="bwq">${P.n} von ${P.N} Fragen beantwortet${rated.length?` · am stärksten: ${esc(rated[0].name)}`:''}</div></div>
 ${rated.length?'<button class="btn" type="button" data-act="Limg">Profil als Bild teilen</button>':''}
 ${trainBox()}
 <h2 class="lbl">Bereiche</h2><div class="lbs">${P.areas.map(bar).join('')}</div>
 <h2 class="lbl">Vereine</h2>${P.clubs.length?`<div class="lbs">${P.clubs.map(bar).join('')}</div>`:'<p class="setq">Spiel „Kenne deinen Verein“, dann erscheint hier dein Verein.</p>'}
 ${lo?`<p class="setq" style="margin-top:14px">Hier holst du am meisten auf: <b>${esc(lo.name)}</b>. Tippe auf den Balken, um zu üben.</p>`:''}
 <p class="note">Es zählt immer deine letzte Antwort auf eine Frage, schwere Fragen zählen beim Ballwissen mehr. Antworten von früher sind nicht dabei. Alles bleibt auf diesem Gerät.</p>`}
/* Knopf in der Kopfleiste, auf jeder Seite: rote Zahl = Fragen, die im Fehlertrainer fällig sind; ab 600 px auch das Ballwissen */
function head(){const b=$('know');if(!b)return;const d=due().length,P=profile();
 b.innerHTML=`<span aria-hidden="true">🧠</span>${P.sc!=null?`<span class="kn" aria-hidden="true">${P.sc}</span>`:''}${d?`<span class="kd" aria-hidden="true">${d>9?'9+':d}</span>`:''}`;
 b.setAttribute('aria-label','Mein Wissen'+(P.sc!=null?`, Ballwissen ${P.sc} von 1000`:'')+(d?`, ${fr(d)} im Fehlertrainer`:''));b.title='Mein Wissen'}

/* ---------- Teilen-Bild 1080×1920 ---------- */
async function image(){
 try{await document.fonts.load('900 80px Archivo');await document.fonts.load('600 40px Inter')}catch{}
 const P=profile(),W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 let g=c.createLinearGradient(0,0,0,H);{const k=window.FanthronLook?.g||['#0d2a19','#04110a'];g.addColorStop(0,k[0]);g.addColorStop(1,k[1])}c.fillStyle=g;c.fillRect(0,0,W,H);
 g=c.createRadialGradient(W/2,-200,50,W/2,-200,1300);g.addColorStop(0,'rgba(255,251,224,.35)');g.addColorStop(1,'rgba(255,251,224,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#f4c400';c.fillRect(0,0,W,18);window.FanthronLook?.crown(c,W);
 c.font='900 64px Archivo, Impact, sans-serif';const wa=c.measureText('FAN').width,wb=c.measureText('THRON').width;
 c.textAlign='left';c.fillStyle='#fff';c.fillText('FAN',W/2-(wa+wb)/2,150);c.fillStyle='#f4ff5f';c.fillText('THRON',W/2-(wa+wb)/2+wa,150);
 c.textAlign='center';c.fillStyle='rgba(255,255,255,.75)';c.font='600 40px Inter, sans-serif';c.fillText('Mein Fußballwissen',W/2,215);
 let y=330;
 if(P.sc!=null){c.fillStyle='#f4ff5f';c.font='900 230px Archivo, Impact, sans-serif';c.fillText(String(P.sc),W/2,480);
  c.fillStyle='rgba(255,255,255,.7)';c.font='700 40px Inter, sans-serif';c.fillText('BALLWISSEN VON 1000',W/2,550);
  c.fillStyle='#fff';c.font='900 70px Archivo, Impact, sans-serif';c.fillText(P.tier[1].toUpperCase(),W/2,645);y=760}
 const rows=[...P.areas.filter(a=>a.p!=null),...P.clubs.filter(a=>a.p!=null)].slice(0,P.sc!=null?6:8),st=Math.min(170,Math.floor((1660-y)/Math.max(rows.length,1)));
 rows.forEach((a,i)=>{const t=y+i*st+Math.max(0,(1660-y-rows.length*st)/2),x=110,w=W-220;
  c.textAlign='left';c.fillStyle='#fff';c.font='800 44px Archivo, sans-serif';c.fillText(a.name,x,t+40);
  c.textAlign='right';c.fillStyle='#f4ff5f';c.font='900 56px Archivo, Impact, sans-serif';c.fillText(a.p+' %',x+w,t+42);
  rr(c,x,t+66,w,30,15);c.fillStyle='rgba(255,255,255,.15)';c.fill();
  if(a.p){rr(c,x,t+66,Math.max(30,w*a.p/100),30,15);c.fillStyle=a.p>=70?'#2fbf6a':a.p>=40?'#f4c400':'#ff4d4d';c.fill()}});
 c.textAlign='center';const ft='Und was weißt du? fanthron.de';c.font='900 50px Archivo, sans-serif';const pw=c.measureText(ft).width+100;c.fillStyle='#f4c400';rr(c,W/2-pw/2,1710,pw,110,55);c.fill();c.fillStyle='#111';c.fillText(ft,W/2,1782);
 return cv}
async function share(){
 const cv=await image(),blob=await new Promise(r=>cv.toBlob(r,'image/png')),file=blob&&new File([blob],'fanthron-wissen.png',{type:'image/png'});
 window.FanthronStats?.track('share',{via:'profil'});
 try{if(file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:'Mein Fußballwissen auf Fanthron. Und was weißt du? https://fanthron.de/'});return}}catch(e){if(e&&e.name==='AbortError')return}
 const d=document.createElement('div');d.className='sheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Wissensprofil als Bild');
 d.innerHTML=`<div class="box"><img alt="Dein Wissensprofil als Bild" src="${cv.toDataURL('image/png')}"><p>Lange drücken bzw. Rechtsklick, um das Bild zu speichern – dann in TikTok oder Instagram hochladen.</p><div class="acts"><button class="btn ghost" type="button" data-x>Schließen</button></div></div>`;
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.remove()});
 document.addEventListener('keydown',function k(e){if(e.key==='Escape'){d.remove();document.removeEventListener('keydown',k)}});
 document.body.appendChild(d);d.querySelector('[data-x]').focus()}

function train(){if(!due().length){go({v:'learn'});return}go({v:'learn',topic:'qtrain'});quiz().train(pick())}
function act(a,b){
 if(a==='Ltrain')train();
 else if(a==='Limg')share();
 else if(a==='Lq'){const id=b.dataset.id;go(AREAS.some(x=>x.id===id)?{v:'qsetup',topic:id}:{v:'qsetup',topic:'qvr',club:id,k:true})}}
/* Text am Ende einer Trainer-Runde */
const endLine=res=>{const n=k=>res.filter(x=>x===k).length,a=[];if(n('done'))a.push(`${fr(n('done'))} gekonnt`);if(n('once'))a.push(`${fr(n('once'))} auf dem Weg, Wiederholung in ${PAUSE} Tagen`);if(n('new'))a.push(`${fr(n('new'))} noch offen`);
 return a.join(' · ')+'.'};

const st=document.createElement('style');st.textContent=`
.wd{margin-top:12px;padding:12px 14px;border-radius:14px;background:light-dark(#fff6cf,#2c2a10);color:var(--ink);border:1px solid light-dark(#e6cf6a,#5d571f)}
.qfb.qfb .wd b{color:var(--ink)}#qnext{order:-1;flex:1 1 100%}.wd p{margin:4px 0 0;font-size:16px;line-height:1.45;text-wrap:pretty}.wd small{display:block;margin-top:6px;font-size:12px;color:var(--soft)}
.fxl{margin:8px 0 0;font-size:14px;font-weight:600;color:var(--soft)}
.know{position:relative}.know .kn{display:none}.kd{position:absolute;top:-5px;right:-5px;min-width:20px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:#c8102e;color:#fff;border:2px solid var(--bg);font:800 11px/16px Inter,sans-serif;text-align:center}
@media(min-width:600px){.know:has(.kn){display:inline-flex;align-items:center;gap:6px;width:auto;padding:0 12px}.know .kn{display:inline;font:900 17px Archivo,sans-serif}}
@media(max-width:480px){.kd{top:-3px;right:-3px}}
.lsc{margin-bottom:14px}.wd+.fxl{margin-top:10px}.lsc .bwq{margin-top:8px}
.ltr{margin:18px 0 0;padding:16px;border-radius:16px;border:2px solid var(--line);background:var(--card)}.ltr h2{margin:0;font-size:20px}.ltr p{margin:6px 0 10px}.ltr small{display:block;margin-top:8px;color:var(--soft)}
.lbs{display:grid;gap:10px}
.lb{display:block;width:100%;padding:12px 14px;text-align:left;border-radius:14px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer}
.lb:hover{border-color:var(--ink)}.lb:focus-visible{outline:3px solid #f4c400;outline-offset:2px}
.lbt{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.lbp{font-family:Archivo,sans-serif;font-weight:900;font-size:20px;font-variant-numeric:tabular-nums}
.lbb{display:block;height:10px;margin:6px 0;border-radius:5px;background:var(--line);overflow:hidden}.lbb i{display:block;height:100%;border-radius:5px;background:var(--tacc)}
.lb small{color:var(--soft);font-size:13px}
#qend.train :is(#qimg,#qcopy,#qduel,#bwm){display:none}`;document.head.appendChild(st);
return {fact,answer,line,page,head,act,train,endLine,due};
};
