/* Fanthron – „Geheimspieler der Woche“
   Mo–Sa jeden Tag ein neuer Hinweis und ein Tipp pro Tag, Sonntag Auflösung. Früher richtig = mehr Punkte.
   Spieler und Hinweise stehen in secret-data.js (tools/secret_build.py). Stand nur im Gerät: S.gs[Montag]={g:[[Tag,Tipp],…],ok:Tag}.
   Belohnung: Karte fürs Sammelalbum (album.js), Rang aus allen Punkten, Ergebnis als Link oder Bild teilen.
   Wird von index.html mit FanthronSecret({...}) gestartet. Views beginnen mit 'g', Aktionen mit 'G'. */
window.FanthronSecret=function(X){
const {S,tile,save,esc,go,crumb,party,$,report,norm,lev,tol,SITE,rr,album}=X;
const DATA=window.FANTHRON_SECRET||{start:'2027-01-04',weeks:[]};
const PTS=[100,80,60,40,30,20];
/* Ränge aus der Summe aller Punkte: sechs Ränge mit je fünf Stufen = 30 Schritte. [ab Punkten, Name, Punkte je Stufe].
   Eigene Namen, nicht die Stufen vom Ballwissen (quiz.js, TIERS). Kommende Ränge bleiben für Spieler verdeckt. */
const RK=[[0,'Sofa-Trainer',20],[100,'Kurvenbrüller',30],[250,'Spürnase',40],[450,'Taktikfuchs',50],[700,'Vereinsboss',60],[1000,'Fußballkönig',80]],DV=['Bronze','Silber','Gold','Platin','Diamant'],DC=['#eeb078','#dfe7ec','#ffd84a','#a8f3e3','#a9e2ff'],ART=window.FanthronArt;
const STEPS=RK.flatMap(([a,n,d],r)=>DV.map((v,k)=>({at:a+d*k,r,v:k,n:`${n} ${v}`})));
const DAYS=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
S.gs=S.gs||{};
/* Testansicht: Tag wählen geht nur lokal und auf Vorschau-Adressen, nie auf fanthron.de */
const TEST=/^(localhost|127\.0\.0\.1)$|\.fanthron\.pages\.dev$/.test(location.hostname);
let testDay=null;
const utc=k=>{const [y,m,d]=k.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};
const START=utc(DATA.start);
const dayNo=()=>{if(testDay!==null)return START+testDay;const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
const now=()=>{const n=dayNo()-START;return{w:Math.floor(n/7),d:((n%7)+7)%7}};
const key=w=>new Date((START+w*7)*864e5).toISOString().slice(0,10);
const dm=n=>new Date(n*864e5).toLocaleDateString('de-DE',{day:'numeric',month:'long',timeZone:'UTC'});
const get=w=>{const b=atob(DATA.weeks[w]),K='fanthron',u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^K.charCodeAt(i%8);const [n,a,h,s,e,l]=JSON.parse(new TextDecoder().decode(u));return{n,a,h,s,e,l}};
const has=w=>w>=0&&w<DATA.weeks.length;
const st=w=>S.gs[key(w)]||{g:[]};
const pts=w=>{const o=st(w).ok;return o===undefined?0:PTS[o]};
const total=()=>Object.values(S.gs).reduce((s,x)=>s+(x.ok===undefined?0:PTS[x.ok]),0);
const rankI=t=>STEPS.filter(x=>t>=x.at).length-1;
const tierOf=p=>p>=100?'g':p>=60?'s':p?'b':'';
/* Karten fürs Album, neueste zuerst. Name nur, wenn erraten oder aufgelöst. */
const cards=()=>{const {w,d}=now(),r=[];for(let i=Math.min(w,DATA.weeks.length-1);i>=0;i--){const s=st(i),ok=s.ok!==undefined,p=ok||i<w||d===6?get(i):null;r.push({w:i,n:p?p.n:'',e:p?p.e:'',l:p?p.l:'',pts:pts(i),tier:tierOf(pts(i)),day:ok?DAYS[s.ok]:''})}return r};
let ch=null;
const keysOf=p=>{const f=norm(p.n),l=f.split(' ').pop();return [...new Set([f,l,...p.a.map(norm)])]};
const isHit=(p,g)=>{const n=norm(g);return keysOf(p).some(k=>k===n||(n.length>=4&&lev(k,n)<=tol(k)))};
let msg=null,from;

function css(){if($('gcss'))return;const s=document.createElement('style');s.id='gcss';s.textContent=`
.gbox{margin-top:14px;padding:18px;border-radius:18px;background:var(--panel);color:#e9f2ea;background-image:radial-gradient(120% 80% at 50% -20%,#ffffff1c,transparent 60%)}
.gname{font-family:Archivo,sans-serif;font-stretch:112%;font-weight:900;font-size:clamp(26px,7.4vw,40px);line-height:1.1;color:var(--lite);margin:0;overflow-wrap:anywhere}
.gsub{margin:4px 0 0;font-size:14px;color:#ffffffb8}
.ghints{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:8px}
.ghints li{display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:start;padding:12px;border-radius:12px;background:#ffffff0f;font-size:16px;line-height:1.45}
.ghints .gd{font:900 15px/1.5 Archivo,sans-serif;color:#ffffff90}
.ghints li.new{background:#ffffff1f}.ghints li.new .gd{color:var(--lite)}
.ghints li.lock{background:none;padding-block:4px;color:#ffffff90;font-size:14px}
.gweek{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:14px 0 0;padding:0;list-style:none;text-align:center}
.gweek li{padding:7px 0;border-radius:10px;border:2px solid var(--line);font-size:13px;line-height:1.3;color:var(--soft)}
.gweek b{display:block;font:900 17px/1.2 Archivo,sans-serif;color:var(--ink)}
.gweek li.now{border-color:#f4c400}.gweek li.no b{color:var(--red)}.gweek li.ok{background:#1f7a3f;border-color:#1f7a3f;color:#fff}.gweek li.ok b{color:#fff}
.gpast{list-style:none;margin:0;padding:0}.gpast li{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}
.gpast small{display:block;color:var(--soft);font-size:13px}.gpast b.p{white-space:nowrap}
.grank{margin-top:14px;padding:18px 16px 16px;border-radius:20px;color:#e9f2ea;background:#150c2e;background-image:radial-gradient(90% 60% at 50% 18%,var(--rg),transparent 70%);overflow:hidden;text-align:center}
.gr1{position:relative;width:210px;margin:0 auto}.gr1 svg{position:relative;display:block;width:100%;animation:gfl 4s ease-in-out infinite}.gr1 .rays{position:absolute;inset:-45%;border-radius:50%;background:repeating-conic-gradient(#ffffff1f 0 9deg,transparent 9deg 24deg);-webkit-mask:radial-gradient(closest-side,#000 25%,transparent);mask:radial-gradient(closest-side,#000 25%,transparent);animation:gro 40s linear infinite}
@keyframes gfl{50%{transform:translateY(-5px)}}@keyframes gro{to{transform:rotate(1turn)}}
.fa-sh{animation:gsh 5s ease-in-out infinite}@keyframes gsh{0%,55%{transform:translateX(0) skewX(-18deg)}85%,100%{transform:translateX(230px) skewX(-18deg)}}
.grank h3{margin:8px 0 2px;font:900 28px/1.1 Archivo,sans-serif;font-stretch:112%;color:#fff}.grank .gp{margin:0;font-size:15px;color:#ffffffc4}
.grb{height:14px;margin:14px 0 0;border-radius:99px;background:#ffffff24;overflow:hidden}.grb i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#f4c400,#ffe98a);transition:width 1.2s cubic-bezier(.2,.8,.2,1)}
.gdv{display:inline-block;margin:6px 0 0;padding:3px 14px;border-radius:99px;background:var(--dc);color:#150c2e;font:900 15px/1.5 Archivo,sans-serif;letter-spacing:.06em;text-transform:uppercase}
.grank h4{margin:18px 0 0;font:800 15px/1.3 Archivo,sans-serif;color:#ffffffc4}
.gdl,.grl{list-style:none;display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:16px 0 0;padding:0;font-size:12px}.grl{grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.gdl li,.grl li{min-width:0;padding:6px 1px 8px;border-radius:12px}.grl li{background:#ffffff10}.gdl svg,.grl svg{display:block;width:100%;max-width:84px;margin:0 auto 3px}.gdl b,.grl b{display:block;color:#ffffffd0;overflow-wrap:anywhere}.gdl li.on,.grl li.on{box-shadow:inset 0 0 0 2px #f4c400;background:#f4c40022}.gdl .fa-sh,.grl .fa-sh{display:none}
.gup{position:fixed;inset:0;z-index:31;display:grid;place-items:center;padding:16px;overflow:hidden;color:#fff;text-align:center;background:#0b0618f2;background-image:radial-gradient(70% 45% at 50% 40%,var(--rg),transparent);animation:gin .3s ease}
@keyframes gin{from{opacity:0}}
.gup .st,.gr1{pointer-events:none}.gup h2,.gup .gp,.gup .k,.gup .btn{position:relative}
.gup .in{position:relative;width:min(100%,400px)}.gup .k{margin:0;font:800 15px/1.3 Archivo,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f4ff5f}
.gup .st{position:relative;width:min(82vw,330px);aspect-ratio:180/156;margin:22px auto 10px}.gup .st>*{position:absolute;inset:0;width:100%}
.gup .rays{inset:-60%!important;width:auto!important;border-radius:50%;background:repeating-conic-gradient(#ffffff2e 0 8deg,transparent 8deg 22.5deg);-webkit-mask:radial-gradient(closest-side,#000 20%,transparent);mask:radial-gradient(closest-side,#000 20%,transparent);animation:gro 26s linear infinite,gla .6s ease 1s backwards}
.gup .old{opacity:0;animation:gold 1.1s ease}@keyframes gold{0%{opacity:0;transform:scale(.7)}20%,55%{opacity:1;transform:none}62%{transform:translateX(-7px) rotate(-3deg)}69%{transform:translateX(7px) rotate(3deg)}76%{transform:translateX(-8px) rotate(-4deg)}84%{opacity:1;transform:scale(1.08);filter:brightness(1.6)}100%{opacity:0;transform:scale(1.5);filter:brightness(4)}}
.gup .new{animation:gnew .75s cubic-bezier(.2,1.5,.4,1) 1s backwards}@keyframes gnew{0%{opacity:0;transform:scale(2.6) rotateY(90deg);filter:brightness(4)}60%{opacity:1;filter:brightness(1.5)}100%{transform:none;filter:none}}
.gup .ring{border-radius:50%;border:6px solid #fff6c2;opacity:0;animation:gri .8s ease-out 1.25s}@keyframes gri{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(2.1)}}
.gup .new .fa-st{transform-box:fill-box;transform-origin:center;animation:gst .45s cubic-bezier(.2,1.8,.4,1) backwards}@keyframes gst{from{opacity:0;transform:scale(3)}}
.gup .sp{inset:auto!important;left:50%!important;top:50%!important;width:9px!important;height:9px;border-radius:2px;background:var(--c);opacity:0;animation:gsp 1.1s ease-out 1.25s}@keyframes gsp{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(260deg)}}
.gup h2{margin:0;font:900 clamp(32px,10.500vw,48px)/1.05 Archivo,sans-serif;font-stretch:118%;color:#fff;animation:gla .5s ease 1.45s backwards}.gup .gp{margin:10px 0 18px;font-size:16px;line-height:1.45;color:#ffffffd0;animation:gla .5s ease 1.65s backwards}.gup h2 .gdv{display:table;margin:12px auto 0;font-size:20px}.gup .btn{animation:gla .4s ease 1.85s backwards;min-width:160px}@keyframes gla{from{opacity:0;transform:translateY(14px)}}
.gcard .ac.pop{animation:gcp .8s cubic-bezier(.2,1.3,.4,1) .2s backwards}@keyframes gcp{from{opacity:0;transform:perspective(700px) rotateY(160deg) scale(.6)}}
.gcard{display:grid;grid-template-columns:minmax(150px,190px) 1fr;gap:14px;align-items:center;margin-top:16px}.gcard p{margin:0 0 10px}
.gch{margin:0 0 12px;padding:12px 14px;border-radius:14px;background:#4a2a86;color:#fff;font-size:15px;line-height:1.4}.gch b{display:block;font-size:17px}
.gwin{margin:14px 0 0;padding:0;list-style:none;display:grid;gap:8px;font-size:15px;line-height:1.4}.gwin li{display:grid;grid-template-columns:52px 1fr;gap:12px;align-items:center}.gwin svg{display:block;width:52px}.gwin .mc{display:grid;place-items:end center;width:42px;height:56px;margin:auto;border:3px solid #e8b923;border-radius:9px;background:#12261a;overflow:hidden}.gwin .mc svg{width:36px}
@media(max-width:379px){.gdl b,.grl b{font-size:10.500px}.gcard{grid-template-columns:1fr}.gcard .ac{width:100%}}
.gsrc{font-size:13px;color:var(--soft);margin-top:14px;overflow-wrap:anywhere}.gsrc a{color:inherit}
.gtest{margin-top:22px;padding:12px;border:2px dashed var(--line);border-radius:12px;font-size:14px}
.gtest p{margin:12px 0 0!important}.gtest select{min-height:44px;font-size:16px;max-width:100%;margin:6px 8px 0 0}`;document.head.appendChild(s)}
css();

/* Karte auf der Startseite */
function card(){const {w,d}=now();let t,open=false;
 if(w>=DATA.weeks.length||!DATA.weeks.length)return '';
 if(w<0)t=`Startet am Montag, ${dm(START)}. Jeden Tag ein neuer Hinweis.`;
 else{const s=st(w),done=s.ok!==undefined,today=s.g.some(x=>x[0]===d);
  t=d===6?`Heute ist Auflösung${done?`: du hattest ${pts(w)} Punkte`:''}.`
   :done?`Gelöst am ${DAYS[s.ok]}: ${pts(w)} Punkte. Auflösung am Sonntag.`
   :today?'Dein Tipp für heute ist weg. Morgen kommt der nächste Hinweis.'
   :(open=true,`Hinweis ${d+1} von 6 ist da. Heute gibt es ${PTS[d]} Punkte.`)}
 return tile({em:'🕵️',nm:'Geheim&shy;spieler',name:'Geheimspieler',sub:t.split(/(?<!\d)\. /)[0].replace(/\.$/,''),go:open?'Tippen':'',acc:'#4a2a86',act:'Gopen'})}

const testBar=()=>!TEST?'':`<div class="gtest"><b>Nur in der Vorschau:</b> Tag auswählen<br><select id="gtday" aria-label="Testtag">${DATA.weeks.map((_,w)=>DAYS.map((n,d)=>`<option value="${w*7+d}"${testDay===w*7+d?' selected':''}>Woche ${w+1}, ${n}</option>`).join('')).join('')}</select><button class="btn ghost" type="button" data-act="Gtest">Tag ansehen</button> <button class="btn ghost" type="button" data-act="Greset">Tipps löschen</button><p style="margin:12px 0 6px"><b>Rangaufstieg ansehen:</b></p><select id="grk" aria-label="Rang">${STEPS.slice(1).map((x,i)=>`<option value="${i+1}">${x.n}</option>`).join('')}</select><button class="btn ghost" type="button" data-act="Grank">Abspielen</button></div>`;

function weekRow(w,d){const s=st(w);return `<ol class="gweek" aria-label="Deine Woche">${PTS.map((p,i)=>{const g=s.g.find(x=>x[0]===i),ok=s.ok===i;
 const c=ok?'ok':g?'no':i===d&&s.ok===undefined?'now':'';const a=ok?`richtig, ${p} Punkte`:g?'falsch':`${p} Punkte möglich`;
 return `<li class="${c}" aria-label="${DAYS[i]}: ${a}"><span aria-hidden="true">${DAYS[i].slice(0,2)}</span><b aria-hidden="true">${g&&!ok?'✗':p}</b></li>`}).join('')}</ol>`}

function past(w){const l=[];for(let i=Math.min(w,DATA.weeks.length)-1;i>=0;i--){const s=st(i);l.push(`<li><span>${esc(get(i).n)}<small>Woche ab ${dm(START+i*7)}</small></span><b class="p">${s.ok!==undefined?pts(i)+' Punkte':s.g.length?'nicht erraten':'–'}</b></li>`)}
 return l.length?`<h2 class="sec">Bisherige Geheimspieler</h2><ul class="gpast">${l.join('')}</ul>`:''}

const GLOW=['#5b6f7b99','#c2452daa','#2468b8bb','#1e8a4cbb','#4c50b8cc','#8a3fd1cc'];
/* from: Punkte vor dem Tipp, damit der Balken sichtbar wächst */
const nextLine=t=>{const i=rankI(t),c=STEPS[i],x=STEPS[i+1];return !x?'Mehr geht nicht. Der Thron gehört dir.':x.r===c.r?`Noch ${x.at-t} Punkte bis ${DV[x.v]}`:`Noch ${x.at-t} Punkte, dann lüftet sich der nächste Rang`};
function rankBox(from){const t=total(),i=rankI(t),c=STEPS[i],x=STEPS[i+1],pc=v=>x?Math.max(0,Math.round(100*(v-c.at)/(x.at-c.at))):100;
 if(from!==undefined)setTimeout(()=>{const b=document.querySelector('.grb i');if(b)b.style.width=pc(t)+'%'},500);
 return `<h2 class="sec">Dein Rang</h2><div class="grank" style="--rg:${GLOW[c.r]}"><div class="gr1" aria-hidden="true">${c.v>1?'<span class="rays"></span>':''}${ART.rank(c.r,c.v)}</div><h3>${RK[c.r][1]}</h3><span class="gdv" style="--dc:${DC[c.v]}">${DV[c.v]}</span>
 <div class="grb" aria-hidden="true"><i style="width:${pc(from??t)}%"></i></div><p class="gp"><b>${t} Punkte</b> · ${nextLine(t)}</p>
 <ol class="gdl" aria-label="Stufen in diesem Rang">${DV.map((n,k)=>`<li class="${k===c.v?'on':''}"${k===c.v?' aria-current="true"':''}>${k<=c.v?ART.rank(c.r,k):ART.mystery()}<b>${n}</b></li>`).join('')}</ol>
 <h4>Alle Ränge</h4><ol class="grl">${RK.map((q,k)=>`<li class="${k===c.r?'on':''}"${k===c.r?' aria-current="true"':''}>${k<c.r?ART.rank(k,4):k===c.r?ART.rank(k,c.v):ART.mystery()}<b>${k<=c.r?q[1]:'<span aria-hidden="true">? ? ?</span><span class="sr">noch verdeckt</span>'}</b></li>`).join('')}</ol></div>`}
/* Rangaufstieg: altes Abzeichen zerspringt, neues schlägt ein. Ohne Animation bei „Bewegung reduzieren“ (Regel in index.html). */
function rankUp(a,b){document.querySelector('.gup')?.remove();document.querySelector('.party')?.remove();
 const last=document.activeElement,d=document.createElement('div'),A=STEPS[a],B=STEPS[b];d.className='gup';d.style.setProperty('--rg',GLOW[B.r]);d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','gupT');
 const sp=[...Array(26)].map((_,i)=>{const w=i/26*Math.PI*2,q=130+i*37%90;return `<i class="sp" style="--x:${Math.round(Math.cos(w)*q)}px;--y:${Math.round(Math.sin(w)*q)}px;--c:${['#f4ff5f','#f4c400','#fff'][i%3]}"></i>`}).join('');
 d.innerHTML=`<div class="in"><p class="k">${A.r===B.r?'Aufstieg':'Neuer Rang'}</p><div class="st" aria-hidden="true"><span class="rays"></span><span class="ring"></span>${sp}${ART.rank(A.r,A.v,'old')}${ART.rank(B.r,B.v,'new')}</div><h2 id="gupT" lang="de">${RK[B.r][1]}<span class="gdv" style="--dc:${DC[B.v]}">${DV[B.v]}</span></h2><p class="gp">${nextLine(Math.max(B.at,total()))}</p><button class="btn" type="button">Weiter</button></div>`;
 d.querySelectorAll('.new .fa-st').forEach((e,i)=>e.style.animationDelay=1.7+i*.12+'s');
 const close=()=>{d.remove();if(last?.isConnected)last.focus()};
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.btn'))close()});d.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab')e.preventDefault()});
 document.body.append(d);d.querySelector('.btn').focus();}
const winBox=()=>`<h2 class="sec">Das holst du dir</h2><ul class="gwin"><li><span class="mc" aria-hidden="true">${ART.secret()}</span><span><b>Seine Karte</b> fürs Sammelalbum. Gold gibt es nur am Montag mit 100 Punkten, danach Silber und Bronze.</span></li><li><span aria-hidden="true">${ART.mystery()}</span><span><b>Punkte für deinen Rang.</b> Jeder Rang geht von Bronze bis Diamant. Welcher danach kommt, siehst du erst, wenn du ihn hast.</span></li></ul>`;
/* Herausforderung aus einem geteilten Link: #geheim=Montag~Tag */
function chBox(w){if(!ch)return '';const same=ch.w===w;
 return `<p class="gch"><b>Du wurdest herausgefordert!</b>${same?`Erkannt am ${DAYS[ch.d]} mit ${PTS[ch.d]} Punkten. Schaffst du das auch?`:`Der Link gehört zur Woche ab ${dm(START+ch.w*7)}.${has(w)?' Hier ist der aktuelle Geheimspieler.':''}`}</p>`}

function renderG(){const {w,d}=now(),head=crumb('Geheimspieler der Woche')+'<h1>Geheimspieler der Woche</h1>';
 if(!has(w))return head+`<p class="setq">${w<0?`Am Montag, ${dm(START)}, geht es los. Von Montag bis Samstag kommt jeden Tag ein neuer Hinweis auf einen bekannten Spieler. Du hast einen Tipp pro Tag. Je früher du richtig liegst, desto mehr Punkte bekommst du. Am Sonntag ist Auflösung.`:'Gerade ist Pause. Neue Geheimspieler kommen bald.'}</p>`+(w<0?winBox():'')+rankBox()+past(w)+testBar();
 const p=get(w),s=st(w),done=s.ok!==undefined,sun=d===6,open=done||sun,tipped=s.g.some(x=>x[0]===d);
 const n=sun?6:d+1;
 const hints=p.h.slice(0,n).map((t,i)=>`<li class="${i===d?'new':''}"><span class="gd">${DAYS[i].slice(0,2)}</span><span>${esc(t)}</span></li>`).join('')+(n<6?`<li class="lock"><span class="gd" aria-hidden="true">🔒</span><span>${6-n===1?'Noch ein Hinweis, er kommt morgen.':`Noch ${6-n} Hinweise. Der nächste kommt morgen.`}</span></li>`:'');
 let h=head+chBox(w)+`<p class="setq">${sun?'Auflösung!'+(has(w+1)?' Morgen startet der nächste Geheimspieler.':''):`Wer bin ich? Jeden Tag ein neuer Hinweis, ein Tipp pro Tag. Heute gibt es ${PTS[d]} Punkte.`}</p>
 <div class="gbox"><p class="gname">${open?esc(p.n):'? ? ?'}</p><p class="gsub">${done?`Erraten am ${DAYS[s.ok]} mit ${s.ok===0?'einem Hinweis':(s.ok+1)+' Hinweisen'}: ${pts(w)} Punkte`:sun?(s.g.length?'Diesmal nicht erraten. Nächste Woche klappt es.':'Du hast diese Woche nicht mitgeraten.'):`Woche ${w+1} · ${DAYS[d]}`}</p>
 <ol class="ghints">${hints}</ol></div>`;
 if(!open&&!tipped)h+=`<form class="ctl" id="gform" autocomplete="off"><label class="sr" for="gguess">Spielername</label><input id="gguess" placeholder="Name eintippen …" enterkeyhint="go" maxlength="60"><button class="btn" type="submit">Raten</button></form>`;
 h+=`<div class="msg${msg&&msg.bad?' bad':''}" id="gmsg" role="status" style="margin-top:10px">${msg?esc(msg.t):!open&&tipped?'Dein Tipp für heute ist weg. Morgen kommt der nächste Hinweis.':''}</div>`;
 h+=weekRow(w,d);
 if(s.g.some(x=>x[0]!==s.ok))h+=`<p class="note">Falsch getippt: ${s.g.filter(x=>x[0]!==s.ok).map(x=>esc(x[1])).join(', ')}</p>`;
 if(done)h+=`<div class="gcard">${album().secret?.(w)||''}<div><p><b>${{g:'Gold',s:'Silber',b:'Bronze'}[tierOf(pts(w))]}-Karte gesichert!</b> Sie liegt jetzt in deinem Sammelalbum.</p><button class="btn ghost" type="button" data-act="Aopen">Zum Album</button></div></div>`;
 if(done||sun&&s.g.length)h+=`<div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn" type="button" data-act="Gshare">Freunde herausfordern</button>${done?'<button class="btn ghost" type="button" data-act="Gimg">Als Bild teilen</button>':''}</div>`;
 if(!open)h+=winBox();
 h+=rankBox(from);
 if(open&&sun)h+=`<p class="gsrc">Quellen: ${p.s.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(new URL(u).hostname.replace(/^www\./,''))}</a>`).join(', ')}</p><button class="repb" type="button" data-act="Greport">⚑ Fehler melden</button>`;
 return h+past(w)+testBar()}

function guess(v){const {w,d}=now();if(!has(w)||d===6)return;const s=st(w);if(s.ok!==undefined||s.g.some(x=>x[0]===d)){msg=null;X.render();return}
 const g=v.trim(),n=norm(g);
 const say=t=>{$('gmsg').textContent=t;$('gmsg').className='msg';$('gguess').focus()};
 if(n.length<3)return say('Bitte mindestens drei Buchstaben eingeben.');
 if(s.g.some(x=>norm(x[1])===n))return say('Den hast du schon getippt. Nimm einen anderen Namen.');
 const p=get(w),hit=isHit(p,g),t0=total(),r0=rankI(t0);s.g.push([d,g]);if(hit)s.ok=d;S.gs[key(w)]=s;save(S);
 const r1=rankI(total()),up=r1>r0?` ${STEPS[r1].r>STEPS[r0].r?'Neuer Rang':'Aufstieg'}: ${STEPS[r1].n}!`:'';
 msg=hit?{t:`Richtig! ${PTS[d]} Punkte für dich.${up}`}:{t:d===5?'Leider falsch. Morgen ist Auflösung.':'Leider falsch. Morgen kommt der nächste Hinweis.',bad:true};
 from=hit?Math.max(t0,STEPS[r1].at):undefined;
 X.render();msg=null;from=undefined;
 if(hit){document.querySelector('.gcard .ac')?.classList.add('pop');party(`${p.n} · ${PTS[d]} Punkte`);
  if(up)setTimeout(()=>{if(document.querySelector('.grank'))rankUp(r0,r1)},matchMedia('(prefers-reduced-motion: reduce)').matches?300:2700)}
 if((hit||d===5)&&window.FanthronStats)FanthronStats.track('game_end',{mode:'secret',list:key(w),n:hit?PTS[d]:0,of:100})}
document.addEventListener('submit',e=>{if(e.target.id!=='gform')return;e.preventDefault();guess($('gguess').value)});

const shareLine=w=>`Ich habe den Geheimspieler der Woche am ${DAYS[st(w).ok]} mit ${pts(w)} Punkten erkannt. Du auch?`;
const link=w=>`${SITE}#geheim=${key(w)}~${st(w).ok}`;
/* Ergebnisbild 1080×1920 ohne Namen, damit nichts verraten wird */
async function image(w){try{await document.fonts.load('900 80px Archivo');await document.fonts.load('600 40px Inter')}catch{}
 const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),s=st(w),p=pts(w),ri=rankI(total()),r=STEPS[ri],[bi,si]=await Promise.all([ART.img(ART.rank(r.r,r.v)),ART.img(ART.secret(tierOf(p)))]),col={g:'#e8b923',s:'#b9c4cc',b:'#c98a4f'}[tierOf(p)];
 let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a2170');g.addColorStop(1,'#0d0720');c.fillStyle=g;c.fillRect(0,0,W,H);
 const T=(t,y,f,k)=>{c.font=f;c.fillStyle=k;c.fillText(t,W/2,y)};
 c.font='900 64px Archivo, Impact, sans-serif';const wa=c.measureText('FAN').width,wb=c.measureText('THRON').width,x0=W/2-(wa+wb)/2;
 c.textAlign='left';c.fillStyle='#fff';c.fillText('FAN',x0,170);c.fillStyle='#f4ff5f';c.fillText('THRON',x0+wa,170);c.textAlign='center';
 T('Geheimspieler der Woche',250,'800 52px Archivo, sans-serif','#fff');
 rr(c,110,320,410,540,44);c.fillStyle='#12261a';c.fill();c.lineWidth=14;c.strokeStyle=col;c.stroke();if(si)c.drawImage(si,165,425,300,275);
 c.textAlign='center';c.font='900 42px Archivo, sans-serif';c.fillStyle=col;c.fillText({g:'GOLD',s:'SILBER',b:'BRONZE'}[tierOf(p)]+'-KARTE',315,815);
 if(bi)c.drawImage(bi,550,310,450,390);c.textAlign='center';c.fillStyle='rgba(255,255,255,.75)';c.font='600 34px Inter, sans-serif';c.fillText('Mein Rang',775,755);c.fillStyle='#fff';c.font='900 50px Archivo, sans-serif';c.fillText(RK[r.r][1],775,812);c.fillStyle=DC[r.v];c.font='900 42px Archivo, sans-serif';c.fillText(DV[r.v],775,864);
 T(String(p),1180,'900 230px Archivo, Impact, sans-serif','#f4ff5f');T(`Punkte, erkannt am ${DAYS[s.ok]}`,1255,'800 50px Archivo, sans-serif','#fff');
 PTS.forEach((_,i)=>{const x=135+i*138,ok=s.ok===i,no=!ok&&s.g.some(q=>q[0]===i);rr(c,x,1320,120,120,24);c.fillStyle=ok?'#1f7a3f':no?'#b3322c':'rgba(255,255,255,.12)';c.fill();c.font='900 46px Archivo, sans-serif';c.fillStyle='#fff';c.fillText(DAYS[i].slice(0,2),x+60,1397)});
 rr(c,130,1640,W-260,120,60);c.fillStyle='#f4c400';c.fill();T('Erkennst du ihn auch? fanthron.de',1716,'900 42px Archivo, sans-serif','#111');
 return cv}
async function shareImg(){const {w}=now();if(!has(w)||st(w).ok===undefined)return;const cv=await image(w),blob=await new Promise(r=>cv.toBlob(r,'image/png')),file=blob&&new File([blob],'fanthron-geheimspieler.png',{type:'image/png'});
 if(window.FanthronStats)FanthronStats.track('share',{via:'secretimg'});
 try{if(file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:`${shareLine(w)} ${link(w)}`});return}}catch(e){if(e&&e.name==='AbortError')return}
 const last=document.activeElement,d=document.createElement('div');d.className='sheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Ergebnisbild');
 d.innerHTML=`<div class="box"><img alt="Ergebnisbild: ${pts(w)} Punkte beim Geheimspieler der Woche" src="${cv.toDataURL('image/png')}"><p>Lange drücken oder Rechtsklick, um das Bild zu speichern.</p><div class="acts"><button class="btn ghost" type="button" data-x>Schließen</button></div></div>`;
 const close=()=>{d.remove();last?.focus?.()};d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))close()});d.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 document.body.append(d);d.querySelector('[data-x]').focus()}
async function share(b){const {w}=now(),s=st(w),grid=PTS.map((_,i)=>s.ok===i?'🟩':s.g.some(x=>x[0]===i)?'🟥':'⬜').join('');
 const t=s.ok!==undefined?`${shareLine(w)}\n${grid}\n${link(w)}`:`Ich habe den Geheimspieler der Woche auf Fanthron nicht erraten. Schaffst du den nächsten?\n${grid}\n${SITE}#geheim`;
 if(window.FanthronStats)FanthronStats.track('share',{via:'secret'});
 try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(t);b.textContent='Kopiert!'}catch{b.textContent='Kopieren nicht möglich'}setTimeout(()=>b.textContent='Freunde herausfordern',1800)}

function gAct(a,b){
 if(a==='Gopen'){ch=null;go({v:'gweek'})}
 else if(a==='Gimg')shareImg();
 else if(a==='Gshare')share(b);
 else if(a==='Greport'){const {w}=now(),p=get(w);report({kind:'Geheimspieler',id:key(w),title:p.n,text:p.h.join('\n'),src:p.s.join(' ')})}
 else if(TEST&&a==='Gtest'){testDay=+$('gtday').value;X.render()}
 else if(TEST&&a==='Grank'){const k=+$('grk').value;rankUp(k-1,k);$('grk').value=Math.min(k+1,STEPS.length-1)}
 else if(TEST&&a==='Greset'){S.gs={};save(S);X.render()}}
function checkHash(){const m=/^#geheim(?:=(\d{4}-\d\d-\d\d)~([0-5]))?$/.exec(location.hash);if(!m)return false;
 if(m[1]){const i=(utc(m[1])-START)/7;if(Number.isInteger(i)&&has(i)&&i<=now().w)ch={w:i,d:+m[2]}}
 try{history.replaceState(null,'',location.pathname+location.search)}catch{}go({v:'gweek'});return true}
return {renderG,gAct,card,cards,checkHash};
};
