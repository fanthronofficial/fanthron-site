/* Sammelalbum: Karten durch Spielen freischalten. Nur Text, keine Fotos, keine Wappen, kein Zufall, nichts zu kaufen.
   Alles bleibt auf dem Gerät (S.alb).
   Spielerkarten entstehen automatisch aus den Ranking-Listen: Wer einen Namen errät, bekommt die Karte und den Rekord aus dieser Liste.
   Stufe = Zahl der Listen, in denen der Spieler steht: 3+ Gold, 2 Silber, 1 Bronze. Werte kommen immer aus der Liste (nur eine Stelle zu pflegen). */
/* Emoji und Spruch je Karte. Eigene, augenzwinkernde Texte von Fanthron, keine Zitate der Spieler
   (Ausnahmen, bekannte Sprüche: Beckenbauer, Kahn, Ronaldo „Siuuu“, Henry „Va va voom“, Fangesang „Rudi Völler“).
   Schlüssel = Name wie in der Ranking-Liste bzw. Kennung der Sonderkarte. Neue Spieler ohne Eintrag bekommen ⚽ ohne Spruch. */
const SAY={
 'Cristiano Ronaldo':['🐐','Siuuu! Mehr muss man nicht sagen.'],
 'Lionel Messi':['🪄','Der Ball klebt, der Gegner staunt.'],
 'Gerd Müller':['💣','Kleine Drehung, großer Knall.'],
 'Harry Kane':['🎯','Ein Schuss, ein Ziel, ein Tor.'],
 'Thomas Müller':['🧭','Findet Räume, die es gar nicht gibt.'],
 'Robert Lewandowski':['🤖','Die Tormaschine läuft ohne Wartung.'],
 'Karim Benzema':['🐈','Leise anschleichen, eiskalt zuschlagen.'],
 'Kylian Mbappé':['⚡','Schneller, als du seinen Namen tippst.'],
 'Miroslav Klose':['🤸','Erst das Tor, dann der Salto.'],
 'Michel Platini':['🎩','Zehner mit Zylinder: pure Eleganz.'],
 'Manuel Neuer':['🧤','Torwart, Libero, Spielmacher. In einem.'],
 'Ronaldo':['👽','Übersteiger, Übersteiger, Tor.'],
 'Raúl':['💍','Kuss auf den Ring, Tor im Kasten.'],
 'Carlo Ancelotti':['🤨','Eine Augenbraue sagt mehr als jede Taktiktafel.'],
 'Pep Guardiola':['🧠','Erklärt dir Fußball, bis der Kopf raucht.'],
 'Lukas Podolski':['🚀','Linke Klebe, rechtes Herz.'],
 'Alan Shearer':['🙋','Tor, Arm hoch, fertig.'],
 'Antoine Griezmann':['🕺','Trifft und tanzt.'],
 'Álvaro Morata':['🧳','Koffer packen, weitertreffen.'],
 'Wayne Rooney':['🥊','Mit dem Kopf durch jede Abwehr.'],
 'Klaus Fischer':['🚲','Fahrrad fahren in der Luft.'],
 'Jupp Heynckes':['🎖️','Don Jupp: erst Tore, dann Titel.'],
 'Manfred Burgsmüller':['🦊','Schlitzohr im Strafraum.'],
 'Johan Cruyff':['🌀','Einmal gedreht, alle verwirrt.'],
 'Marco van Basten':['📐','Unmöglicher Winkel? Genau sein Ding.'],
 'Francisco Gento':['🌪️','Linksaußen mit Rückenwind.'],
 'Luka Modrić':['🎼','Dirigiert mit dem Außenrist.'],
 'Dani Carvajal':['🧱','An ihm vorbei? Viel Glück.'],
 'Toni Kroos':['📏','Pässe wie mit dem Lineal gezogen.'],
 'Nacho':['🔧','Wird gebraucht, ist da, passt.'],
 'Alfredo Di Stéfano':['🏹','Der blonde Pfeil trifft immer.'],
 'Santillana':['🦘','Beim Kopfball eine Etage höher.'],
 'Bob Paisley':['🫖','Ganz ruhig zu ganz großen Pokalen.'],
 'Zinédine Zidane':['🩰','Fußball als Ballett.'],
 'Luis Enrique':['🔥','Pressing ist eine Lebenseinstellung.'],
 'Alex Ferguson':['⏱️','Nachspielzeit? Seine Lieblingszeit.'],
 'Arsène Wenger':['🎓','Der Professor bittet zum Kurzpass.'],
 'José Mourinho':['😎','Bescheidenheit können andere.'],
 'Iker Casillas':['😇','San Iker hält auch das Unhaltbare.'],
 'Lothar Matthäus':['⚙️','Der Motor läuft und läuft und läuft.'],
 'Jürgen Klinsmann':['🏊','Nach dem Tor geht es baden.'],
 'Rudi Völler':['🌬️','Es gibt nur ein’ Rudi Völler!'],
 'Bobby Charlton':['💥','Aus der Distanz am liebsten.'],
 'Gary Lineker':['🤝','Fair gespielt, frech getroffen.'],
 'Jimmy Greaves':['🥷','Kaum gesehen, schon getroffen.'],
 'Olivier Giroud':['🦂','Trifft auch, wenn er falsch herum steht.'],
 'Thierry Henry':['🏎️','Va va voom!'],
 'Neymar':['🎪','Manege frei für den Trickser.'],
 'Pelé':['👑','O Rei. Der König. Punkt.'],
 'Romário':['🍬','Im Strafraum wie im Süßwarenladen.'],
 'Zico':['🎨','Malt Freistöße in den Winkel.'],
 'David Villa':['⚔️','El Guaje fackelt nicht lange.'],
 'Fernando Torres':['👦','El Niño: jung im Namen, groß im Strafraum.'],
 'David Silva':['🧵','Fädelt Pässe durchs Nadelöhr.'],
 'Memphis Depay':['🦁','Breite Brust, lautes Brüllen.'],
 'Robin van Persie':['🕊️','Abflug! Und der Ball ist drin.'],
 'Klaas-Jan Huntelaar':['🔭','The Hunter hat sein Ziel im Blick.'],
 'Patrick Kluivert':['🌟','Früh gestartet, hell geleuchtet.'],
 'Dennis Bergkamp':['🧊','Ballannahme zum Einrahmen.'],
 'Arjen Robben':['↩️','Jeder weiß, was kommt. Keiner hält ihn auf.'],
 'Gabriel Batistuta':['🎸','Batigol: jeder Schuss ein Rocksong.'],
 'Sergio Agüero':['⌛','93:20. Mehr Drama geht nicht.'],
 'Lautaro Martínez':['🐂','El Toro nimmt Anlauf.'],
 'Hernán Crespo':['🍝','Tore à la Serie A.'],
 'Mohamed Salah':['👟','Ägyptens König auf der Überholspur.'],
 'Andrew Cole':['🥁','Abpraller? Danke, nehme ich.'],
 'Telmo Zarra':['📻','Tore aus der Zeit, als man noch Radio hörte.'],
 'Hugo Sánchez':['🌶️','Scharf geschossen, mit Salto serviert.'],
 'Karl-Heinz Rummenigge':['💪','Tempo, Kraft und ab durch die Mitte.'],
 'Roland Wohlfarth':['🥨','Tore gehören zu Bayern wie die Brezn.'],
 'Sepp Maier':['🐱','Die Katze von Anzing landet immer beim Ball.'],
 'Oliver Kahn':['🌋','Weiter, immer weiter!'],
 'beckenbauer':['👑','Schau’n mer mal, dann seh’n mer scho.'],
 'jaschin':['🕷️','Die Schwarze Spinne hat acht Arme.'],
 'maldini':['🛡️','Verteidigen kann auch schön sein.'],
 'maradona':['✋','Ein bisschen Hand, ganz viel Fuß.'],
 'goetze':['🌠','Ein Abend, den keiner vergisst.'],
 'iniesta':['🤫','Leiser Typ, lautestes Tor Spaniens.'],
 'brehme':['🥶','Elf Meter, null Nerven.'],
 'eusebio':['🐆','Der Panther ist los.']
};
window.FanthronAlbum=({S,tile,save,esc,go,crumb,$,nav,LISTS,isTeam,TOPICS,rank,secret})=>{
/* Sonderkarten: [id, Name, Unterzeile, Fakt, Bedingung, Prüfung]. Je zwei Quellen, geprüft am 31.12.2026:
   Beckenbauer: fifa.com, dfb.de · Maradona: fifa.com, web.de · Jaschin: si.com, Wikipedia · Iniesta: guinnessworldrecords.com, evangelisch.de
   Götze: tt.com, si.com · Brehme: dfb.de, fifa.com · Maldini: uefa.com, acmilan.com · Eusébio: espn.com, uefa.com */
const team=()=>S.tm||{};
const SP=[
 ['beckenbauer','Franz Beckenbauer','Deutschland · „Der Kaiser“','Weltmeister 1974 als Kapitän und 1990 als Teamchef.','Spiel 3 Tage in Folge die Tagesliste',()=>S.best>=3],
 ['jaschin','Lew Jaschin','Sowjetunion · Dynamo Moskau','Gewann 1963 als bisher einziger Torwart den Ballon d’Or.','Spiel 7 Tage in Folge die Tagesliste',()=>S.best>=7],
 ['maldini','Paolo Maldini','Italien · AC Mailand','Gewann fünfmal die Champions League und spielte 25 Saisons für Milan.','Spiel 14 Tage in Folge die Tagesliste',()=>S.best>=14],
 ['maradona','Diego Maradona','Argentinien · WM 1986','Schoss im Viertelfinale 1986 beide Tore zum 2:1 gegen England: erst die „Hand Gottes“, dann das Tor des Jahrhunderts.','Spiel 30 Tage in Folge die Tagesliste',()=>S.best>=30],
 ['goetze','Mario Götze','Deutschland · WM 2014','Kam im WM-Finale 2014 in der 88. Minute rein und traf in der 113. zum 1:0 gegen Argentinien.','Schaffe eine Tagesliste komplett',()=>Object.values(S.days).some(d=>d.n===d.N)],
 ['iniesta','Andrés Iniesta','Spanien · WM 2010','Schoss Spanien im WM-Finale 2010 in der 116. Minute zum 1:0 gegen die Niederlande.','Schaffe ein Quiz ohne Fehler',()=>A.q],
 ['brehme','Andreas Brehme','Deutschland · WM 1990','Verwandelte im WM-Finale 1990 in der 85. Minute den Elfmeter zum 1:0 gegen Argentinien.','Schaffe „Kenne deinen Verein“ ohne Fehler',()=>A.k],
 ['eusebio','Eusébio','Portugal · WM 1966','Wurde bei der WM 1966 mit neun Toren Torschützenkönig.','Gewinne im Mannschafts-Modus gegen den Computer',()=>TEAMWIN()]];
const TEAMWIN=()=>{const t=team();return(t.wins||0)+(t.dwins||0)>0};
/* Spielerkarten aus den Listen */
const P={};LISTS.forEach(l=>{if(!isTeam(l))l.p.forEach((p,i)=>{(P[p[0]]=P[p[0]]||{name:p[0],sub:'',recs:[]}).recs.push({l,r:rank(p,i),v:p[1]});if(!P[p[0]].sub)P[p[0]].sub=p[3]})});
const CARDS=Object.values(P).map(c=>({...c,tier:c.recs.length>=3?'g':c.recs.length===2?'s':'b'}));
const TOTAL=CARDS.length+SP.length,TN={x:'Sonderkarten',g:'Gold',s:'Silber',b:'Bronze'};
const fresh=!S.alb;const A=S.alb=S.alb||{};A.c=A.c||{};A.s=A.s||{};
const add=(name,id)=>{const a=A.c[name]=A.c[name]||[];if(a.includes(id))return 0;a.push(id);return a.length===1?2:1};
/* Wer schon gespielt hat, bekommt Karten für komplett geschaffte Tageslisten nachträglich */
if(fresh){Object.values(S.days).forEach(d=>{const l=d.n===d.N&&LISTS.find(x=>x.id===d.id);if(l&&!isTeam(l))l.p.forEach(p=>add(p[0],l.id))});save(S)}
const say=k=>SAY[k]||['⚽',''],emo=k=>`<span class="ae" aria-hidden="true">${say(k)[0]}</span>`,line=(k,c)=>say(k)[1]?`<${c==='aq2'?'p':'small'} class="${c}">${esc(say(k)[1])}</${c==='aq2'?'p':'small'}>`:'';
const has=c=>!!A.c[c.name];
const got=c=>c.recs.filter(r=>(A.c[c.name]||[]).includes(r.l.id));
const count=()=>CARDS.filter(has).length+SP.filter(x=>A.s[x[0]]).length;
function special(){const n=SP.filter(x=>!A.s[x[0]]&&x[5]());if(!n.length)return[];n.forEach(x=>A.s[x[0]]=1);save(S);return n.map(x=>x[1])}
function toast(names){if(!names.length)return;$('albT')?.remove();const b=document.createElement('button');b.id='albT';b.type='button';b.className='albt';b.dataset.act='Aopen';b.setAttribute('role','status');
 b.innerHTML=`<span aria-hidden="true">🏅</span><span><b>${names.length===1?'Neue Sonderkarte':names.length+' neue Sonderkarten'}</b>${esc(names.join(', '))}</span>`;
 document.body.append(b);setTimeout(()=>b.remove(),6000)}
const check=()=>toast(special());
/* Ende einer Ranking-Runde: nur selbst erratene Namen zählen */
function end(L,found){$('albEnd')?.remove();const neu=[],rec=[];
 if(!isTeam(L))[...found].forEach(i=>{const n=L.p[i][0];if(!P[n]?.recs.some(x=>x.l===L))return;const r=add(n,L.id);if(r===2)neu.push(n);else if(r===1)rec.push(n)});
 if(neu.length||rec.length)save(S);const sp=special();neu.push(...sp);
 if(!neu.length&&!rec.length)return;
 const d=document.createElement('div');d.id='albEnd';d.className='albe';
 d.innerHTML=(neu.length?`<b>🏅 ${neu.length===1?'Neue Karte':neu.length+' neue Karten'}</b><p>${neu.map(n=>`${say(SP.find(x=>x[1]===n)?.[0]||n)[0]} ${esc(n)}`).join(', ')}</p>`:'')+(rec.length?`<b>${rec.length===1?'Neuer Rekord auf deiner Karte':'Neue Rekorde auf deinen Karten'}</b><p>${rec.map(esc).join(', ')}</p>`:'')+`<button class="btn ghost" type="button" data-act="Aopen">Zum Album (${count()}/${TOTAL})</button>`;
 document.querySelector('#end .acts').before(d)}
/* Quiz ohne Fehler erkennen, ohne quiz.js zu ändern */
{const q=$('qend');let was=false;new MutationObserver(()=>{const w=q.classList.contains('on')&&q.classList.contains('win')&&document.querySelectorAll('#qprog .qd').length>=10;if(w&&!was){A[nav().k?'k':'q']=1;save(S);setTimeout(check,document.querySelector('.party')?3000:300)}was=w}).observe(q,{attributes:true,attributeFilter:['class']})}
/* Karten vom „Geheimspieler der Woche“ (secret.js). Eigener Zähler: verpasste Wochen sollen das Album nicht unvollständig machen.
   100 Punkte = Gold, 80/60 = Silber, sonst Bronze. Namen kommen erst hierher, wenn sie erraten oder aufgelöst sind. */
const secs=()=>secret?.().cards?.()||[];
const secN=()=>secs().filter(x=>x.tier).length;
const cardG=x=>x.tier?`<button class="ac ${x.tier}" type="button" data-act="Asec" data-w="${x.w}"><span class="ae" aria-hidden="true">${x.e}</span><small>🕵️ Geheimspieler</small><b lang="de">${esc(x.n)}</b><small class="as">${esc(x.l)}</small><span class="av">${x.pts}<i>Punkte</i></span><small class="al">Erraten am ${x.day}</small></button>`
 :`<button class="ac off" type="button" data-act="Gopen"><span class="aq" aria-hidden="true">🕵️</span><small>${x.n?'Verpasst:':'Gerade gesucht:'}</small><small class="al">${x.n?esc(x.n):'Wer bin ich?'}</small></button>`;
/* Ansicht */
const pct=()=>Math.round(100*count()/TOTAL);
const cardP=c=>{if(!has(c)){const l=c.recs[0].l;return`<button class="ac off" type="button" data-act="Alist" data-id="${l.id}" aria-label="Karte fehlt noch. Steckt in: ${esc(l.tab)}"><span class="aq" aria-hidden="true">?</span><small>Steckt in:</small><small class="al">${esc(l.tab)}</small></button>`}
 const g=got(c),r=g[0];return`<button class="ac ${c.tier}" type="button" data-act="Acard" data-n="${esc(c.name)}">${emo(c.name)}<small>${esc(c.sub.split(' · ')[0])}</small><b lang="de">${esc(c.name)}</b>${line(c.name,'as')}<span class="av">${r.v}<i>${esc(r.l.unit)}</i></span><small class="al">${esc(r.l.tab)}</small><span class="ad" role="img" aria-label="${g.length} von ${c.recs.length} Rekorden gefunden">${c.recs.map((_,i)=>`<i class="${i<g.length?'on':''}"></i>`).join('')}</span></button>`};
const cardS=x=>A.s[x[0]]?`<button class="ac x" type="button" data-act="Aspec" data-id="${x[0]}">${emo(x[0])}<small>${esc(x[2].split(' · ')[0])}</small><b>${esc(x[1])}</b>${line(x[0],'as')}<small class="af">${esc(x[3])}</small></button>`
 :`<div class="ac off"><span class="aq" aria-hidden="true">?</span><small>So bekommst du sie:</small><small class="al">${esc(x[4])}</small></div>`;
function render(){const f=nav().f||'all',ok=(h)=>f==='all'||(f==='has')===!!h;
 const sec=(k,items,n)=>items.length?`<h2 class="sec">${TN[k]} <span class="cnt">${n}</span></h2><div class="ag">${items.join('')}</div>`:'';
 const fb=(k,t)=>`<button class="tab" type="button" data-act="Afilt" data-f="${k}" aria-pressed="${f===k}">${t}</button>`;
 const gs=secs(),gl=gs.filter(x=>ok(x.tier));
 const body=(gl.length?`<h2 class="sec">Geheimspieler <span class="cnt">${secN()} gesammelt</span></h2><div class="ag">${gl.map(cardG).join('')}</div>`:'')+sec('x',SP.filter(x=>ok(A.s[x[0]])).map(cardS),`${SP.filter(x=>A.s[x[0]]).length}/${SP.length}`)+
  ['g','s','b'].map(k=>{const all=CARDS.filter(c=>c.tier===k);return sec(k,[...all.filter(has),...all.filter(c=>!has(c))].filter(c=>ok(has(c))).map(cardP),`${all.filter(has).length}/${all.length}`)}).join('');
 return crumb('Startseite › Sammelalbum')+`<h1>Sammelalbum</h1><p class="setq">Errate im Ranking einen Namen und du bekommst seine Karte. Die kleinen Kreise zeigen, wie viele Rekorde des Spielers du schon gefunden hast.</p>
 <div class="abar" role="img" aria-label="${count()} von ${TOTAL} Karten"><i style="width:${pct()}%"></i></div><p class="note"><b>${count()} von ${TOTAL}</b> Karten gesammelt</p>
 <div class="chips" role="group" aria-label="Karten filtern">${fb('all','Alle')}${fb('has','Gesammelt')}${fb('miss','Fehlt noch')}</div>
 ${body||'<p class="setq">Hier ist noch nichts. Spiel eine Liste im Ranking, dann füllt sich dein Album.</p>'}
 <p class="note">Dein Album ist nur auf diesem Gerät gespeichert.</p>`}
const tileH=()=>{check();return tile({em:'🏅',nm:'Sammel&shy;album',name:'Sammelalbum',sub:`${count()} von ${TOTAL} Karten${secN()?` + ${secN()} geheime`:''}`,acc:'#0f6b4f',act:'Aopen'})};
function after(){check()}
function sheet(cls,h){document.querySelector('.sheet')?.remove();const last=document.activeElement,d=document.createElement('div');d.className='sheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','acT');
 d.innerHTML=`<div class="box abox ${cls}">${h}<div class="acts"><button class="btn ghost" type="button" data-x>Schließen</button></div></div>`;
 const close=()=>{d.remove();last?.focus?.()};
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))close()});d.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 document.body.append(d);d.querySelector('[data-x]').focus()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='Aopen'){$('albT')?.remove();go({v:'album'})}
 else if(a==='Afilt')go({v:'album',f:b.dataset.f});
 else if(a==='Alist'){const id=b.dataset.id,t=TOPICS.find(x=>x.ids.includes(id)),c=t.clubs&&t.clubs.find(x=>x.ids&&x.ids.includes(id));go({v:'setup',topic:t.id,club:c?.id,list:id,al:1})}
 else if(a==='Acard'){const c=CARDS.find(x=>x.name===b.dataset.n),g=got(c),m=c.recs.length-g.length;
  sheet(c.tier,`<p>${TN[c.tier]}-Karte · ${esc(c.sub)}</p><div class="aeb" aria-hidden="true">${say(c.name)[0]}</div><h2 id="acT">${esc(c.name)}</h2>${line(c.name,'aq2')}<ul class="arl">${g.map(r=>`<li><b>Platz ${r.r}</b><span>${esc(r.l.tab)}</span><b>${r.v} ${esc(r.l.unit)}</b></li>`).join('')}</ul><p>${m?`Noch ${m} ${m===1?'Rekord':'Rekorde'} in anderen Listen versteckt.`:'Alle Rekorde gefunden!'}</p>`)}
 else if(a==='Asec'){const x=secs().find(y=>y.w===+b.dataset.w);if(!x?.tier)return;
  sheet(x.tier,`<p>${TN[x.tier]}-Karte · Geheimspieler der Woche</p><div class="aeb" aria-hidden="true">${x.e}</div><h2 id="acT">${esc(x.n)}</h2><p class="aq2">${esc(x.l)}</p><p class="aft">Erraten am ${x.day} mit ${x.pts} Punkten.</p>${x.tier==='g'?'<p>Gold gibt es nur für alle, die ihn schon am Montag erkennen.</p>':''}`)}
 else if(a==='Aspec'){const x=SP.find(y=>y[0]===b.dataset.id);sheet('x',`<p>Sonderkarte · ${esc(x[2])}</p><div class="aeb" aria-hidden="true">${say(x[0])[0]}</div><h2 id="acT">${esc(x[1])}</h2>${line(x[0],'aq2')}<p class="aft">${esc(x[3])}</p><p>Freigeschaltet: ${esc(x[4])}</p>`)}});
const st=document.createElement('style');st.textContent=`
.ag{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:10px}
.ac{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-height:176px;min-width:0;padding:14px;border-radius:14px;border:3px solid var(--ab);background:var(--panel);background-image:radial-gradient(120% 70% at 50% -10%,var(--ag),transparent 65%);color:#e9f2ea;font:inherit;text-align:left}
button.ac{cursor:pointer}button.ac:focus-visible,.albt:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.ac.g,.abox.g{--ab:#e8b923;--ag:#e8b92355}.ac.s,.abox.s{--ab:#b9c4cc;--ag:#b9c4cc40}.ac.b,.abox.b{--ab:#b0713a;--ag:#b0713a45}.ac.x,.abox.x{--ab:#f4ff5f;--ag:#f4ff5f3a}
.ac b{font-family:Archivo,sans-serif;font-stretch:100%;font-weight:900;font-size:19px;line-height:1.1;overflow-wrap:anywhere;hyphens:auto}
.ac{position:relative}.ae{position:absolute;top:10px;right:12px;font-size:26px;line-height:1}.ac:not(.off)>small:first-of-type{padding-right:34px;min-height:28px;overflow-wrap:anywhere}
.aeb{font-size:56px;line-height:1.1;margin:4px 0}.sheet .box .aq2{font-size:18px;font-weight:700;color:var(--ink);margin:4px 0 14px}
.ac small{font-size:12px;line-height:1.35;color:#ffffffb0}.ac .af{font-size:13px;color:#e9f2ea}.ac .as{font-size:13px;font-weight:600;color:#f4ff5f;margin:2px 0 4px}
.av{margin-top:auto;font-family:Archivo,sans-serif;font-stretch:125%;font-weight:900;font-size:28px;line-height:1;color:var(--lite)}.av i{font-style:normal;font-stretch:100%;font-size:13px;margin-left:5px;color:#fff}
.ad{display:flex;gap:4px;margin-top:4px}.ad i{width:10px;height:10px;border-radius:50%;border:2px solid var(--ab)}.ad .on{background:var(--ab)}
.ac.off{align-items:center;justify-content:center;text-align:center;border:2px dashed var(--line);background:transparent;color:var(--ink)}.ac.off small{color:var(--soft)}.ac.off .al{color:var(--ink);font-weight:700;font-size:13px}
.aq{font-family:Archivo,sans-serif;font-weight:900;font-size:40px;line-height:1;color:var(--soft);opacity:.5}
.abar{height:12px;border-radius:999px;background:var(--line);overflow:hidden}.abar i{display:block;height:100%;background:#f4c400;border-radius:999px}
.abox{border:4px solid var(--ab)}.sheet .box.abox h2{text-align:center;font-size:30px}.sheet .abox .aft{color:var(--ink);font-size:17px}
.arl{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:6px;text-align:left;font-size:14px}.arl li{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:10px 12px;border-radius:10px;background:var(--line)}
.albe{margin-top:16px;padding-top:14px;border-top:2px solid var(--line)}.albe p{margin:2px 0 10px}

.albt{position:fixed;z-index:24;top:12px;left:50%;transform:translateX(-50%);display:flex;gap:12px;align-items:center;width:min(calc(100% - 24px),420px);padding:12px 16px;border-radius:14px;border:2px solid #f4ff5f;background:#0b2216;color:#fff;font:inherit;font-size:15px;text-align:left;cursor:pointer;box-shadow:0 14px 40px -10px #000c}.albt b{display:block;color:#f4ff5f}.albt>span:first-child{font-size:26px}`;document.head.append(st);
return{end,render,after,tile:tileH,secret:w=>{const x=secs().find(y=>y.w===w);return x?.tier?cardG(x):''}}};
