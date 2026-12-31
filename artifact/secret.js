/* Fanthron – „Geheimspieler der Woche“
   Mo–Sa jeden Tag ein neuer Hinweis und ein Tipp pro Tag, Sonntag Auflösung. Früher richtig = mehr Punkte.
   Spieler und Hinweise stehen in secret-data.js (tools/secret_build.py). Stand nur im Gerät: S.gs[Montag]={g:[[Tag,Tipp],…],ok:Tag}.
   Wird von index.html mit FanthronSecret({...}) gestartet. Views beginnen mit 'g', Aktionen mit 'G'. */
window.FanthronSecret=function(X){
const {S,save,esc,go,crumb,party,$,report,norm,lev,tol,SITE}=X;
const DATA=window.FANTHRON_SECRET||{start:'2027-01-04',weeks:[]};
const PTS=[100,80,60,40,30,20];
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
const get=w=>{const b=atob(DATA.weeks[w]),K='fanthron',u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^K.charCodeAt(i%8);const [n,a,h,s]=JSON.parse(new TextDecoder().decode(u));return{n,a,h,s}};
const has=w=>w>=0&&w<DATA.weeks.length;
const st=w=>S.gs[key(w)]||{g:[]};
const pts=w=>{const o=st(w).ok;return o===undefined?0:PTS[o]};
const total=()=>DATA.weeks.reduce((s,_,w)=>s+pts(w),0);
const keysOf=p=>{const f=norm(p.n),l=f.split(' ').pop();return [...new Set([f,l,...p.a.map(norm)])]};
const isHit=(p,g)=>{const n=norm(g);return keysOf(p).some(k=>k===n||(n.length>=4&&lev(k,n)<=tol(k)))};
let msg=null;

function css(){if($('gcss'))return;const s=document.createElement('style');s.id='gcss';s.textContent=`
.gcard{display:flex;align-items:center;gap:14px;width:100%;margin-top:14px;padding:16px;border-radius:18px;border:2px solid var(--line);background:light-dark(#fff,#0f2a1b);color:var(--ink);font:inherit;text-align:left;cursor:pointer}
.gcard:hover{border-color:var(--ink)}.gcard:focus-visible{outline:3px solid #f4c400;outline-offset:2px}
.gcard .gq{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:14px;background:var(--panel);color:var(--lite);font:900 32px/1 Archivo,sans-serif}
.gcard b{display:block;font-family:Archivo,sans-serif;font-stretch:112%;font-weight:900;font-size:20px;line-height:1.15}
.gcard small{display:block;font-size:14px;line-height:1.4;color:var(--soft);margin-top:3px}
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
.gsrc{font-size:13px;color:var(--soft);margin-top:14px;overflow-wrap:anywhere}.gsrc a{color:inherit}
.gtest{margin-top:22px;padding:12px;border:2px dashed var(--line);border-radius:12px;font-size:14px}
.gtest select{min-height:44px;font-size:16px;max-width:100%;margin:6px 8px 0 0}`;document.head.appendChild(s)}
css();

/* Karte auf der Startseite */
function card(){const {w,d}=now();let t;
 if(w>=DATA.weeks.length||!DATA.weeks.length)return '';
 if(w<0)t=`Startet am Montag, ${dm(START)}. Jeden Tag ein neuer Hinweis.`;
 else{const s=st(w),done=s.ok!==undefined,today=s.g.some(x=>x[0]===d);
  t=d===6?`Heute ist Auflösung${done?`: du hattest ${pts(w)} Punkte`:''}.`
   :done?`Gelöst am ${DAYS[s.ok]}: ${pts(w)} Punkte. Auflösung am Sonntag.`
   :today?'Dein Tipp für heute ist weg. Morgen kommt der nächste Hinweis.'
   :`Hinweis ${d+1} von 6 ist da. Heute gibt es ${PTS[d]} Punkte.`}
 return `<button class="gcard" type="button" data-act="Gopen"><span class="gq" aria-hidden="true">?</span><span><b>Geheimspieler der Woche</b><small>${t}</small></span></button>`}

const testBar=()=>!TEST?'':`<div class="gtest"><b>Nur in der Vorschau:</b> Tag auswählen<br><select id="gtday" aria-label="Testtag">${DATA.weeks.map((_,w)=>DAYS.map((n,d)=>`<option value="${w*7+d}"${testDay===w*7+d?' selected':''}>Woche ${w+1}, ${n}</option>`).join('')).join('')}</select><button class="btn ghost" type="button" data-act="Gtest">Tag ansehen</button> <button class="btn ghost" type="button" data-act="Greset">Tipps löschen</button></div>`;

function weekRow(w,d){const s=st(w);return `<ol class="gweek" aria-label="Deine Woche">${PTS.map((p,i)=>{const g=s.g.find(x=>x[0]===i),ok=s.ok===i;
 const c=ok?'ok':g?'no':i===d&&s.ok===undefined?'now':'';const a=ok?`richtig, ${p} Punkte`:g?'falsch':`${p} Punkte möglich`;
 return `<li class="${c}" aria-label="${DAYS[i]}: ${a}"><span aria-hidden="true">${DAYS[i].slice(0,2)}</span><b aria-hidden="true">${g&&!ok?'✗':p}</b></li>`}).join('')}</ol>`}

function past(w){const l=[];for(let i=Math.min(w,DATA.weeks.length)-1;i>=0;i--){const s=st(i);l.push(`<li><span>${esc(get(i).n)}<small>Woche ab ${dm(START+i*7)}</small></span><b class="p">${s.ok!==undefined?pts(i)+' Punkte':s.g.length?'nicht erraten':'–'}</b></li>`)}
 return l.length?`<h2 class="sec">Bisherige Geheimspieler</h2><ul class="gpast">${l.join('')}</ul>`:''}

function renderG(){const {w,d}=now(),head=crumb('Geheimspieler der Woche')+'<h1>Geheimspieler der Woche</h1>';
 if(!has(w))return head+`<p class="setq">${w<0?`Am Montag, ${dm(START)}, geht es los. Von Montag bis Samstag kommt jeden Tag ein neuer Hinweis auf einen bekannten Spieler. Du hast einen Tipp pro Tag. Je früher du richtig liegst, desto mehr Punkte bekommst du. Am Sonntag ist Auflösung.`:'Gerade ist Pause. Neue Geheimspieler kommen bald.'}</p>`+past(w)+testBar();
 const p=get(w),s=st(w),done=s.ok!==undefined,sun=d===6,open=done||sun,tipped=s.g.some(x=>x[0]===d);
 const n=sun?6:d+1;
 const hints=p.h.slice(0,n).map((t,i)=>`<li class="${i===d?'new':''}"><span class="gd">${DAYS[i].slice(0,2)}</span><span>${esc(t)}</span></li>`).join('')+(n<6?`<li class="lock"><span class="gd" aria-hidden="true">🔒</span><span>${6-n===1?'Noch ein Hinweis, er kommt morgen.':`Noch ${6-n} Hinweise. Der nächste kommt morgen.`}</span></li>`:'');
 let h=head+`<p class="setq">${sun?'Auflösung!'+(has(w+1)?' Morgen startet der nächste Geheimspieler.':''):`Wer bin ich? Jeden Tag ein neuer Hinweis, ein Tipp pro Tag. Heute gibt es ${PTS[d]} Punkte.`}</p>
 <div class="gbox"><p class="gname">${open?esc(p.n):'? ? ?'}</p><p class="gsub">${done?`Erraten am ${DAYS[s.ok]} mit ${s.ok===0?'einem Hinweis':(s.ok+1)+' Hinweisen'}: ${pts(w)} Punkte`:sun?(s.g.length?'Diesmal nicht erraten. Nächste Woche klappt es.':'Du hast diese Woche nicht mitgeraten.'):`Woche ${w+1} · ${DAYS[d]}`}</p>
 <ol class="ghints">${hints}</ol></div>`;
 if(!open&&!tipped)h+=`<form class="ctl" id="gform" autocomplete="off"><label class="sr" for="gguess">Spielername</label><input id="gguess" placeholder="Name eintippen …" enterkeyhint="go" maxlength="60"><button class="btn" type="submit">Raten</button></form>`;
 h+=`<div class="msg${msg&&msg.bad?' bad':''}" id="gmsg" role="status" style="margin-top:10px">${msg?esc(msg.t):!open&&tipped?'Dein Tipp für heute ist weg. Morgen kommt der nächste Hinweis.':''}</div>`;
 h+=weekRow(w,d);
 if(s.g.some(x=>x[0]!==s.ok))h+=`<p class="note">Falsch getippt: ${s.g.filter(x=>x[0]!==s.ok).map(x=>esc(x[1])).join(', ')}</p>`;
 if(done||sun&&s.g.length)h+=`<div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn" type="button" data-act="Gshare">Freunde herausfordern</button></div>`;
 if(total())h+=`<p class="note">Deine Punkte insgesamt: <b>${total()}</b></p>`;
 if(open&&sun)h+=`<p class="gsrc">Quellen: ${p.s.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(new URL(u).hostname.replace(/^www\./,''))}</a>`).join(', ')}</p><button class="repb" type="button" data-act="Greport">⚑ Fehler melden</button>`;
 return h+past(w)+testBar()}

function guess(v){const {w,d}=now();if(!has(w)||d===6)return;const s=st(w);if(s.ok!==undefined||s.g.some(x=>x[0]===d)){msg=null;X.render();return}
 const g=v.trim(),n=norm(g);
 const say=t=>{$('gmsg').textContent=t;$('gmsg').className='msg';$('gguess').focus()};
 if(n.length<3)return say('Bitte mindestens drei Buchstaben eingeben.');
 if(s.g.some(x=>norm(x[1])===n))return say('Den hast du schon getippt. Nimm einen anderen Namen.');
 const p=get(w),hit=isHit(p,g);s.g.push([d,g]);if(hit)s.ok=d;S.gs[key(w)]=s;save(S);
 msg=hit?{t:`Richtig! ${PTS[d]} Punkte für dich.`}:{t:d===5?'Leider falsch. Morgen ist Auflösung.':'Leider falsch. Morgen kommt der nächste Hinweis.',bad:true};
 X.render();msg=null;if(hit)party(`${p.n} · ${PTS[d]} Punkte`);
 if((hit||d===5)&&window.FanthronStats)FanthronStats.track('game_end',{mode:'secret',list:key(w),n:hit?PTS[d]:0,of:100})}
document.addEventListener('submit',e=>{if(e.target.id!=='gform')return;e.preventDefault();guess($('gguess').value)});

async function share(b){const {w}=now(),s=st(w),grid=PTS.map((_,i)=>s.ok===i?'🟩':s.g.some(x=>x[0]===i)?'🟥':'⬜').join('');
 const t=`Fanthron · Geheimspieler der Woche ${w+1}\n${grid}\n${s.ok!==undefined?`Am ${DAYS[s.ok]} erraten: ${pts(w)} Punkte. Schaffst du mehr?`:'Ich habe ihn nicht erraten. Schaffst du es nächste Woche?'}\n${SITE}#geheim`;
 if(window.FanthronStats)FanthronStats.track('share',{via:'secret'});
 try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(t);b.textContent='Kopiert!'}catch{b.textContent='Kopieren nicht möglich'}setTimeout(()=>b.textContent='Freunde herausfordern',1800)}

function gAct(a,b){
 if(a==='Gopen')go({v:'gweek'});
 else if(a==='Gshare')share(b);
 else if(a==='Greport'){const {w}=now(),p=get(w);report({kind:'Geheimspieler',id:key(w),title:p.n,text:p.h.join('\n'),src:p.s.join(' ')})}
 else if(TEST&&a==='Gtest'){testDay=+$('gtday').value;X.render()}
 else if(TEST&&a==='Greset'){S.gs={};save(S);X.render()}}
function checkHash(){if(location.hash!=='#geheim')return false;try{history.replaceState(null,'',location.pathname+location.search)}catch{}go({v:'gweek'});return true}
return {renderG,gAct,card,checkHash};
};
