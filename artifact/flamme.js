/* Fanthron – Flamme (Tagesserie) mit Belohnungen + „Frage des Tages“.
   Alles liegt nur auf dem Gerät (localStorage). Wird von index.html mit FanthronFlame({...}) gestartet, vor quiz.js geladen.
   Regeln: Die Serie zählt nur durch die Tagesliste. Auszeiten gibt es nur fürs Spielen, nie für Geld. */

/* ---------- Bonusliste (ab 7 Tagen). Steht absichtlich NICHT in LISTS, sonst verschiebt sich der Tageslisten-Plan. ---------- */
window.FanthronBonus={id:'bonus1',ic:'goal',acc:'#b06a24',tab:'Bundesliga-Torschützenkönige',q:'Die meisten Torjägerkanonen der Bundesliga (geteilte zählen mit). Platz 1 teilen sich zwei Spieler, Platz 3 teilen sich drei.',unit:'Kanonen',
 src:'Quellen: bundesliga.com, alle Torschützenkönige; Wikipedia „List of Bundesliga top scorers by season“ (Stand nach der Saison 2025/26).',
 p:[['Gerd Müller',7,['gerd mueller','mueller','der bomber'],'Der „Bomber der Nation“',1],['Robert Lewandowski',7,['lewa'],'Pole, traf 2015 fünfmal in neun Minuten',1],
  ['Karl-Heinz Rummenigge',3,['kalle rummenigge','kalle'],'Bayern-Stürmer der 80er, später Vorstandschef',3],['Ulf Kirsten',3,['der schwatte'],'Stürmer von Bayer Leverkusen in den 90ern',3],['Harry Kane',3,[],'Engländer, seit 2023 in München',3]]};

/* ---------- Legenden-Quiz (ab 30 Tagen): [id, Stufe, Frage, 'richtig|falsch|falsch|falsch', Erklärung, Quelle] ---------- */
window.FanthronLegend=[
 ['lg01',3,'Wer schoss 1963 das erste Tor der Bundesliga-Geschichte?','Timo Konietzka|Uwe Seeler|Helmut Rahn|Hans Schäfer','Für den BVB in der ersten Minute bei Werder Bremen.','Wikipedia „Timo Konietzka“'],
 ['lg02',3,'Wer schoss 1930 das erste Tor der WM-Geschichte?','Lucien Laurent|Guillermo Stábile|Héctor Castro|Bert Patenaude','Der Franzose traf am 13. Juli 1930 gegen Mexiko.','Wikipedia „FIFA World Cup records and statistics“'],
 ['lg03',3,'Wer schoss 1950 im Maracanã das Siegtor für Uruguay gegen Brasilien?','Alcides Ghiggia|Juan Alberto Schiaffino|Obdulio Varela|Óscar Míguez','In der 79. Minute zum 2:1. Schiaffino hatte ausgeglichen.','Wikipedia „Uruguay v Brazil (1950 FIFA World Cup)“'],
 ['lg04',3,'Wie viele Tore schoss Just Fontaine bei der WM 1958?','13|9|11|15','Bis heute Rekord für ein einzelnes Turnier.','Wikipedia „FIFA World Cup records and statistics“'],
 ['lg05',3,'Wer schoss 2002 nach elf Sekunden das schnellste Tor der WM-Geschichte?','Hakan Şükür|Ahn Jung-hwan|Ronaldo|Robbie Keane','Für die Türkei gegen Südkorea.','Wikipedia „FIFA World Cup records and statistics“'],
 ['lg06',3,'Gegen wen gewann Celtic Glasgow 1967 das Champions-League-Finale?','Inter Mailand|AC Mailand|Benfica Lissabon|Real Madrid','2:1 in Lissabon. Seitdem heißt die Elf „Lisbon Lions“.','Wikipedia „1967 European Cup final“'],
 ['lg07',3,'Welcher Torwart hielt 1986 im Champions-League-Finale alle vier Elfmeter des FC Barcelona?','Helmuth Duckadam|Lew Jaschin|Jean-Marie Pfaff|Dino Zoff','Er spielte für Steaua Bukarest, das Finale war in Sevilla.','Wikipedia „Helmuth Duckadam“'],
 ['lg08',3,'Wie viele Tore schoss Archie Thompson 2001 beim 31:0 von Australien gegen Amerikanisch-Samoa?','13|8|10|16','Es war ein Spiel der WM-Qualifikation.','Wikipedia „Australia 31–0 American Samoa“'],
 ['lg09',3,'Welcher Spieler schoss bei der WM 1994 fünf Tore in einem einzigen Spiel?','Oleg Salenko|Hristo Stoichkov|Romário|Gabriel Batistuta','Für Russland gegen Kamerun.','Wikipedia „FIFA World Cup records and statistics“'],
 ['lg10',3,'Welche Mannschaft gewann 1960 die erste Europameisterschaft?','Sowjetunion|Jugoslawien|Frankreich|Tschechoslowakei','2:1 nach Verlängerung gegen Jugoslawien in Paris.','Wikipedia „1960 European Nations’ Cup“'],
 ['lg11',3,'Welcher Torwart gewann als einziger den Ballon d’Or?','Lew Jaschin|Dino Zoff|Gordon Banks|Gianluigi Buffon','1963. Sein Spitzname war „Schwarze Spinne“.','Wikipedia „Lev Yashin“'],
 ['lg12',3,'Welcher Verein wurde 1903 der erste deutsche Meister?','VfB Leipzig|1. FC Nürnberg|Karlsruher FV|Hertha BSC','Finalgegner war der DFC Prag.','Wikipedia „1903 German football championship“'],
 ['lg13',3,'Für welchen Verein spielte Jürgen Sparwasser, der 1974 das 1:0 der DDR gegen die Bundesrepublik schoss?','1. FC Magdeburg|Dynamo Dresden|BFC Dynamo|FC Carl Zeiss Jena','Das Spiel war am 22. Juni 1974 in Hamburg.','Wikipedia „Jürgen Sparwasser“'],
 ['lg14',3,'Wer war der erste Trainer der deutschen Nationalmannschaft?','Otto Nerz|Sepp Herberger|Helmut Schön|Fritz Walter','Nach Olympia 1936 übernahm Sepp Herberger.','Wikipedia „Otto Nerz“']];

window.FanthronFlame=function(X){
const {S,save,esc,$,go,crumb,today,yesterday,dkey,dayNum,report}=X;
/* ---------- Frage des Tages: eine pro Tag ab FQ_START, für alle gleich. Einige hängen am Datum (Geburtstage) – Reihenfolge nicht ändern.
   Danach (und davor) rotieren feste Fragen aus dem Quiz (FQ_SETS bewusst fest, neue Vereine verschieben nichts). ---------- */
const FQ_START=Date.UTC(2027,0,2)/864e5;
const FQ=[
 /* 02.01. */['fq01',1,'Wie viele Minuten brauchte Robert Lewandowski 2015 für seine fünf Tore gegen Wolfsburg?','9|15|22|31','Zur Pause eingewechselt, traf er zwischen der 51. und 60. Minute. Endstand 5:1.','Wikipedia „2015–16 FC Bayern Munich season“'],
 /* 03.01. */['fq02',1,'Welcher Verein wurde 2016 sensationell englischer Meister?','Leicester City|West Ham United|FC Everton|FC Southampton','Die Buchmacher zahlten vor der Saison 5000 zu 1.','Wikipedia „2015–16 Leicester City F.C. season“'],
 /* 04.01. */['fq03',2,'Toni Kroos hat heute Geburtstag. In welcher Stadt kam er 1990 zur Welt?','Greifswald|Rostock|Schwerin|Magdeburg','Er wird heute 37.','Wikipedia „Toni Kroos“'],
 /* 05.01. */['fq04',2,'Uli Hoeneß wird heute 75. In welcher Stadt wurde er geboren?','Ulm|München|Augsburg|Regensburg','Am 5. Januar 1952.','Wikipedia „Uli Hoeneß“'],
 /* 06.01. */['fq05',1,'Welcher Spieler wechselte 2017 für 222 Millionen Euro zu Paris Saint-Germain?','Neymar|Kylian Mbappé|Edinson Cavani|Ángel Di María','Er kam vom FC Barcelona. Damals war das Weltrekord.','Wikipedia „Neymar“'],
 /* 07.01. */['fq06',2,'Welcher spätere englische Nationaltrainer verschoss 1996 im EM-Halbfinale gegen Deutschland den entscheidenden Elfmeter?','Gareth Southgate|Stuart Pearce|Alan Shearer|Paul Gascoigne','Von 2016 bis 2024 trainierte er dann die Nationalelf.','Wikipedia „Gareth Southgate“'],
 /* 08.01. */['fq07',1,'Wer traf bei der WM 1986 mit der „Hand Gottes“?','Diego Maradona|Pelé|Mario Kempes|Jorge Valdano','Im Viertelfinale gegen England in Mexiko-Stadt.','Wikipedia „The hand of God“'],
 /* 09.01. */['fq08',2,'Welches Land war bei jeder Fußball-WM dabei?','Brasilien|Deutschland|Argentinien|Italien','23 Turniere, bis einschließlich 2026.','Wikipedia „FIFA World Cup records and statistics“'],
 /* 10.01. */['fq09',1,'Wie hoch ist ein Fußballtor?','2,44 Meter|2,20 Meter|2,60 Meter|2,75 Meter','Und 7,32 Meter breit. In England sind das 8 mal 24 Fuß.','Wikipedia „Goal (sports)“'],
 /* 11.01. */['fq10',2,'Welcher deutsche Torwart spielte 1956 das englische Pokalfinale mit gebrochenem Halswirbel zu Ende?','Bert Trautmann|Toni Turek|Sepp Maier|Hans Tilkowski','Der Bremer gewann mit Manchester City 3:1 gegen Birmingham.','Wikipedia „Bert Trautmann“'],
 /* 12.01. */['fq11',1,'Welcher Verein spielt in der „Bombonera“?','Boca Juniors|River Plate|FC Santos|Flamengo','Das Stadion steht im Viertel La Boca in Buenos Aires.','Wikipedia „La Bombonera“'],
 /* 13.01. */['fq12',2,'Wer köpfte die deutschen Frauen 2003 mit einem Golden Goal zum ersten WM-Titel?','Nia Künzer|Birgit Prinz|Maren Meinert|Bettina Wiegmann','2:1 nach Verlängerung gegen Schweden.','Wikipedia „Nia Künzer“'],
 /* 14.01. */['fq13',2,'Wer schoss die meisten Tore für die deutsche Frauen-Nationalmannschaft?','Birgit Prinz|Alexandra Popp|Heidi Mohr|Inka Grings','128 Tore in 214 Länderspielen.','Wikipedia „Birgit Prinz“'],
 /* 15.01. */['fq14',2,'Welcher Torwart schoss in seiner Karriere über 100 Tore?','Rogério Ceni|José Luis Chilavert|René Higuita|Hans-Jörg Butt','Der Brasilianer traf für den FC São Paulo mit Freistößen und Elfmetern.','Wikipedia „Rogério Ceni“'],
 /* 16.01. */['fq15',1,'Wer wurde als einziger Spieler dreimal Weltmeister?','Pelé|Diego Maradona|Franz Beckenbauer|Ronaldo','1958, 1962 und 1970 mit Brasilien.','Wikipedia „FIFA World Cup records and statistics“'],
 /* 17.01. */['fq16',3,'Aus welcher Stadt kommt der älteste noch bestehende Fußballverein der Welt?','Sheffield|London|Manchester|Glasgow','Der Sheffield F.C. wurde 1857 gegründet.','Wikipedia „Sheffield F.C.“'],
 /* 18.01. */['fq17',1,'Pep Guardiola wird heute 56. Gegen wen gewann er 2023 mit Manchester City das Champions-League-Finale?','Inter Mailand|Real Madrid|FC Bayern|FC Chelsea','1:0 am 10. Juni 2023.','Wikipedia „Pep Guardiola“'],
 /* 19.01. */['fq18',2,'Mit welchem Franzosen prallte Toni Schumacher im WM-Halbfinale 1982 zusammen?','Patrick Battiston|Michel Platini|Alain Giresse|Marius Trésor','In Sevilla. Einen Elfmeter gab es nicht, nicht einmal ein Foul.','Wikipedia „Patrick Battiston“'],
 /* 20.01. */['fq19',2,'Wie viele Elfmeter hielt Jens Lehmann 2006 im WM-Viertelfinale gegen Argentinien?','2|1|3|4','Mit Hilfe eines Spickzettels. Der wurde später für eine Million Euro ersteigert.','Wikipedia „Jens Lehmann“'],
 /* 21.01. */['fq20',2,'In welcher Stadt lebte Krake Paul, der bei der WM 2010 jedes Deutschland-Spiel richtig tippte?','Oberhausen|Hannover|Stralsund|Hamburg','Acht Tipps, acht Treffer, das Finale inklusive.','Wikipedia „Paul the Octopus“'],
 /* 22.01. */['fq21',1,'Wer gewann die Europameisterschaft 2016?','Portugal|Frankreich|Deutschland|Spanien','1:0 nach Verlängerung gegen Gastgeber Frankreich, Torschütze war Eder.','Wikipedia „UEFA Euro 2016 final“'],
 /* 23.01. */['fq22',2,'Wer schoss 1966 im WM-Finale das umstrittene „Wembley-Tor“?','Geoff Hurst|Bobby Charlton|Martin Peters|Bobby Moore','Es war das 3:2 gegen Deutschland, am Ende hieß es 4:2.','Wikipedia „1966 FIFA World Cup final“'],
 /* 24.01. */['fq23',1,'Luis Suárez wird heute 40. Welchen Spieler biss er bei der WM 2014?','Giorgio Chiellini|Sergio Ramos|John Terry|Pepe','Dafür wurde er vier Monate gesperrt.','Wikipedia „Luis Suárez“'],
 /* 25.01. */['fq24',2,'Eusébio wäre heute 85 geworden. Für welches Land spielte der in Mosambik geborene Stürmer?','Portugal|Brasilien|Spanien|Angola','Bei der WM 1966 wurde er mit neun Toren Torschützenkönig.','Wikipedia „Eusébio“'],
 /* 26.01. */['fq25',2,'1966 wurde der WM-Pokal gestohlen. Wer fand ihn wieder?','Ein Hund|Ein Briefträger|Ein Schulkind|Ein Taxifahrer','Der Collie Pickles entdeckte ihn beim Spaziergang in London, eingewickelt in Zeitungspapier.','Wikipedia „Pickles (dog)“'],
 /* 27.01. */['fq26',1,'Wie viele Mannschaften spielten bei der WM 2026 mit?','48|32|40|64','Davor waren es seit 1998 immer 32.','Wikipedia „2026 FIFA World Cup“'],
 /* 28.01. */['fq27',2,'Gianluigi Buffon wird heute 49. Für welchen Verein stand er 1995 mit 17 zum ersten Mal in der Serie A im Tor?','AC Parma|Juventus Turin|AC Florenz|SSC Neapel','Zu Juventus wechselte er erst 2001.','Wikipedia „Gianluigi Buffon“'],
 /* 29.01. */['fq28',2,'Welcher Afrikaner gewann als bisher einziger den Ballon d’Or?','George Weah|Samuel Eto’o|Didier Drogba|Mohamed Salah','1995. Später war er Präsident von Liberia.','Wikipedia „George Weah“'],
 /* 30.01. */['fq29',1,'Welche zwei Vereine teilen sich das San Siro?','AC Mailand und Inter|Juventus und Torino|AS Rom und Lazio|Genua und Sampdoria','Offiziell heißt es Stadio Giuseppe Meazza.','Wikipedia „San Siro“'],
 /* 31.01. */['fq30',1,'Welche Mannschaft stand 2022 als erste aus Afrika in einem WM-Halbfinale?','Marokko|Senegal|Ghana|Kamerun','Im Viertelfinale schlug Marokko Portugal mit 1:0.','Wikipedia „Morocco at the FIFA World Cup“'],
 /* 01.02. */['fq31',1,'Wer war Teamchef, als Deutschland 1990 Weltmeister wurde?','Franz Beckenbauer|Berti Vogts|Jupp Derwall|Helmut Schön','1:0 im Finale gegen Argentinien, Brehme traf per Elfmeter.','Wikipedia „1990 FIFA World Cup final“'],
 /* 02.02. */['fq32',2,'Bei welcher WM gab es zum ersten Mal Gelbe und Rote Karten?','1970|1954|1966|1982','Die Idee kam dem Schiedsrichter Ken Aston durch Ampeln.','Wikipedia „Penalty card“'],
 /* 03.02. */['fq33',2,'In welchem Jahr lupfte Antonín Panenka den Elfmeter, der Deutschland den EM-Titel kostete?','1976|1968|1972|1980','Vorher hatte Uli Hoeneß über das Tor geschossen.','Wikipedia „UEFA Euro 1976 final“'],
 /* 04.02. */['fq34',2,'Welcher Spieler schoss Portugal 2016 im EM-Finale zum Titel?','Eder|Nani|Ricardo Quaresma|Renato Sanches','In der 109. Minute gegen Frankreich.','Wikipedia „UEFA Euro 2016 final“'],
 /* 05.02. */['fq35',1,'Cristiano Ronaldo wird heute 42. Welcher andere Star hat am selben Tag Geburtstag?','Neymar|Lionel Messi|Kylian Mbappé|Luka Modrić','Neymar wird heute 35.','Wikipedia „Neymar“ und „Cristiano Ronaldo“']];
const FQ_SETS=['qcl','qde','qwc','qfcb','qbvb','qrma','qbar'];
const fqOf=n=>{const i=n-FQ_START;if(i>=0&&i<FQ.length)return FQ[i];
 const sets=X.qsets(),pool=FQ_SETS.flatMap(k=>(sets&&sets[k])||[]);return pool.length?pool[(n*37)%pool.length]:FQ[((i%FQ.length)+FQ.length)%FQ.length]};
/* Antworten für alle in derselben gemischten Reihenfolge (abhängig vom Tag) */
const mix=(a,seed)=>{a=[...a];let s=seed*9301+49297;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Serie, Auszeiten, Belohnungen ---------- */
const num=k=>{const [y,m,d]=k.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};
const back=n=>{const d=new Date();d.setDate(d.getDate()-n);return dkey(d)};
const T=n=>`${n} ${n===1?'Tag':'Tage'}`;
const COL={7:['#d08a4a','Bronzene Krone'],30:['#cfd8df','Silberne Krone'],100:['#f4c400','Goldene Krone'],365:['#f4ff5f','Der Thron']};
const REW=[{d:3,t:'Erste Auszeit',s:'Ein verpasster Tag löscht deine Flamme nicht mehr.',e:'🧊'},
 {d:7,t:'Bronzene Krone + Bonusliste',s:'Eine Rangliste, die es nur hier gibt.',go:'Fbonus',b:'Bonusliste spielen'},
 {d:14,t:'Farbdesigns',s:'Neue Farben für die Seite und deine Teilbilder.',e:'🎨'},
 {d:30,t:'Silberne Krone + Legenden-Quiz',s:'Zehn besonders schwere Fragen.',go:'Fleg',b:'Legenden-Quiz spielen'},
 {d:100,t:'Goldene Krone',s:'Für immer an deiner Flamme.'},
 {d:365,t:'Der Thron',s:'Ein ganzes Jahr. Das höchste Abzeichen auf Fanthron.'}];
const FZMAX=2;
S.frz=S.frz||[];S.fd=S.fd||{};
if(S.fz==null)S.fz=S.streak>=3?1:0;/* wer schon vor dem Update 3 Tage hatte, bekommt die erste Auszeit */
const crownDay=()=>[365,100,30,7].find(d=>S.best>=d)||0;
const crown=(d,cls='')=>`<svg class="${cls}" viewBox="0 0 64 44" aria-hidden="true"><path d="M4 40 8 10l14 14L32 4l10 20 14-14 4 30z" fill="${COL[d][0]}" stroke="#0b2216" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="30" r="4" fill="${d===365?'#ff4d4d':'#0b2216'}"/></svg>`;
/* Verpasste Tage abrechnen: genug Auszeiten → Serie bleibt, sonst beginnt sie neu. Zählt höchstens einmal pro Lücke. */
function settle(){
 if(!S.last||!S.streak)return;const miss=num(today())-num(S.last)-1;if(miss<=0)return;
 if(miss<=S.fz){S.fz-=miss;for(let i=miss;i>0;i--)S.frz.push(back(i));S.frz=S.frz.slice(-60);S.last=yesterday();S.fmsg={k:'saved',n:miss,st:S.streak}}
 else{S.fmsg=S.streak>=3?{k:'lost',st:S.streak}:null;S.streak=0}
 save(S)}
/* Tagesliste fertig: Serie hochzählen, Auszeit und Belohnung vergeben. Gibt null zurück, wenn heute schon gespielt. */
function done(res){settle();const t=today();if(S.days[t])return null;
 S.streak=(S.last===yesterday()||S.last===t)?S.streak+1:1;S.last=t;const old=S.best;S.best=Math.max(S.best,S.streak);S.days[t]=res;S.fmsg=null;
 const fz=(S.streak===3||S.streak%7===0)&&S.fz<FZMAX;if(fz)S.fz++;save(S);
 return{ms:REW.find(r=>r.d===S.streak&&old<r.d)||null,fz}}
const cur=()=>{settle();return(S.last===today()||S.last===yesterday())?S.streak:0};
const next=()=>REW.find(r=>r.d>S.best);
const nextLine=()=>{const n=next(),st=cur();return n?`Noch ${T(n.d-st)} bis: ${n.t}`:'Alle Belohnungen freigeschaltet'};
function endLine(r){const a=[];if(r.ms)a.push(`Neu freigeschaltet: ${r.ms.t}!`);else if(r.fz)a.push('Du hast eine neue Auszeit bekommen.');if(!r.ms)a.push(nextLine()+'.');return ' '+a.join(' ')}

/* ---------- Farbdesigns (ab 14 Tagen) ---------- */
const DZ=[['gras','Rasen',['#0d2a19','#04110a']],['nacht','Mitternacht',['#10264f','#050b1c']],['abend','Abendrot',['#4a1530','#17060f']]];
const dz=()=>S.best>=14&&DZ.find(d=>d[0]===S.dz)||DZ[0];
function applyDz(){const d=dz();document.documentElement.dataset.design=d[0];window.FanthronLook={g:d[2],crown:drawCrown};try{localStorage.setItem('fanthron.design',d[0])}catch{}}
/* Krone auf den Teilbildern (über dem Schriftzug) */
function drawCrown(c,W){const k=crownDay();if(!k)return;c.save();c.translate(W/2-42,34);c.scale(1.3,1.3);const p=new Path2D('M4 40 8 10l14 14L32 4l10 20 14-14 4 30z');c.fillStyle=COL[k][0];c.fill(p);c.restore()}

/* ---------- Kopfzeile ---------- */
function head(bump){const st=cur(),on=S.last===today(),f=$('fire');if(!f)return;$('fireN').textContent=st;f.classList.toggle('off',!on);
 const k=crownDay(),fl=f.querySelector('.fl');fl.innerHTML='🔥'+(k?crown(k,'fcr'):'');
 f.setAttribute('aria-label',`Flamme: ${T(st)} Serie`+(on?', heute geschafft':', heute noch nicht gespielt')+(k?`, ${COL[k][1]}`:'')+'. Belohnungen ansehen');
 f.title=on?`${T(st)} Serie – heute geschafft!`:'Spiel heute die Tagesliste, um deine Flamme zu halten.';
 if(bump){f.classList.remove('bump');void f.offsetWidth;f.classList.add('bump')}}

/* ---------- Startseite ---------- */
function msg(){const m=S.fmsg;if(!m)return '';
 return `<div class="fmsg" role="status"><span aria-hidden="true">${m.k==='saved'?'🧊':'💨'}</span><p>${m.k==='saved'?`<b>Deine Flamme lebt noch.</b> ${m.n===1?'Eine Auszeit hat':'Zwei Auszeiten haben'} deine ${T(m.st)} gerettet.`:`<b>Deine Flamme ist aus.</b> Es waren ${T(m.st)}. Alles Freigeschaltete bleibt, heute geht es neu los.`}</p><button type="button" data-act="Fx" aria-label="Hinweis schließen">✕</button></div>`}
function strip(){const st=cur(),n=next(),p=n?Math.round(100*st/n.d):100;
 return `<button class="fstrip" type="button" data-act="Fopen"><span class="fbig${S.last===today()?'':' off'}" aria-hidden="true">🔥</span><span class="ftx"><b>${st?T(st)+' Flamme':'Zünde deine Flamme an'}</b><small>${esc(nextLine())}</small><span class="fbar"><i style="width:${p}%"></i></span></span><span class="fgo" aria-hidden="true">›</span></button>`}
function card(){const n=dayNum(),d=today(),q=fqOf(n),o=mix(q[3].split('|'),n),right=q[3].split('|')[0],a=S.fd[d]&&S.fd[d].i===q[0]?S.fd[d]:null;
 return `<section class="fq" id="fq" data-d="${d}" data-n="${n}" aria-labelledby="fqT"><div class="k">Frage des Tages</div><h2 id="fqT">${esc(q[2])}</h2>
 <div class="opts" role="group" aria-label="Antworten">${o.map((x,i)=>`<button class="opt${a?(x===right?' right':x===a.a?' wrong':''):''}" type="button" data-act="Fq" data-k="${i}" ${a?'disabled':''}><span class="ok2">${'ABCD'[i]}</span><span>${esc(x)}</span></button>`).join('')}</div>
 ${a?`<div class="qfb ${a.ok?'good':'bad'}" role="status"><b>${a.ok?'Richtig!':'Leider falsch.'}</b> ${a.ok?'':`Richtig ist: ${esc(right)}. `}${esc(q[4])}<small>Quelle: ${esc(q[5])}</small></div>
 <p class="fqs">${fqStat()} Morgen kommt die nächste Frage.</p><div class="fqa"><button class="btn" type="button" data-act="Fshare">Freunde fragen</button><button class="repb" type="button" data-act="Frep">⚑ Fehler melden</button></div>`:''}</section>`}
const fqStat=()=>{const v=Object.values(S.fd),c=v.filter(x=>x.ok).length;return `Du hast ${c} von ${v.length} ${v.length===1?'Tagesfrage':'Tagesfragen'} richtig.`};
const homeTop=()=>msg(),homeBottom=()=>strip()+card();

/* ---------- Seite „Flamme“ ---------- */
function week(){let h='';for(let i=6;i>=0;i--){const k=back(i),w=new Date();w.setDate(w.getDate()-i);const c=S.days[k]?'on':S.frz.includes(k)?'fz':i?'no':'now';
 h+=`<li class="${c}"><span>${w.toLocaleDateString('de-DE',{weekday:'short'}).slice(0,2)}</span><i aria-hidden="true">${c==='on'?'🔥':c==='fz'?'🧊':''}</i><span class="sr">${{on:'gespielt',fz:'Auszeit',no:'nicht gespielt',now:'heute noch offen'}[c]}</span></li>`}return `<ol class="fweek" aria-label="Die letzten sieben Tage">${h}</ol>`}
function page(){const st=cur(),on=S.last===today(),k=crownDay(),cd=dz()[0];
 return crumb('Startseite › Flamme')+`<h1 class="sr" style="position:absolute">Deine Flamme</h1>
 <div class="day fhero">${k?crown(k,'fhc'):''}<div class="fnum"><span class="${on?'':'off'}" aria-hidden="true">🔥</span><b>${st}</b></div><p>${st===1?'Tag':'Tage'} in Folge${k?` · ${COL[k][1]}`:''}</p>${week()}
 ${on?'<p class="fok">Heute geschafft. Morgen geht es weiter.</p>':`<button class="play" type="button" data-act="daily">▶ Tagesliste spielen</button>`}</div>
 <div class="fz2"><div><b>Auszeiten: ${S.fz} von ${FZMAX}</b><small>Schützt automatisch einen verpassten Tag. Die erste gibt es nach 3 Tagen, danach alle 7 Tage eine neue.</small></div><span aria-hidden="true">${[0,1].map(i=>`<i class="${i<S.fz?'':'off'}">🧊</i>`).join('')}</span></div>
 <h2 class="sec">Belohnungen</h2><ol class="frew">${REW.map(r=>{const u=S.best>=r.d;
  return `<li class="${u?'u':''}"><span class="fic">${u||COL[r.d]?(COL[r.d]?crown(r.d):r.e):r.e}</span><div><b>${esc(r.t)}</b><small>${esc(r.s)}</small>
  ${u&&r.go?`<button class="btn" type="button" data-act="${r.go}">${r.b}</button>`:''}${u&&r.d===14?`<div class="chips" role="group" aria-label="Farbdesign wählen">${DZ.map(d=>`<button class="tab" type="button" data-act="Fdz" data-k="${d[0]}" aria-pressed="${cd===d[0]}"><i class="fdot" style="background:${d[2][0]}"></i>${d[1]}</button>`).join('')}</div>`:''}</div>
  <span class="fst">${u?'✓<span class="sr">freigeschaltet</span>':T(r.d)}</span></li>`}).join('')}</ol>
 <p class="note">Beste Serie: ${T(S.best)}. Was du freigeschaltet hast, behältst du auch, wenn die Flamme ausgeht. Alles ist nur auf diesem Gerät gespeichert.</p>`}

/* Belohnung feiern */
function celebrate(r){document.querySelector('.sheet')?.remove();const d=document.createElement('div');d.className='sheet fcel';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','fcT');
 d.innerHTML=`<div class="box"><div class="fcx" aria-hidden="true">${COL[r.d]?crown(r.d):''}<span>🔥</span></div><h2 id="fcT">${T(r.d)} Flamme!</h2><p><b>${esc(r.t)}</b><br>${esc(r.s)}</p><div class="acts"><button class="btn" type="button" data-o>Ansehen</button><button class="btn ghost" type="button" data-x>Weiter</button></div></div>`;
 const close=()=>{d.remove();document.removeEventListener('keydown',k)};function k(e){if(e.key==='Escape')close()}
 d.addEventListener('click',e=>{if(e.target.closest('[data-o]')){close();go({v:'flame'})}else if(e.target===d||e.target.closest('[data-x]'))close()});
 document.addEventListener('keydown',k);document.body.appendChild(d);d.querySelector('[data-o]').focus()}

/* ---------- Aktionen ---------- */
const SITE='https://fanthron.de/';
async function share(b){const q=fqOf(+$('fq').dataset.n),t=`Frage des Tages auf Fanthron: ${q[2]} Weißt du es? ${SITE}#frage`;
 window.FanthronStats?.track('share',{via:'frage'});
 try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(t);b.textContent='Kopiert!'}catch{b.textContent='Kopieren nicht möglich'}setTimeout(()=>b.textContent='Freunde fragen',1800)}
function act(a,b){
 if(a==='Fopen')go({v:'flame'});
 else if(a==='Fx'){S.fmsg=null;save(S);b.closest('.fmsg').remove()}
 else if(a==='Fbonus'){if(S.best>=7)X.play(false,window.FanthronBonus)}
 else if(a==='Fleg'){if(S.best>=30)go({v:'qsetup',topic:'qleg'})}
 else if(a==='Fdz'){S.dz=b.dataset.k;save(S);applyDz();document.querySelectorAll('[data-act=Fdz]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 else if(a==='Fshare')share(b);
 else if(a==='Frep'){const q=fqOf(+$('fq').dataset.n);report({kind:'Frage des Tages',id:q[0],title:q[2],text:`Richtig laut Fanthron: ${q[3].split('|')[0]}\nAntworten: ${q[3].split('|').join(' / ')}\nErklärung: ${q[4]}`,src:q[5]})}
 else if(a==='Fq'){const el=$('fq'),n=+el.dataset.n,d=el.dataset.d;if(d!==today()){el.outerHTML=card();return}/* Seite lag über Mitternacht offen */
  if(S.fd[d]&&S.fd[d].i===fqOf(n)[0])return;const q=fqOf(n),o=mix(q[3].split('|'),n)[+b.dataset.k],ok=o===q[3].split('|')[0];
  S.fd[d]={i:q[0],a:o,ok};save(S);el.outerHTML=card();$('fq').querySelector('.btn').focus({preventScroll:true});
  window.FanthronStats?.track('game_end',{mode:'frage',topic:q[0],n:ok?1:0,of:1})}}
function checkHash(){if(location.hash!=='#frage')return false;try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 const f=()=>$('fq')?.scrollIntoView({block:'start'});f();document.fonts?.ready.then(f);return true}

const st=document.createElement('style');st.textContent=`
.fire .fl{position:relative}.fcr{position:absolute;width:15px;top:-7px;left:50%;transform:translateX(-50%) rotate(-8deg)}
.fire.off .fcr{filter:none}
.fmsg{display:flex;gap:12px;align-items:center;margin:14px 0 0;padding:10px 6px 10px 14px;border-radius:14px;border:2px solid var(--line)}
.fmsg p{margin:0;flex:1;font-size:15px;line-height:1.4}.fmsg>span{font-size:24px}
.fmsg button{flex:none;width:44px;height:44px;border:0;background:none;color:var(--soft);font-size:16px;cursor:pointer}
.fstrip{display:flex;align-items:center;gap:14px;width:100%;margin-top:12px;padding:12px 16px;text-align:left;border-radius:16px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer}
.fstrip:hover{border-color:var(--ink)}.fbig{font-size:34px;line-height:1}.off{filter:grayscale(1);opacity:.55}
.fire.off{filter:none;opacity:1}
.ftx{flex:1}.ftx b{display:block;font-family:Archivo,sans-serif;font-stretch:112%;font-weight:900;font-size:19px;line-height:1.2}.ftx small{display:block;font-size:14px;color:var(--soft)}
.fbar{display:block;height:8px;margin-top:8px;border-radius:4px;background:var(--line);overflow:hidden}.fbar i{display:block;height:100%;border-radius:4px;background:#ff9600}
.fgo{font-size:26px;color:var(--soft)}
.fq{margin-top:12px;padding:18px;border-radius:18px;border:2px solid var(--line);background:var(--card);scroll-margin-top:12px}
.fq .k{font-size:13px;font-weight:600;color:var(--soft)}
.fq h2{font-family:Inter,system-ui,sans-serif;font-stretch:100%;font-size:clamp(19px,4.6vw,23px);line-height:1.3;font-weight:600;margin:4px 0 0;text-wrap:pretty}
.fq .opt{min-height:52px;padding:10px 12px;font-size:16px;background:var(--bg)}
.fq .opt.right{background:#1f7a3f}.fq .opt.wrong{background:light-dark(#ffe3e3,#4a1414)}
.fqs{margin:10px 0 0;font-size:14px;color:var(--soft)}.fqa{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;margin-top:12px}
.fhero{position:relative;text-align:center}.fhero p{margin:2px 0 0;color:#ffffffd0}.fhero .fok{margin-top:14px;color:var(--lite);font-weight:600}
.fhc{display:block;width:64px;margin:0 auto -4px}.fnum{display:flex;justify-content:center;align-items:center;gap:8px;font-size:56px;line-height:1.1}
.fnum b{font-family:Archivo,Impact,sans-serif;font-stretch:112%;font-weight:900;font-size:76px;line-height:1;color:var(--lite);font-variant-numeric:tabular-nums}
.fweek{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:380px;margin:16px auto 0;padding:0;list-style:none;font-size:13px;color:#ffffffa0}
.fweek i{display:grid;place-items:center;width:34px;height:34px;margin:4px auto 0;border-radius:50%;background:#ffffff14;font-style:normal;font-size:17px}
.fweek .on i{background:#ff960040}.fweek .fz i{background:#7fd0ff40}.fweek .now i{background:none;border:2px dashed #ffffff70}
.fz2{display:flex;align-items:center;gap:14px;margin-top:12px;padding:14px 16px;border-radius:16px;border:2px solid var(--line);background:var(--card)}
.fz2 div{flex:1}.fz2 small{display:block;font-size:14px;line-height:1.45;color:var(--soft)}.fz2 span{font-size:26px;white-space:nowrap}.fz2 i{font-style:normal}.fz2 i.off{display:inline-block}
.frew{margin:0;padding:0;list-style:none}.frew li{display:flex;gap:14px;align-items:flex-start;padding:14px 2px;border-top:1px solid var(--line)}.frew li:first-child{border-top:0}
.frew li>div{flex:1}.frew b{display:block;line-height:1.3}.frew small{display:block;font-size:14px;color:var(--soft)}.frew .btn,.frew .chips{margin-top:10px}
.fic{flex:none;width:40px;font-size:26px;line-height:1.2;text-align:center}.fic svg{width:36px;display:block;margin:2px auto}.frew li:not(.u) .fic{filter:grayscale(1);opacity:.5}
.fst{flex:none;font-size:14px;font-weight:700;color:var(--soft);white-space:nowrap}.frew .u>.fst{color:light-dark(#1f7a3f,#6fdc85);font-size:18px}
.fdot{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:8px;vertical-align:-2px;border:1px solid #ffffff60}
.fcel h2{text-align:center!important;font-size:30px!important}.fcel p{font-size:16px;color:var(--ink)}
.fcx{padding:14px 0 6px;font-size:84px;line-height:1}.fcx svg{display:block;width:84px;margin:0 auto -8px;animation:fdrop .6s .25s cubic-bezier(.2,1.4,.4,1) both}.fcx span{display:inline-block;animation:fpop .6s cubic-bezier(.2,1.4,.4,1) both}
@keyframes fdrop{from{opacity:0;transform:translateY(-60px)}}@keyframes fpop{from{opacity:0;transform:scale(.3)}}
:is(.fstrip,.fmsg button):focus-visible{outline:3px solid #f4c400;outline-offset:2px}
`;document.head.appendChild(st);
applyDz();
return{settle,cur,done,endLine,head,homeTop,homeBottom,page,celebrate,act,checkHash,REW};
};
