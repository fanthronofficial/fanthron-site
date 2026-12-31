/* Fanthron – Modus „Wer baut die bessere Mannschaft?“
   Spielerpool oben (eigene Bewertung, keine Fremddaten), Ablauf darunter.
   Wird von index.html mit FanthronTeam({...}) gestartet. Views beginnen mit 'x', Aktionen mit 'X'. */
window.FanthronTeam=function(X){
const {S,tile,save,esc,go,crumb,ICON,rr,party,$}=X;const NAV=X.nav;
ICON.shirt='<svg viewBox="0 0 24 24"><path d="M8.5 3 3 6l2.2 5 2.3-1.1V21h9V9.9l2.3 1.1L21 6l-5.5-3c-.6 1.6-1.9 2.6-3.5 2.6S9.1 4.6 8.5 3z" fill="#fff"/></svg>';

/* ---------- Spielerpool ----------
   Name|Position|Stärke|Land|Preis (optional)
   Position: TW Torwart, AB Abwehr, MF Mittelfeld, ST Sturm (inkl. Flügel).
   Stärke 75–99 = unsere Meinung zum Spieler auf dem Höhepunkt seiner Karriere.
   Ruf in Punkten (1–8): so viel ist der Spieler dem Computer-Gegner ungefähr wert.
   Ohne Angabe folgt er der Stärke (siehe basePrice). Ein eigener Wert macht einen Spieler
   unterschätzt (Legende, Computer gibt zu wenig) oder überschätzt (Hype, Computer gibt zu viel). */
const RAW=`
Manuel Neuer|TW|94|Deutschland
Gianluigi Buffon|TW|94|Italien
Oliver Kahn|TW|93|Deutschland
Iker Casillas|TW|92|Spanien
Peter Schmeichel|TW|91|Dänemark
Thibaut Courtois|TW|91|Belgien
Alisson|TW|90|Brasilien
Petr Čech|TW|89|Tschechien
Edwin van der Sar|TW|89|Niederlande
Jan Oblak|TW|89|Slowenien
Marc-André ter Stegen|TW|88|Deutschland
Gianluigi Donnarumma|TW|88|Italien
Ederson|TW|86|Brasilien
Emiliano Martínez|TW|86|Argentinien|4
Keylor Navas|TW|86|Costa Rica
Hugo Lloris|TW|86|Frankreich
Mike Maignan|TW|86|Frankreich
Jens Lehmann|TW|85|Deutschland
Víctor Valdés|TW|85|Spanien
Yann Sommer|TW|84|Schweiz
Gregor Kobel|TW|84|Schweiz
Bernd Leno|TW|82|Deutschland
Kevin Trapp|TW|82|Deutschland
Roman Weidenfeller|TW|80|Deutschland
Franz Beckenbauer|AB|97|Deutschland|7
Paolo Maldini|AB|96|Italien|7
Sergio Ramos|AB|93|Spanien
Fabio Cannavaro|AB|92|Italien
Philipp Lahm|AB|92|Deutschland
Cafu|AB|92|Brasilien
Virgil van Dijk|AB|92|Niederlande
Roberto Carlos|AB|91|Brasilien|6
Carles Puyol|AB|90|Spanien
Thiago Silva|AB|90|Brasilien
Dani Alves|AB|90|Brasilien
Gerard Piqué|AB|89|Spanien
Mats Hummels|AB|89|Deutschland
John Terry|AB|89|England
Rio Ferdinand|AB|89|England
Giorgio Chiellini|AB|89|Italien
Marcelo|AB|89|Brasilien
Jérôme Boateng|AB|88|Deutschland
David Alaba|AB|88|Österreich
Rúben Dias|AB|88|Portugal
Raphaël Varane|AB|87|Frankreich
Achraf Hakimi|AB|87|Marokko|4
Trent Alexander-Arnold|AB|87|England|4
Dani Carvajal|AB|87|Spanien
Jordi Alba|AB|87|Spanien
William Saliba|AB|87|Frankreich
Pepe|AB|87|Portugal
Antonio Rüdiger|AB|86|Deutschland
Alphonso Davies|AB|86|Kanada|4
Benjamin Pavard|AB|84|Frankreich
Ronald Araújo|AB|84|Uruguay
Nico Schlotterbeck|AB|83|Deutschland
Jonathan Tah|AB|83|Deutschland
Dayot Upamecano|AB|83|Frankreich|3
Per Mertesacker|AB|83|Deutschland
Diego Maradona|MF|98|Argentinien
Zinédine Zidane|MF|97|Frankreich
Lothar Matthäus|MF|94|Deutschland|5
Xavi|MF|94|Spanien
Andrés Iniesta|MF|94|Spanien
Luka Modrić|MF|93|Kroatien
Kaká|MF|93|Brasilien|5
Ronaldinho|MF|93|Brasilien|7
Toni Kroos|MF|92|Deutschland
Kevin De Bruyne|MF|92|Belgien
Andrea Pirlo|MF|92|Italien
Luís Figo|MF|92|Portugal
Rodri|MF|91|Spanien
Steven Gerrard|MF|90|England
Patrick Vieira|MF|90|Frankreich
Jude Bellingham|MF|90|England|7
Frank Lampard|MF|89|England
Paul Scholes|MF|89|England
Michael Ballack|MF|89|Deutschland
Bastian Schweinsteiger|MF|89|Deutschland
Joshua Kimmich|MF|89|Deutschland
Sergio Busquets|MF|89|Spanien
Xabi Alonso|MF|89|Spanien
N'Golo Kanté|MF|89|Frankreich
Roy Keane|MF|89|Irland
Jamal Musiala|MF|88|Deutschland|6
Florian Wirtz|MF|88|Deutschland|6
Pedri|MF|88|Spanien
Federico Valverde|MF|88|Uruguay
Casemiro|MF|88|Brasilien
Mesut Özil|MF|88|Deutschland
David Beckham|MF|88|England|6
Marco Reus|MF|87|Deutschland
Frenkie de Jong|MF|87|Niederlande
İlkay Gündoğan|MF|87|Deutschland
Thiago Alcântara|MF|87|Spanien
Bruno Fernandes|MF|87|Portugal
Mario Götze|MF|85|Deutschland|4
Leon Goretzka|MF|85|Deutschland
Sami Khedira|MF|85|Deutschland
Kai Havertz|MF|85|Deutschland|3
Julian Brandt|MF|84|Deutschland
Jadon Sancho|MF|83|England|4
Emre Can|MF|82|Deutschland
Christoph Kramer|MF|79|Deutschland
Lionel Messi|ST|98|Argentinien
Pelé|ST|98|Brasilien
Cristiano Ronaldo|ST|97|Portugal
Johan Cruyff|ST|97|Niederlande|7
Ronaldo Nazário|ST|96|Brasilien|6
Gerd Müller|ST|95|Deutschland|6
Marco van Basten|ST|95|Niederlande|5
Ferenc Puskás|ST|95|Ungarn|5
Thierry Henry|ST|93|Frankreich
Robert Lewandowski|ST|93|Polen
Kylian Mbappé|ST|93|Frankreich|8
Roberto Baggio|ST|93|Italien
Erling Haaland|ST|92|Norwegen|8
Neymar|ST|92|Brasilien|7
Luis Suárez|ST|92|Uruguay
Romário|ST|92|Brasilien|4
Karim Benzema|ST|91|Frankreich
Zlatan Ibrahimović|ST|91|Schweden
Rivaldo|ST|91|Brasilien|4
Arjen Robben|ST|91|Niederlande
Vinícius Júnior|ST|91|Brasilien|7
Mohamed Salah|ST|91|Ägypten
Harry Kane|ST|93|England
Andriy Shevchenko|ST|91|Ukraine
Dennis Bergkamp|ST|91|Niederlande
Raúl|ST|90|Spanien
Samuel Eto'o|ST|90|Kamerun
Gabriel Batistuta|ST|90|Argentinien
Jürgen Klinsmann|ST|89|Deutschland
Thomas Müller|ST|89|Deutschland
Franck Ribéry|ST|89|Frankreich
Antoine Griezmann|ST|89|Frankreich
Sergio Agüero|ST|89|Argentinien
Didier Drogba|ST|89|Elfenbeinküste
Wayne Rooney|ST|89|England
Michael Owen|ST|89|England
Ousmane Dembélé|ST|91|Frankreich|5
Lamine Yamal|ST|89|Spanien|7
Miroslav Klose|ST|88|Deutschland
Rudi Völler|ST|88|Deutschland
Raphinha|ST|87|Brasilien
Pierre-Emerick Aubameyang|ST|87|Gabun
Mario Gómez|ST|85|Deutschland
Lukas Podolski|ST|84|Deutschland|3
Claudio Pizarro|ST|84|Peru
Serhou Guirassy|ST|84|Guinea
Oliver Bierhoff|ST|83|Deutschland
Timo Werner|ST|82|Deutschland|3
Niclas Füllkrug|ST|81|Deutschland
Max Kruse|ST|81|Deutschland`;
const basePrice=s=>s>=96?8:s>=94?7:s>=92?6:s>=90?5:s>=88?4:s>=86?3:s>=83?2:1;
const POOL=RAW.trim().split('\n').map(l=>{const [n,p,s,c,pr]=l.split('|');return{n,p,s:+s,c,pr:pr?+pr:basePrice(+s)}});
const POS={TW:'Torwart',AB:'Abwehr',MF:'Mittelfeld',ST:'Sturm'};
const PCOL={TW:'#f4c400',AB:'#3d8bfd',MF:'#22b573',ST:'#ff5a5a'};
const BUDGET=20,SLOTS=5,ACC='#0f7a5a';
const fmt=x=>x.toFixed(1).replace('.',',');

/* ---------- Varianten: Rote Karten, Marktwert ----------
   Name|Position|Wert|Land|Ruf für den Computer (optional)
   Rote Karten = Platzverweise in der ganzen Profikarriere (Rot und Gelb-Rot, alle Pflichtspiele für Profi-Vereine und A-Nationalteam,
   ohne zweite Mannschaften und Jugendteams). Ausgezählt Spiel für Spiel nach Transfermarkt-Spieldaten, Stand 15.12.2026,
   gegengeprüft mit Presse-Listen. Details in der Prüfliste „Fanthron – Prüfliste neue Mannschafts-Modi“. */
const REDRAW=`
Sergio Ramos|AB|30|Spanien|8
Felipe Melo|MF|28|Brasilien|5
Edgar Davids|MF|25|Niederlande|5
Paolo Montero|AB|25|Uruguay|4
Gary Medel|MF|24|Chile|4
Rafael Márquez|AB|23|Mexiko|3
Pepe|AB|19|Portugal|7
Francesco Totti|ST|16|Italien|2
Philippe Mexès|AB|16|Frankreich|3
Thiago Motta|MF|16|Italien|3
Zlatan Ibrahimović|ST|16|Schweden|4
Arturo Vidal|MF|15|Chile|5
Dani Alves|AB|15|Brasilien|3
Zinédine Zidane|MF|14|Frankreich|2
Ricardo Quaresma|ST|14|Portugal|3
Sulley Muntari|MF|14|Ghana|3
Javier Mascherano|MF|14|Argentinien|4
Roy Keane|MF|12|Irland|5
Jermaine Jones|MF|12|USA|3
Jens Lehmann|TW|7|Deutschland|3
Lionel Messi|ST|3|Argentinien|2`;
/* Marktwert heute: eigene Fanthron-Einschätzung in Punkten (1 Punkt ≈ 1 Mio. €), auf 5 gerundet.
   Grob angelehnt an mehrere öffentliche Schätzungen (Stand Dezember 2026) – keine offiziellen Marktwerte. */
const MWRAW=`
Lamine Yamal|ST|285|Spanien
Erling Haaland|ST|240|Norwegen
Kylian Mbappé|ST|200|Frankreich
Michael Olise|ST|195|Frankreich
Jude Bellingham|MF|175|England
Pedri|MF|165|Spanien
Désiré Doué|ST|160|Frankreich
Vinícius Júnior|ST|155|Brasilien
João Neves|MF|150|Portugal
Khvicha Kvaratskhelia|ST|150|Georgien
Arda Güler|MF|145|Türkei
Vitinha|MF|140|Portugal
Bukayo Saka|ST|135|England
Julián Álvarez|ST|130|Argentinien
Enzo Fernández|MF|125|Argentinien
Declan Rice|MF|120|England
Cole Palmer|MF|120|England
Florian Wirtz|MF|115|Deutschland
Pau Cubarsí|AB|115|Spanien
Dominik Szoboszlai|MF|115|Ungarn
Moisés Caicedo|MF|110|Ecuador
Aleksandar Pavlović|MF|105|Deutschland
Jamal Musiala|MF|100|Deutschland
William Saliba|AB|100|Frankreich
Ousmane Dembélé|ST|95|Frankreich
Federico Valverde|MF|90|Uruguay
Alexander Isak|ST|90|Schweden
Achraf Hakimi|AB|80|Marokko
Lautaro Martínez|ST|80|Argentinien
Alexis Mac Allister|MF|75|Argentinien
Raphinha|ST|70|Brasilien
Rodri|MF|70|Spanien
Harry Kane|ST|60|England
Joshua Kimmich|MF|45|Deutschland
Mohamed Salah|ST|30|Ägypten
Virgil van Dijk|AB|25|Niederlande
Lionel Messi|ST|15|Argentinien
Kevin De Bruyne|MF|15|Belgien
Thibaut Courtois|TW|15|Belgien
Cristiano Ronaldo|ST|10|Portugal
Robert Lewandowski|ST|8|Polen
Manuel Neuer|TW|3|Deutschland
Luka Modrić|MF|3|Kroatien`;
/* Höchste Ablöse = höchste je für den Spieler gezahlte Ablöse in Mio. € (echte Summen, keine Punkte).
   Grundablöse ohne Bonuszahlungen: offizielle Vereinsangabe, sonst Wikipedia „List of most expensive association football transfers“; jede Zahl mit einer zweiten Quelle abgeglichen (Prüfliste, 15.12.2026). 0 = immer ablösefrei bzw. eigene Jugend. */
const FEERAW=`
Neymar|ST|222|Brasilien
Kylian Mbappé|ST|180|Frankreich
Enzo Fernández|MF|145.8|Argentinien
Alexander Isak|ST|144.5|Schweden
João Félix|ST|126|Portugal
Bradley Barcola|ST|125|Frankreich
Antoine Griezmann|ST|120|Frankreich
Philippe Coutinho|MF|120|Brasilien
Jack Grealish|ST|117.7|England
Florian Wirtz|MF|117.5|Deutschland
Declan Rice|MF|116.5|England
Moisés Caicedo|MF|116.3|Ecuador
Romelu Lukaku|ST|115|Belgien
Paul Pogba|MF|105|Frankreich
Ousmane Dembélé|ST|105|Frankreich
Jude Bellingham|MF|103|England
Cristiano Ronaldo|ST|100|Portugal
Eden Hazard|ST|100|Belgien
Gareth Bale|ST|100|Wales
Harry Kane|ST|100|England
Joško Gvardiol|AB|90|Kroatien
Gonzalo Higuaín|ST|90|Argentinien
Harry Maguire|AB|86.6|England
Jadon Sancho|MF|85|England
Virgil van Dijk|AB|84.4|Niederlande
Luis Suárez|ST|81|Uruguay
Kai Havertz|MF|80|Deutschland
Lucas Hernández|AB|80|Frankreich
Zinédine Zidane|MF|77.5|Frankreich
Frenkie de Jong|MF|75|Niederlande
Erling Haaland|ST|60|Norwegen
Luís Figo|MF|60|Portugal
Robert Lewandowski|ST|45|Polen
Lionel Messi|ST|0|Argentinien
Thomas Müller|ST|0|Deutschland
Lamine Yamal|ST|0|Spanien`;
const statPool=(raw,prf)=>raw.trim().split('\n').map(l=>{const [n,p,v,c,pr]=l.split('|');const q=POOL.find(x=>x.n===n);return{n,p,v:+v,c,s:q?q.s:0,pr:pr?+pr:prf(+v,q)}});
/* Gelbe Karten = ganze Profikarriere (alle Pflichtspiele für Profi-Vereine und A-Nationalteam, ohne zweite Mannschaften und Jugendteams).
   Ausgezählt Spiel für Spiel nach Transfermarkt-Spieldaten, Stand 15.12.2026; Presse-Listen (InsideSport 2024) liegen meist 1–7 daneben. */
const YELRAW=`
Sergio Ramos|AB|295|Spanien|8
Arturo Vidal|MF|282|Chile|5
Felipe Melo|MF|275|Brasilien|4
Gerardo Torrado|MF|265|Mexiko|2
Dani Alves|AB|238|Brasilien|4
Pepe|AB|219|Portugal|6
Gary Medel|MF|216|Chile|3
David Albelda|MF|214|Spanien|2
Raúl García|MF|210|Spanien|2
Javier Mascherano|MF|207|Argentinien|4
Xabi Alonso|MF|202|Spanien|3
Emre Belözoğlu|MF|200|Türkei|2
Rafael Márquez|AB|196|Mexiko|3
Daniele Conti|MF|194|Italien|1
Giampiero Pinzi|MF|186|Italien|1
Philippe Mexès|AB|156|Frankreich|3
Zlatan Ibrahimović|ST|154|Schweden|5
Francesco Totti|ST|143|Italien|3
Edgar Davids|MF|137|Niederlande|4
Lionel Messi|ST|107|Argentinien|5`;
const YELP=statPool(YELRAW,v=>Math.max(1,Math.min(8,Math.round(v/40))));
const REDP=statPool(REDRAW,v=>Math.max(1,Math.min(8,Math.round(v/4))));
/* Der Computer schätzt den Marktwert nach dem Ruf (Stärke): junge Stars unterschätzt er, alte Stars überschätzt er. */
const MWP=statPool(MWRAW,(v,q)=>q?q.pr:Math.max(1,Math.min(8,Math.round(v/30))));
/* Bei der Ablöse schätzt der Computer nach Ruf – dass Messi, Müller und Yamal nie Ablöse gekostet haben, weiß er nicht. */
const FEEP=statPool(FEERAW,(v,q)=>q?q.pr:Math.max(1,Math.min(8,Math.round(v/30))));
const KIND={
 team:{grp:'Stärke',name:'Beste Mannschaft',short:'Beste Mannschaft',ic:'⭐',sub:'Hol dir die besten Spieler – am Ende zählt die Stärke'},
 red:{grp:'Karten',name:'Meiste Rote Karten',short:'Rote Karten',ic:'🟥',unit:'Platzverweise',u1:'Platzverweis',sub:'Wer holt die Spieler mit den meisten Platzverweisen?',pool:REDP,
  src:'Platzverweise in der ganzen Profikarriere (Rot und Gelb-Rot, alle Pflichtspiele für Profi-Vereine und A-Nationalteam, ohne zweite Mannschaften und Jugendteams). Ausgezählt nach Transfermarkt-Spieldaten, Stand 15.12.2026, gegengeprüft mit Planet Football, Sports Mole und GiveMeSport. Andere Listen zählen teils nur Vereinsspiele und weichen dann um 1–2 ab.'},
 yel:{grp:'Karten',name:'Meiste Gelbe Karten',short:'Gelbe Karten',ic:'🟨',unit:'Gelbe Karten',u1:'Gelbe Karte',sub:'Wer holt die Spieler mit den meisten Gelben Karten der Karriere?',pool:YELP,
  src:'Gelbe Karten in der ganzen Profikarriere (alle Pflichtspiele für Profi-Vereine und A-Nationalteam, ohne zweite Mannschaften und Jugendteams). Ausgezählt nach Transfermarkt-Spieldaten, Stand 15.12.2026. Ältere Presse-Listen (z. B. InsideSport 2024) liegen meist wenige Karten daneben.'},
 mw:{grp:'Marktwert & Ablöse',name:'Marktwert heute',short:'Marktwert',ic:'📈',unit:'Punkte',u1:'Punkt',sub:'Wer holt die Spieler mit dem höchsten Marktwert von heute?',pool:MWP,
  src:'Marktwert heute in Fanthron-Punkten (1 Punkt entspricht etwa 1 Mio. €), meist auf 5 gerundet. Eigene Einschätzung, grob angelehnt an mehrere öffentliche Schätzungen (Stand Dezember 2026) – keine offiziellen Marktwerte.'},
 fee:{grp:'Marktwert & Ablöse',name:'Höchste Ablöse',short:'Ablöse',ic:'💸',unit:'Mio. €',u1:'Mio. €',sub:'Wer holt die Spieler, für die am meisten Ablöse gezahlt wurde?',pool:FEEP,
  src:'Höchste je für den Spieler gezahlte Ablöse in Mio. €. Grundablöse ohne Bonuszahlungen: offizielle Vereinsangabe, sonst Wikipedia-Transferliste, jeweils mit zweiter Quelle abgeglichen (Stand Dezember 2026). Mit Bonus wäre es teils mehr. 0 Mio. € = nie gegen Ablöse gewechselt.'}};
const pt=n=>`${n} ${n===1?'Punkt':'Punkte'}`; // Budget und Marktwert zählen in Punkten, nur die Ablöse in echten Mio. €
const numV=v=>String(Math.round(v*100)/100).replace('.',',');
const isCnt=k=>k==='red'||k==='yel';
const fmtV=(k,v)=>isCnt(k)?`${v} ${v===1?KIND[k].u1:KIND[k].unit}`:k==='mw'?pt(v):`${numV(v)} Mio. €`;

/* ---------- Schnell-Draft: Kader „im Allgemeinen“ (alle Jahre) ----------
   Weitere Spieler nur für den Draft: Name|Position|Stärke|Land|Spitznamen (Komma) */
const EXRAW=`
Sepp Maier|TW|90|Deutschland|katze,die katze
Karl-Heinz Rummenigge|ST|91|Deutschland|kalle
Paul Breitner|MF|90|Deutschland
Uli Hoeneß|ST|87|Deutschland
Mehmet Scholl|MF|86|Deutschland
Stefan Effenberg|MF|88|Deutschland|effe
Bixente Lizarazu|AB|87|Frankreich
Giovane Élber|ST|87|Brasilien
Arturo Vidal|MF|87|Chile
Leroy Sané|ST|87|Deutschland
Kingsley Coman|ST|85|Frankreich
Serge Gnabry|ST|85|Deutschland
Roy Makaay|ST|86|Niederlande
Luca Toni|ST|85|Italien
Javi Martínez|MF|85|Spanien
Michael Olise|ST|88|Frankreich
Matthias Sammer|AB|91|Deutschland
Andreas Möller|MF|87|Deutschland
Karl-Heinz Riedle|ST|85|Deutschland|air
Stéphane Chapuisat|ST|85|Schweiz|chappi
Lars Ricken|MF|80|Deutschland
Michael Zorc|MF|81|Deutschland|susi
Jürgen Kohler|AB|88|Deutschland|kokser
Tomáš Rosický|MF|85|Tschechien
Jan Koller|ST|83|Tschechien
Nuri Şahin|MF|84|Türkei
Shinji Kagawa|MF|85|Japan
Łukasz Piszczek|AB|85|Polen|piszczu
Neven Subotić|AB|84|Serbien
Sebastian Kehl|MF|82|Deutschland
Christian Pulisic|ST|84|USA
Henrikh Mkhitaryan|MF|86|Armenien|micki
Kevin Großkreutz|AB|79|Deutschland
Marcel Schmelzer|AB|81|Deutschland
Christian Wörns|AB|83|Deutschland
Alfredo Di Stéfano|ST|96|Argentinien
Gareth Bale|ST|90|Wales
Ruud van Nistelrooy|ST|89|Niederlande
Fernando Hierro|AB|88|Spanien
Guti|MF|85|Spanien
Emilio Butragueño|ST|87|Spanien|el buitre
Hugo Sánchez|ST|88|Mexiko
Clarence Seedorf|MF|89|Niederlande
Claude Makélélé|MF|87|Frankreich
Ángel Di María|ST|88|Argentinien|fideo
Günter Netzer|MF|89|Deutschland
Bodo Illgner|TW|84|Deutschland
Javier Mascherano|MF|86|Argentinien|jefecito
Hristo Stoichkov|ST|91|Bulgarien
Pep Guardiola|MF|86|Spanien|pep
Michael Laudrup|MF|90|Dänemark
Ronald Koeman|AB|88|Niederlande
Patrick Kluivert|ST|87|Niederlande
Cesc Fàbregas|MF|88|Spanien|cesc
David Villa|ST|89|Spanien|el guaje
Gavi|MF|84|Spanien
Dani Olmo|MF|85|Spanien
Bernd Schuster|MF|89|Deutschland|der blonde engel
Edgar Davids|MF|88|Niederlande|pitbull
Fernando Redondo|MF|89|Argentinien
Lilian Thuram|AB|90|Frankreich
Gianluca Zambrotta|AB|86|Italien
Juan Román Riquelme|MF|89|Argentinien|riquelme
Philippe Coutinho|MF|86|Brasilien|coutinho
Deco|MF|88|Portugal
Marc Overmars|ST|86|Niederlande
Frank de Boer|AB|85|Niederlande
Johan Neeskens|MF|89|Niederlande
Gary Lineker|ST|89|England
Francesco Totti|ST|91|Italien|er pupone
Alessandro Del Piero|ST|91|Italien|alex
Alessandro Nesta|AB|91|Italien
Franco Baresi|AB|93|Italien
Dino Zoff|TW|91|Italien
Paolo Rossi|ST|89|Italien|pablito
Gennaro Gattuso|MF|86|Italien|ringhio
Daniele De Rossi|MF|86|Italien
Filippo Inzaghi|ST|87|Italien|pippo
Christian Vieri|ST|88|Italien|bobo
Marco Materazzi|AB|84|Italien
Nicolò Barella|MF|87|Italien
Marco Verratti|MF|86|Italien
Leonardo Bonucci|AB|87|Italien
Giacinto Facchetti|AB|89|Italien
Gianni Rivera|MF|90|Italien
Gianfranco Zola|ST|87|Italien
Mario Kempes|ST|89|Argentinien
Carlos Tevez|ST|87|Argentinien|carlitos
Hernán Crespo|ST|88|Argentinien
Javier Zanetti|AB|89|Argentinien|pupi
Gonzalo Higuaín|ST|87|Argentinien|pipita
Diego Simeone|MF|86|Argentinien|cholo
Daniel Passarella|AB|89|Argentinien
Julián Álvarez|ST|87|Argentinien|la arana
Lautaro Martínez|ST|88|Argentinien|lautaro
Enzo Fernández|MF|85|Argentinien
Alexis Mac Allister|MF|86|Argentinien
Paulo Dybala|ST|87|Argentinien|la joya
Claudio Caniggia|ST|85|Argentinien
Nicolás Otamendi|AB|84|Argentinien
Ruud Gullit|MF|93|Niederlande
Frank Rijkaard|MF|91|Niederlande
Robin van Persie|ST|89|Niederlande|rvp
Wesley Sneijder|MF|89|Niederlande
Jaap Stam|AB|88|Niederlande
Memphis Depay|ST|85|Niederlande|memphis
Cody Gakpo|ST|85|Niederlande
Georginio Wijnaldum|MF|84|Niederlande|gini
Rob Rensenbrink|ST|88|Niederlande
Eusébio|ST|94|Portugal
Rui Costa|MF|89|Portugal
Bernardo Silva|MF|88|Portugal
Ricardo Quaresma|ST|83|Portugal
João Félix|ST|84|Portugal
Rafael Leão|ST|86|Portugal
Nani|ST|84|Portugal
Ricardo Carvalho|AB|88|Portugal
Vitinha|MF|88|Portugal
Nuno Mendes|AB|87|Portugal
João Cancelo|AB|86|Portugal
Rui Patrício|TW|84|Portugal
Pauleta|ST|84|Portugal
Bobby Charlton|MF|93|England
Bobby Moore|AB|92|England
Alan Shearer|ST|90|England
Paul Gascoigne|MF|88|England|gazza
Peter Shilton|TW|89|England
Ashley Cole|AB|87|England
Bukayo Saka|ST|88|England
Phil Foden|MF|88|England
Raheem Sterling|ST|87|England
Declan Rice|MF|88|England
Cole Palmer|MF|88|England
Geoff Hurst|ST|86|England
Kevin Keegan|ST|89|England
Stanley Matthews|ST|91|England
Michel Platini|MF|95|Frankreich
Marcel Desailly|AB|89|Frankreich
Didier Deschamps|MF|87|Frankreich
Paul Pogba|MF|88|Frankreich
David Trezeguet|ST|88|Frankreich|trezegol
Jean-Pierre Papin|ST|89|Frankreich|jpp
Raymond Kopa|MF|90|Frankreich
Laurent Blanc|AB|87|Frankreich
Fabien Barthez|TW|86|Frankreich
Olivier Giroud|ST|85|Frankreich
Aurélien Tchouaméni|MF|86|Frankreich
Zico|MF|93|Brasilien
Garrincha|ST|94|Brasilien
Sócrates|MF|90|Brasilien
Bebeto|ST|87|Brasilien
Cláudio Taffarel|TW|85|Brasilien|taffarel
Lúcio|AB|88|Brasilien
Adriano|ST|87|Brasilien|imperator
Júlio César|TW|86|Brasilien
Marquinhos|AB|87|Brasilien
Roberto Firmino|ST|86|Brasilien|bobby
Fernando Torres|ST|89|Spanien|el nino
David Silva|MF|89|Spanien
Nico Williams|ST|86|Spanien
Álvaro Morata|ST|83|Spanien
Fritz Walter|MF|90|Deutschland
Uwe Seeler|ST|90|Deutschland|uns uwe
Helmut Rahn|ST|86|Deutschland|der boss
Andreas Brehme|AB|87|Deutschland
Thomas Häßler|MF|86|Deutschland|icke
Berti Vogts|AB|86|Deutschland|terrier
Toni Schumacher|TW|87|Deutschland|harald schumacher
Luis Suárez Miramontes|MF|89|Spanien|luis suarez,luisito
Omar Sívori|ST|91|Argentinien
Josef Masopust|MF|89|Tschechien
Lew Jaschin|TW|93|Sowjetunion|yashin,lev yashin,schwarze spinne
Denis Law|ST|89|Schottland
Flórián Albert|ST|88|Ungarn
George Best|ST|92|Nordirland
Oleg Blochin|ST|88|Sowjetunion|blokhin
Allan Simonsen|ST|86|Dänemark
Igor Belanow|ST|85|Sowjetunion|belanov
George Weah|ST|90|Liberia
Pavel Nedvěd|MF|90|Tschechien`;
/* Spitznamen für Spieler aus dem Hauptpool (Nachname und voller Name zählen immer) */
const NICK={'Cristiano Ronaldo':'cr7,cristiano','Ronaldo Nazário':'ronaldo,r9,il fenomeno','Lionel Messi':'leo messi,leo','Gerd Müller':'bomber,der bomber','Thomas Müller':'raumdeuter','Franz Beckenbauer':'kaiser,der kaiser','Oliver Kahn':'titan,der titan','Bastian Schweinsteiger':'schweini','Lukas Podolski':'poldi','Zlatan Ibrahimović':'zlatan,ibra','Vinícius Júnior':'vini,vinicius,vini jr','Neymar':'neymar jr','Kevin De Bruyne':'de bruyne,kdb','Virgil van Dijk':'van dijk,vvd','Edwin van der Sar':'van der sar','Marco van Basten':'van basten','Marc-André ter Stegen':'ter stegen','Trent Alexander-Arnold':'alexander arnold,trent','Lamine Yamal':'yamal','Jude Bellingham':'bellingham','Kylian Mbappé':'mbappe','Ronaldinho':'dinho','Diego Maradona':'el pibe de oro','Pelé':'pele','Johan Cruyff':'cruijff','Lothar Matthäus':'loddar','Miroslav Klose':'miro','Robert Lewandowski':'lewa,lewy','Philipp Lahm':'fips','Roberto Carlos':'roberto carlos','Ferenc Puskás':'puskas','Luís Figo':'figo','Erling Haaland':'haaland','Ousmane Dembélé':'dembele','Andrés Iniesta':'don andres','Sergio Ramos':'ramos','Gianluigi Buffon':'gigi','Iker Casillas':'san iker','Michael Ballack':'capitano','Jürgen Klinsmann':'klinsi','Rudi Völler':'tante kaethe'};
const EXP=EXRAW.trim().split('\n').map(l=>{const [n,p,s,c,al]=l.split('|');return{n,p,s:+s,c,al:al||''}});
const ALL=new Map();POOL.forEach(p=>ALL.set(p.n,{n:p.n,p:p.p,s:p.s,c:p.c,al:NICK[p.n]||''}));EXP.forEach(p=>{if(!ALL.has(p.n))ALL.set(p.n,p)});
/* Vereine: alle Spieler, die für den Verein in Pflichtspielen der ersten Mannschaft gespielt haben (Auswahl bekannter Namen) */
const CLUBS={
 bay:['FC Bayern','Manuel Neuer,Oliver Kahn,Sepp Maier,Yann Sommer,Franz Beckenbauer,Philipp Lahm,Paul Breitner,Bixente Lizarazu,Mats Hummels,Jérôme Boateng,David Alaba,Alphonso Davies,Dayot Upamecano,Benjamin Pavard,Jonathan Tah,Lothar Matthäus,Stefan Effenberg,Mehmet Scholl,Michael Ballack,Bastian Schweinsteiger,Toni Kroos,Xabi Alonso,Thiago Alcântara,Javi Martínez,Arturo Vidal,Joshua Kimmich,Leon Goretzka,Jamal Musiala,Mario Götze,Gerd Müller,Uli Hoeneß,Karl-Heinz Rummenigge,Jürgen Klinsmann,Giovane Élber,Claudio Pizarro,Roy Makaay,Luca Toni,Miroslav Klose,Lukas Podolski,Mario Gómez,Franck Ribéry,Arjen Robben,Thomas Müller,Robert Lewandowski,Kingsley Coman,Serge Gnabry,Leroy Sané,Harry Kane,Michael Olise'],
 bvb:['Borussia Dortmund','Roman Weidenfeller,Gregor Kobel,Jens Lehmann,Jürgen Kohler,Matthias Sammer,Christian Wörns,Mats Hummels,Neven Subotić,Łukasz Piszczek,Marcel Schmelzer,Kevin Großkreutz,Achraf Hakimi,Nico Schlotterbeck,Michael Zorc,Andreas Möller,Lars Ricken,Tomáš Rosický,Sebastian Kehl,Nuri Şahin,Shinji Kagawa,İlkay Gündoğan,Mario Götze,Marco Reus,Henrikh Mkhitaryan,Julian Brandt,Emre Can,Jude Bellingham,Karl-Heinz Riedle,Stéphane Chapuisat,Jan Koller,Robert Lewandowski,Pierre-Emerick Aubameyang,Ousmane Dembélé,Christian Pulisic,Jadon Sancho,Erling Haaland,Niclas Füllkrug,Serhou Guirassy'],
 rma:['Real Madrid','Iker Casillas,Bodo Illgner,Keylor Navas,Thibaut Courtois,Fernando Hierro,Roberto Carlos,Fabio Cannavaro,Pepe,Sergio Ramos,Marcelo,Raphaël Varane,Dani Carvajal,Achraf Hakimi,David Alaba,Antonio Rüdiger,Trent Alexander-Arnold,Alfredo Di Stéfano,Ferenc Puskás,Paul Breitner,Günter Netzer,Bernd Schuster,Michael Laudrup,Fernando Redondo,Clarence Seedorf,Guti,Claude Makélélé,Zinédine Zidane,Luís Figo,David Beckham,Xabi Alonso,Kaká,Mesut Özil,Sami Khedira,Ángel Di María,Luka Modrić,Toni Kroos,Casemiro,Federico Valverde,Jude Bellingham,Emilio Butragueño,Hugo Sánchez,Raúl,Ronaldo Nazário,Michael Owen,Ruud van Nistelrooy,Arjen Robben,Cristiano Ronaldo,Karim Benzema,Gareth Bale,Vinícius Júnior,Kylian Mbappé'],
 fcb:['FC Barcelona','Víctor Valdés,Marc-André ter Stegen,Ronald Koeman,Frank de Boer,Carles Puyol,Lilian Thuram,Gianluca Zambrotta,Gerard Piqué,Dani Alves,Jordi Alba,Javier Mascherano,Ronald Araújo,Johan Neeskens,Bernd Schuster,Diego Maradona,Michael Laudrup,Pep Guardiola,Luís Figo,Juan Román Riquelme,Deco,Edgar Davids,Xavi,Andrés Iniesta,Sergio Busquets,Cesc Fàbregas,Thiago Alcântara,Philippe Coutinho,Arturo Vidal,Frenkie de Jong,Pedri,Gavi,İlkay Gündoğan,Dani Olmo,Johan Cruyff,Gary Lineker,Hristo Stoichkov,Romário,Ronaldo Nazário,Rivaldo,Patrick Kluivert,Marc Overmars,Ronaldinho,Samuel Eto\'o,Thierry Henry,Lionel Messi,Zlatan Ibrahimović,David Villa,Neymar,Luis Suárez,Ousmane Dembélé,Antoine Griezmann,Robert Lewandowski,Raphinha,Lamine Yamal']};
/* Länder: alle Spieler mit diesem Land (Hauptland) – einige spielten für zwei Länder */
const NATS=['Deutschland','Brasilien','Argentinien','Spanien','Frankreich','Italien','England','Niederlande','Portugal'];
const ALSO={'Alfredo Di Stéfano':['Spanien'],'Ferenc Puskás':['Spanien'],'Omar Sívori':['Italien']};
const NOCAP=['Michael Zorc']; /* nie im A-Nationalteam */
const BDOR="Stanley Matthews,Alfredo Di Stéfano,Raymond Kopa,Luis Suárez Miramontes,Omar Sívori,Josef Masopust,Lew Jaschin,Denis Law,Eusébio,Bobby Charlton,Flórián Albert,George Best,Gianni Rivera,Gerd Müller,Johan Cruyff,Franz Beckenbauer,Oleg Blochin,Allan Simonsen,Kevin Keegan,Karl-Heinz Rummenigge,Paolo Rossi,Michel Platini,Igor Belanow,Ruud Gullit,Marco van Basten,Lothar Matthäus,Jean-Pierre Papin,Roberto Baggio,Hristo Stoichkov,George Weah,Matthias Sammer,Ronaldo Nazário,Zinédine Zidane,Rivaldo,Luís Figo,Michael Owen,Pavel Nedvěd,Andriy Shevchenko,Ronaldinho,Fabio Cannavaro,Kaká,Cristiano Ronaldo,Lionel Messi,Luka Modrić,Karim Benzema,Rodri,Ousmane Dembélé,Harry Kane";
const SQ=[...Object.entries(CLUBS).map(([id,[name,l]])=>({id,name,kind:'Verein',m:l.split(',')})),
 ...NATS.map(c=>({id:'n'+c,name:c,kind:'Nationalteam',m:[...ALL.values()].filter(p=>(p.c===c&&!NOCAP.includes(p.n))||(ALSO[p.n]||[]).includes(c)).map(p=>p.n)})),
 {id:'bdo',name:"Ballon-d'Or-Sieger",kind:'Legenden',m:BDOR.split(',')}];

/* ---------- Bewertung ----------
   Note = (Ø Stärke − Abzüge − 75) ÷ 2, zwischen 1 und 10.
   Abzüge: kein Torwart −8, jeder weitere Torwart −3, keine Abwehr / kein Mittelfeld / kein Sturm je −3. */
function rate(t){const c={TW:0,AB:0,MF:0,ST:0};t.forEach(p=>c[p.p]++);
 const avg=t.reduce((a,p)=>a+p.s,0)/t.length,pen=[];
 if(!c.TW)pen.push(['Kein Torwart – ein Feldspieler muss ins Tor',8]);
 if(c.TW>1)pen.push([(c.TW-1)+'× Torwart als Feldspieler',3*(c.TW-1)]);
 ['AB','MF','ST'].forEach(k=>{if(!c[k])pen.push(['Niemand für '+POS[k],3])});
 const minus=pen.reduce((a,x)=>a+x[1],0);
 return{avg,pen,minus,note:Math.round(Math.max(1,Math.min(10,(avg-minus-75)/2))*10)/10}}
/* Restbudget: +0,1 pro übrigem Punkt (höchstens +1). Ein Punkt gut investiert bringt mehr – Horten lohnt sich nicht. */
const BON=r=>Math.min(1,r*.1);
function rateT(t){const r=rate(G.teams[t]),b=BON(G.budget[t]);r.base=r.note;r.bonus=b;r.note=Math.round(Math.min(10,r.note+b)*10)/10;return r}
const label=n=>n>=9.5?'Weltauswahl':n>=9?'Champions-League-Sieger':n>=8?'Meisterkandidat':n>=7?'Europapokal-Team':n>=6?'Solides Mittelfeld':n>=5?'Abstiegskampf':'Kreisliga';

/* ---------- Stil ---------- */
if(!document.getElementById('xstyle')){const st=document.createElement('style');st.id='xstyle';st.textContent=`
.xinfo{display:grid;gap:6px;margin:10px 0 4px;padding:14px 16px;border-radius:14px;background:var(--panel);color:#e9f2ea;font-size:15px}
.xinfo b{color:var(--lite)}
.xnames{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 0}
.xnames input{min-height:48px;padding:10px 12px;border-radius:12px;border:2px solid var(--line);background:light-dark(#fff,#0f2a1b);color:var(--ink);font-size:16px}
.xnames input:focus-visible{outline:3px solid #f4c400;outline-offset:2px}
.xbar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:14px 0 8px}
.xturn{font-size:17px;margin:0 0 10px}.xturn b{font-family:Archivo,sans-serif;font-stretch:112%;font-weight:900;font-size:21px}
.xoff{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:10px}
.xc{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;min-height:132px;padding:12px;border-radius:16px;border:2px solid var(--line);background:var(--panel);color:#e9f2ea;cursor:pointer;font:inherit;background-image:radial-gradient(120% 60% at 50% -10%,#ffffff14,transparent 60%)}
.xc:hover:not(:disabled){border-color:#f4c400}
.xc:focus-visible{outline:3px solid #f4c400;outline-offset:2px}
.xc b{font-family:Archivo,sans-serif;font-stretch:108%;font-weight:900;font-size:18px;line-height:1.15}
.xc small{font-size:13px;color:#ffffffa0}
.xc .xpr{margin-top:auto;font-family:Archivo,sans-serif;font-stretch:125%;font-weight:900;font-size:26px;color:var(--lite);line-height:1}
.xc:disabled{cursor:default;opacity:.45}
.xc em{font-style:normal;font-size:12px;font-weight:700;color:#ffb3b3}
.xpos{display:inline-block;font-size:12px;font-weight:800;padding:2px 8px;border-radius:999px;background:var(--pc);color:#111}
.xteams{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px;margin-top:16px}
.xt{padding:12px 14px;border-radius:14px;border:2px solid var(--line)}
.xt.on{border-color:#f4c400;background:light-dark(#fffbe0,#f4ff5f0d)}
.xt h3{display:flex;justify-content:space-between;gap:8px;margin:0 0 8px;font-family:Archivo,sans-serif;font-stretch:112%;font-size:19px}
.xt h3 span{font-size:15px;color:var(--soft);font-family:Inter,sans-serif;font-weight:600}
.xt ol{list-style:none;margin:0;padding:0;display:grid;gap:5px}
.xt li{display:grid;grid-template-columns:36px minmax(0,1fr) auto auto;align-items:center;gap:8px;font-size:15px;min-height:28px}
.xt li.e{color:var(--soft)}
.xt li .xpos{font-size:11px;padding:1px 0;text-align:center}
.xt li .xs{font-family:Archivo,sans-serif;font-weight:900;font-size:17px;min-width:26px;text-align:right}
.xt li .xd{font-size:11px;font-weight:700;padding:1px 6px;border-radius:999px;background:#1f9a4f33;color:light-dark(#146b36,#8ff0b4)}
.xt li .xd.o{background:#ff4d4d26;color:light-dark(#b81d1d,#ffb3b3)}
.xnote{display:flex;align-items:baseline;gap:10px;margin:10px 0 2px}
.xnote .num{font-family:Archivo,sans-serif;font-stretch:125%;font-weight:900;font-size:46px;line-height:1;color:light-dark(#1f7a3f,var(--lite))}
.xnote small{font-weight:700;font-size:15px}
.xt .xcalc{font-size:13px;color:var(--soft);margin:6px 0 0}
.xt.win{border-color:#f4c400;box-shadow:0 0 0 2px #f4c40055}
.xend h2{font-size:clamp(28px,6vw,38px);line-height:1.05;margin:16px 0 6px;font-weight:900}
.xend .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
`;document.head.appendChild(st)}

if(!document.getElementById('xstyle2')){const st=document.createElement('style');st.id='xstyle2';st.textContent=`
.xlot{display:grid;gap:6px;justify-items:center;text-align:center;padding:22px 16px;border-radius:18px;border-top:5px solid var(--pc);background:var(--panel);color:#e9f2ea;background-image:radial-gradient(120% 60% at 50% -10%,#ffffff1c,transparent 60%);box-shadow:0 18px 40px -20px #000a}
.xlot b{font-family:Archivo,sans-serif;font-stretch:112%;font-weight:900;font-size:clamp(28px,7vw,40px);line-height:1.05}
.xlot small{color:#ffffffa0;font-size:15px}
.xlot .xbid{margin-top:8px;font-size:15px;color:#ffffffc0}
.xlot .xbid strong{display:block;font-family:Archivo,sans-serif;font-stretch:125%;font-weight:900;font-size:46px;line-height:1;color:var(--lite)}
.xlog{min-height:24px;font-size:15px;margin:10px 0 0;text-align:center}
.xbtns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
.xbtns .btn{min-height:56px;font-size:17px;padding-inline:8px;white-space:nowrap}
.xbtns .xpass{grid-column:1/-1;white-space:normal;line-height:1.25;background:transparent;border:2px solid var(--line);color:var(--ink)}
.xbtns .btn:disabled{opacity:.4;cursor:default}
.xsb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 12px}
.xsc{position:relative;padding:12px 14px;border-radius:16px;background:var(--panel);color:#e9f2ea;border:3px solid transparent;border-top:6px solid var(--tc);transition:border-color .3s,transform .3s}
.xsc.on{border-color:var(--tc);transform:translateY(-2px);box-shadow:0 10px 24px -12px var(--tc)}
.xsc.low{background:light-dark(#4a1414,#3a0f0f)}
.xsc.full{opacity:.8}
.xsc .xn{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 6px;font-family:Archivo,sans-serif;font-stretch:112%;font-weight:900;font-size:18px;color:var(--tc)}
.xsc .xn em{font-style:normal;font-family:Inter,sans-serif;font-size:12px;font-weight:700;color:#111;background:var(--tc);border-radius:999px;padding:2px 8px;align-self:center}
.xsc .xn span{min-width:0;overflow-wrap:anywhere}.xsc .xn em{white-space:nowrap}
.xsc .xpt{font-size:16px;font-stretch:100%}
.xsc .xb{font-family:Archivo,sans-serif;font-stretch:125%;font-weight:900;font-size:38px;line-height:1;margin-top:6px}
.xsc small{display:block;font-size:13px;color:#ffffffa8}
.xsc .xtags{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;font-size:12px;font-weight:700}
.xsc .xtags span{padding:2px 7px;border-radius:999px;background:#ffffff1a}
.xegg{margin:10px 0 0;padding:8px 12px;border-radius:12px;background:light-dark(#fffbe0,#f4ff5f1a);border:2px solid #f4c400;font-weight:700;text-align:center;animation:pop .5s ease}
.xt h3{border-left:6px solid var(--tc,transparent);padding-left:8px}
.xpitch{position:relative;aspect-ratio:5/4;border-radius:12px;overflow:hidden;border:2px solid #ffffff59;background:repeating-linear-gradient(180deg,#1f7a3f 0 12.5%,#1b6d38 12.5% 25%)}
.xpitch::before{content:"";position:absolute;left:24%;right:24%;bottom:-2px;height:20%;border:2px solid #ffffff73}
.xpitch::after{content:"";position:absolute;left:50%;top:0;width:30%;aspect-ratio:1;border:2px solid #ffffff73;border-radius:50%;transform:translate(-50%,-50%)}
.xpitch i{position:absolute;left:0;right:0;top:0;border-top:2px solid #ffffff73}
@media(max-width:560px){.xpitch{aspect-ratio:3/4}.xend .xpitch{aspect-ratio:2/3}}
.xpl{position:absolute;z-index:1;transform:translate(-50%,-50%);width:34%;display:grid;justify-items:center;gap:2px;text-align:center;color:#fff}
.xpl .xdot{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--pc);color:#111;font-size:11px;font-weight:800;box-shadow:0 2px 6px #0008}
.xpl b{font-size:13px;line-height:1.15;font-weight:700;background:#000000a6;padding:2px 6px;border-radius:6px;overflow-wrap:anywhere}
.xpl small{font-size:12px;color:#ffffffd0;text-shadow:0 1px 2px #000}
.xpl .xs{font-family:Archivo,sans-serif;font-weight:900;font-size:13px;color:#111;background:var(--lite);border-radius:999px;padding:0 7px}
.xpl.e .xdot{background:transparent;border:2px dashed #ffffffa0;color:#ffffffc0;box-shadow:none}
.xpl.e small{color:#ffffffb0}
.xpl .xd{font-size:10px;font-weight:700;padding:1px 5px;border-radius:999px;background:#0b2216d0;color:#8ff0b4}
.xpl .xd.o{color:#ffb3b3}
`;document.head.appendChild(st)}

if(!document.getElementById('xstyle3')){const st=document.createElement('style');st.id='xstyle3';st.textContent=`
.xdq{border-top-color:#f4c400}.xdq b{font-size:clamp(30px,8vw,46px)}
.xdbuzz{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}
.xdb{min-height:150px;border-radius:20px;border:0;border-bottom:8px solid #0006;background:var(--tc);color:#111;font:900 24px/1.1 Archivo,sans-serif;font-stretch:112%;cursor:pointer;display:grid;place-content:center;gap:6px;padding:10px;overflow-wrap:anywhere;touch-action:manipulation}
.xdb small{font:700 14px Inter,sans-serif}.xdb:active{transform:translateY(4px);border-bottom-width:4px}
.xdb:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.xdtime{height:12px;border-radius:999px;background:var(--line);overflow:hidden;margin-top:4px}
.xdtime i{display:block;height:100%;width:100%;background:#1f9a4f;transition:width .1s linear}.xdtime i.low{background:#e03131}
.xdsecw{margin:4px 0 8px;font-weight:700;font-size:14px;text-align:right;color:var(--soft)}
.xdform{display:grid;grid-template-columns:1fr auto;gap:8px}
.xdform input{min-height:56px;padding:10px 14px;border-radius:14px;border:2px solid var(--line);background:light-dark(#fff,#0f2a1b);color:var(--ink);font-size:18px}
.xdform input:focus-visible{outline:3px solid #f4c400;outline-offset:2px}.xdform .btn{min-height:56px;font-size:17px}
.xdfb{min-height:22px;margin:8px 0 0;font-weight:700;color:light-dark(#b81d1d,#ffb3b3)}
.xdfb.shake{animation:xsh .3s}@keyframes xsh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.xdai{display:grid;grid-template-columns:auto 1fr;gap:8px;align-items:center;margin-top:10px;font-size:13px;font-weight:700;color:var(--soft)}
.xdai div{height:8px;border-radius:999px;background:var(--line);overflow:hidden}.xdai i{display:block;height:100%;width:0;background:#3dd6f5}
.xdgot{margin:6px 0 0;padding:8px 12px;border-radius:12px;border-left:6px solid var(--tc);background:light-dark(#fff,#ffffff0d);font-size:16px}
.xt li .xv{min-width:44px}
.prow .xem{font-size:26px;background:transparent}.xsty .prow{position:relative}.xsty .prow[aria-pressed=true]{border-color:#f4c400;box-shadow:0 0 0 2px #f4c40066}.xok{position:absolute;top:10px;right:12px;font-weight:900;color:#1f9a4f;font-size:20px}
.xoff .xc{min-height:110px}.xoff .xc.tk{opacity:1;border-width:3px}.xoff .xc em{color:inherit}
`;document.head.appendChild(st)}

/* ---------- Ablauf: Punkte-Duell ----------
   Pro Runde kommt ein Spieler. Abwechselnd wird erhöht (+1, +2, +5 Punkte) oder gepasst.
   Wer passt, überlässt den Spieler dem anderen.
   Wer eröffnet, muss mind. 1 Punkt geben (kein Passen vorher). Ist ein Team voll, bekommt das andere
   die nächsten Spieler der Reihe nach zum festen Preis – kein Weiterblättern, kein Aussuchen.
   Allein spielt man gegen den Computer. Er geht nach dem Ruf (Preis-Spalte im Pool):
   Hype-Spieler überschätzt er, alte Legenden unterschätzt er – wer mehr weiß, schlägt ihn. */
S.tm=S.tm||{};const T=S.tm;T.games=T.games||0;T.names=T.names||['',''];T.wins=T.wins||0;
let G=null,aiT=null;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickR=a=>a[Math.random()*a.length|0];
const full=t=>G.teams[t].length>=SLOTS;
const cap=t=>G.budget[t]-(SLOTS-G.teams[t].length-1); // mind. 1 Punkt pro noch freiem Platz bleibt übrig
const isAI=t=>G.mode==='solo'&&t===1;
const TCOL=['#f4c400','#3dd6f5'];
const GOAT=['Lionel Messi','Cristiano Ronaldo','Pelé','Diego Maradona'];
const NEGG={'Christoph Kramer':'😵 „Schiri, ist das hier das Finale?“','Per Mertesacker':'🧊 Ab in die Eistonne!','Lukas Podolski':'🎉 Kölsche Jung an Bord!','Thomas Müller':'🧭 Der Raumdeuter ist da!','Oliver Kahn':'🦍 Weiter, immer weiter!','Mario Götze':'🏆 Zeig der Welt, dass du besser bist als Messi!','Zlatan Ibrahimović':'🦁 Zlatan kommt nicht zu dir – du kommst zu Zlatan.','Lamine Yamal':'🧒 Hat er schon Hausaufgaben gemacht?'};
const spent=t=>BUDGET-G.budget[t];
/* Aufstellung: 1 Torwart, 1 Abwehr, 1 Mittelfeld, 1 Sturm + 1 Joker (beliebiger Feldspieler) */
const NEED={TW:1,AB:1,MF:1,ST:1,J:1},SLN={TW:'Torwart',AB:'Abwehr',MF:'Mittelfeld',ST:'Sturm',J:'Joker (Feldspieler)'};
const isStat=()=>G&&G.kind!=='team';
const curPool=()=>isStat()?KIND[G.kind].pool:POOL;
const openS=t=>{const o=isStat()?{J:SLOTS}:{...NEED};G.teams[t].forEach(x=>o[x.slot]--);return o};
const canTake=(t,k)=>{if(full(t))return false;const o=openS(t);return o[k]>0||((k!=='TW'||isStat())&&o.J>0)};
const slotFor=(t,k)=>openS(t)[k]>0?k:'J';
const SPOS={ST:[50,13],MF:[24,38],J:[76,38],AB:[50,63],TW:[50,87]};
const you=t=>G.mode==='solo'&&t===0;
function newGame(mode,names,kind){clearTimeout(aiT);kind=kind||'team';
 G={mode,names,kind,teams:[[],[]],budget:[BUDGET,BUDGET],lot:0,used:new Set(),egg:'',first:G&&G.mode===mode&&G.first!=null?1-G.first:0,done:false,log:''};
 nextLot()}
function nextLot(){
 if(full(0)&&full(1)){G.done=true;return}
  const PL=curPool(),has=k=>PL.some(p=>p.p===k&&!G.used.has(p.n));
  const K=Object.keys(POS).filter(has),both=K.filter(k=>canTake(0,k)&&canTake(1,k));let k;
 if(both.length){k=pickR(both);G.solo=-1}else{G.solo=full(0)||!K.some(k=>canTake(0,k))?1:0;k=pickR(K.filter(x=>canTake(G.solo,x)))}
 const c=PL.filter(p=>p.p===k&&!G.used.has(p.n));const p=pickR(c.length?c:PL.filter(p=>!G.used.has(p.n)));
 G.used.add(p.n);G.lot++;G.cur=p;G.high=0;G.lead=-1;G.passes=0;G.raises=0;
 G.turn=G.solo>=0?G.solo:(G.lot+G.first)%2}
function award(t,price){const p={...G.cur,paid:price,slot:slotFor(t,G.cur.p)};G.teams[t].push(p);G.budget[t]-=price;
 G.log=`${you(t)?'Du holst':G.names[t]+' holt'} ${p.n} für ${pt(price)}.`;
 const g=G.teams[t].filter(x=>GOAT.includes(x.n)).length;
 let e=GOAT.includes(p.n)?(g>=2?'🐐🐐 Zwei GOATs in einem Team – das ist unfair!':'🐐 Ein GOAT im Kader!'):NEGG[p.n]||(G.raises>=5?'🔥 Heißes Duell gewonnen!':price>=8?'🚀 Rekordtransfer!':price===1&&G.solo<0?'🎁 Für nur 1 Punkt – Schnäppchen!':'');
 if(full(t))e=(e?e+' ':'')+'✅ Kader komplett!';
 G.egg=e;after()}
function after(){nextLot();if(G.done)finishGame();else{drawPlay();aiMove()}}
function bid(t,amt){if(t!==G.turn||G.solo>=0)return;const v=G.high+amt;if(v>cap(t))return;
 G.high=v;G.lead=t;G.passes=0;G.raises++;G.egg=G.raises===4?'🔥 Heißes Duell!':G.raises===1?'':G.egg;G.log=`${you(t)?'Du gibst':G.names[t]+' gibt'} ${pt(v)}.`;G.turn=1-t;
 if(cap(G.turn)<=G.high){award(t,v);return} // der andere kann nicht mehr mitgehen
 drawPlay();aiMove()}
function pass(t){if(t!==G.turn||G.solo>=0||G.lead<0)return; // ohne Gebot oder als letztes Team: kein Passen
 if(G.solo>=0){G.log=`${G.cur.n} bleibt übrig.`;after();return}
 if(G.lead>=0){award(G.lead,G.high);return}
 G.passes++;if(G.passes>=2){G.log=`Keiner wollte ${G.cur.n}.`;after();return}
 G.log=you(t)?'Du passt.':`${G.names[t]} passt.`;G.turn=1-t;drawPlay();aiMove()}
/* Ohne Gegenbieter zahlt man den Ruf-Preis (höchstens, was das Budget erlaubt) – Passen und Horten lohnt sich so nicht */
const takeP=t=>Math.max(1,Math.min(G.cur.pr,cap(t)));
function take(t){if(G.solo!==t)return;award(t,takeP(t))}
/* Computer: Wert = Ruf ± Zufall, angepasst an das, was ihm noch fehlt */
function aiValue(){const p=G.cur,tm=G.teams[1],c={TW:0,AB:0,MF:0,ST:0};tm.forEach(x=>c[x.p]++);
 const freeS=SLOTS-tm.length,miss=Object.keys(c).filter(k=>!c[k]).length;
 let v=p.pr+(Math.random()<.5?0:Math.random()<.5?1:-1);
 if(isStat()){const left=SLOTS-tm.length;if(left<=1)v+=1}else if(p.p==='TW'&&c.TW)v=0;else if(!c[p.p]&&freeS<=miss)v+=3;else if(!c[p.p])v+=1;else if(c[p.p]>=2)v-=2;
 const avg=Math.floor(G.budget[1]/freeS);v=Math.min(v,cap(1),avg+3);return v}
function aiMove(){if(G.mode!=='solo'||G.done||G.turn!==1)return;clearTimeout(aiT);
 aiT=setTimeout(()=>{if(!G||G.done||G.turn!==1)return;
  if(G.solo===1){take(1);return}
  if(G.v1!==G.lot){G.v1=G.lot;G.aiv=aiValue()}
  const v=G.aiv;if(G.lead<0){bid(1,1);return}if(G.lead===1||G.high+1>v){pass(1);return}
  const step=v-G.high>=6&&Math.random()<.4?2:1;bid(1,Math.min(step,v-G.high))},700)}
/* Rote Karten / Marktwert: Summe der Werte; bei Gleichstand gewinnt, wer mehr Budget übrig hat */
function rateS(t){const sum=Math.round(G.teams[t].reduce((a,p)=>a+p.v,0)*100)/100;return{sum,note:sum,left:G.budget[t]}}
function finishGame(){clearTimeout(aiT);const st=isStat();G.res=G.teams.map((_,t)=>st?rateS(t):rateT(t));T.games++;
 const r=G.res,cmp=st?(r[0].note-r[1].note)||(r[0].left-r[1].left):r[0].note-r[1].note;G.win=cmp===0?-1:cmp>0?0:1;
 if(G.mode==='solo'){if(st){T.sbest=T.sbest||{};T.sbest[G.kind]=Math.max(T.sbest[G.kind]||0,r[0].note)}else T.best=Math.max(T.best||0,r[0].note);if(G.win===0)T.wins++}
 save(S);go({v:'xend'});
 /* Anonyme Statistik (zählt nur nach Einwilligung, siehe FanthronStats in index.html) */
 try{const fs=window.FanthronStats;if(fs){fs.track('game_end',{mode:'team',kind:G.kind,style:'auction',variant:G.mode,note:r[0].note,win:G.win});fs.ask()}}catch{}
 if(G.win>=0&&!(G.mode==='solo'&&G.win===1))setTimeout(()=>party(`${G.names[G.win]} · ${st?fmtV(G.kind,r[G.win].sum):'Note '+fmt(r[G.win].note)}`),250)}


/* ---------- Schnell-Draft ----------
   5 Runden. Jede Runde wird ein Verein, ein Land oder die Ballon-d'Or-Sieger genannt.
   Zu zweit an einem Handy: Wer zuerst auf seinen Buzzer drückt, tippt zuerst (10 Sek.) und schnappt sich den Besten.
   Danach tippt der andere einen anderen Spieler derselben Mannschaft (12 Sek.). Zeit um = Platz bleibt leer (Stärke 70).
   Allein: Der Computer greift nach 4–9 Sekunden zu. Wer vorher einen gültigen Namen tippt, wählt zuerst.
   Ein Spieler kann im ganzen Spiel nur einmal gezogen werden (Messi gibt es bei Barça, Argentinien und Ballon d'Or nur einmal).
   Später im Live-Raum: gleiche Daten, beide tippen gleichzeitig auf ihrem eigenen Handy. */
const DROUNDS=5,FIRST_T=10,SECOND_T=12,EMPTY_S=70;
const dn=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss').replace(/[łŁ]/g,'l').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const dnU=s=>dn(s.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/Ä/g,'Ae').replace(/Ö/g,'Oe').replace(/Ü/g,'Ue'));
const dlev=(a,b)=>{const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]};
const dtol=k=>k.length>=9?2:k.length>=5?1:0;
const DSKIP=new Set(['de','da','di','van','der','von','ter','dos','el','la','jr','junior']);
function dkeys(p){const ks=new Set();[p.n,dnU(p.n)].forEach(x=>{const f=dn(x);ks.add(f);const w=f.split(' ');const last=w[w.length-1];if(w.length>1&&last.length>=3&&!DSKIP.has(last)&&!DSKIP.has(w[w.length-2]))ks.add(last);
  if(w.length>2){const l2=w.slice(-2).join(' ');ks.add(l2)}});
 (p.al||'').split(',').filter(Boolean).forEach(a=>ks.add(dn(a)));return [...ks]}
const DKEYS=new Map();ALL.forEach((p,n)=>DKEYS.set(n,dkeys(p)));
/* Sucht den Namen erst in der Mannschaft dieser Runde, dann im ganzen Pool (für eine bessere Meldung) */
function dfind(g,names){const n=dn(g);if(n.length<2)return{none:true};let hit=[],bd=99;
 names.forEach(nm=>{for(const k of DKEYS.get(nm)||[]){let d;if(k===n)d=0;else if(n.length>=4){d=dlev(k,n);if(d>dtol(k))continue}else continue;
  if(d<bd){bd=d;hit=[nm]}else if(d===bd&&!hit.includes(nm))hit.push(nm)}});
 if(!hit.length)return{none:true};if(hit.length>1){const free=hit.filter(x=>!DR.used.has(x));if(free.length===1)return{n:free[0]};return{amb:hit}}return{n:hit[0]}}
let DR=null,dT=null,aiD=null;
const dsq=()=>SQ.find(x=>x.id===DR.sq[DR.r]);
function dNew(mode,names){dStop();const pick=shuf(SQ.filter(x=>x.kind!=='Legenden')).slice(0,DROUNDS-1);pick.splice(Math.random()*DROUNDS|0,0,SQ.find(x=>x.id==='bdo'));
 DR={mode,names,sq:pick.map(x=>x.id),r:0,teams:[[],[]],used:new Set(),rej:[],done:false};dRound()}
function dStop(){clearInterval(dT);clearTimeout(aiD);dT=null}
function dRound(){dStop();Object.assign(DR,{got:[null,null],phase:DR.mode==='duo'?'buzz':'race',typer:DR.mode==='duo'?-1:0,msg:'',egg:''});
 if(DR.mode==='solo'){DR.dl=Date.now()+(SECOND_T+6)*1000;DR.aiAt=Date.now()+4000+Math.random()*5000-DR.r*250;dTick()}}
const dFree=()=>dsq().m.filter(n=>!DR.used.has(n));
function dGive(t,n){const p=ALL.get(n);DR.used.add(n);DR.got[t]={...p};DR.teams[t].push({...p,sq:dsq().name});
 const who=DR.mode==='solo'&&t===0?'Du schnappst dir':DR.names[t]+' schnappt sich';DR.msg=`${who} ${n}!`;
 DR.egg=GOAT.includes(n)?'🐐 Ein GOAT!':NEGG[n]||''}
function dSkip(t){DR.got[t]={n:'—',p:'–',s:EMPTY_S,c:'',empty:true};DR.teams[t].push({...DR.got[t],sq:dsq().name});DR.msg=`Zeit um – ${DR.mode==='solo'&&t===0?'dein':DR.names[t]+'s'} Platz bleibt leer.`;DR.egg=''}
function dNext(){/* nach einer Wahl: der andere ist dran, sonst Runde vorbei */
 const o=DR.got[0]?1:0;if(DR.got[0]&&DR.got[1]){dStop();DR.phase='result';dDraw();return}
 DR.typer=o;DR.phase='type';DR.dl=Date.now()+SECOND_T*1000;
 if(DR.mode==='solo'&&o===1){dStop();DR.phase='aiwait';dDraw();aiD=setTimeout(()=>{dAiPick();dNext()},900);return}
 dDraw();dTick()}
function dAiPick(){const free=dFree();if(!free.length){dSkip(1);return}const tm=DR.teams[1],c={TW:0,AB:0,MF:0,ST:0};tm.forEach(p=>{if(c[p.p]!=null)c[p.p]++});
 const left=DROUNDS-tm.length,miss=Object.keys(c).filter(k=>!c[k]);
 let cand=free.map(n=>ALL.get(n));if(miss.length&&left<=miss.length){const m=cand.filter(p=>miss.includes(p.p));if(m.length)cand=m}
 else if(c.TW)cand=cand.filter(p=>p.p!=='TW').length?cand.filter(p=>p.p!=='TW'):cand;
 cand.sort((a,b)=>b.s-a.s);const top=cand.slice(0,Math.min(5,cand.length));dGive(1,pickR(top).n)}
function dTick(){clearInterval(dT);dT=setInterval(()=>{if(!DR||DR.done)return dStop();const now=Date.now();
  if(DR.phase==='race'&&now>=DR.aiAt){dAiPick();DR.got[0]=null;dNext();return}
  if((DR.phase==='type'||DR.phase==='race')&&now>=DR.dl){const t=DR.phase==='race'?0:DR.typer;dSkip(t);dNext();return}
  const bar=$('xdbar'),sec=$('xdsec');if(!bar)return;
  const left=Math.max(0,DR.dl-now),tot=(DR.phase==='race'?SECOND_T+6:DR.got[0]||DR.got[1]?SECOND_T:FIRST_T)*1000;
  bar.style.width=(left/tot*100)+'%';bar.classList.toggle('low',left<3500);sec.textContent=Math.ceil(left/1000)+' Sek.';
  if(DR.phase==='race'){const ai=$('xdai');if(ai)ai.style.width=Math.max(0,Math.min(100,100-(DR.aiAt-now)/90))+'%'}},100)}
function dBuzz(t){if(DR.phase!=='buzz')return;DR.typer=t;DR.phase='type';DR.dl=Date.now()+FIRST_T*1000;DR.msg=`${DR.names[t]} war schneller!`;dDraw();dTick()}
function dSubmit(){const inp=$('xdin');if(!inp)return;const g=inp.value.trim();if(!g)return;
 const t=DR.phase==='race'?0:DR.typer;if(!(DR.phase==='race'||DR.phase==='type'))return;
 const sq=dsq(),r=dfind(g,sq.m);
 const fb=m=>{const f=$('xdfb');if(f){f.textContent=m;f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake')}inp.select()};
 if(r.amb){fb(`Mehrere passen (${r.amb.join(', ')}) – bitte genauer.`);return}
 if(r.none){const o=dfind(g,[...ALL.keys()]);
  if(o.n&&!sq.m.includes(o.n)){fb(`${o.n} gehört nicht zu ${sq.name}.`);return}
  fb(`„${g}“ kennen wir bei ${sq.name} nicht.`);if(!DR.rej.some(x=>x.g===g&&x.sq===sq.name))DR.rej.push({g,sq:sq.name});return}
 if(DR.used.has(r.n)){fb(`${r.n} ist schon vergeben.`);return}
 if(DR.phase==='race')clearTimeout(aiD);
 dGive(t,r.n);dNext()}
function dFinish(){dStop();DR.done=true;DR.res=DR.teams.map(tm=>rate(tm.map(p=>p.empty?{...p,p:'X'}:p)));T.dgames=(T.dgames||0)+1;
 const r=DR.res;DR.win=r[0].note===r[1].note?-1:r[0].note>r[1].note?0:1;
 if(DR.mode==='solo'){T.dbest=Math.max(T.dbest||0,r[0].note);if(DR.win===0)T.dwins=(T.dwins||0)+1}
 save(S);go({v:'xdend'});
 try{const fs=window.FanthronStats;if(fs){fs.track('game_end',{mode:'team',kind:'team',style:'draft',variant:DR.mode,note:r[0].note,win:DR.win});fs.ask()}}catch{}
 if(DR.win>=0&&!(DR.mode==='solo'&&DR.win===1))setTimeout(()=>party(`${DR.names[DR.win]} · Note ${fmt(r[DR.win].note)}`),250)}
/* Ansicht */
function dTeamList(t,reveal){const tm=DR.teams[t];
 return `<div class="xt${reveal&&DR.win===t?' win':''}" style="--tc:${TCOL[t]}"><h3>${esc(DR.names[t])}<span>${tm.length}/${DROUNDS}</span></h3><ol>${tm.map(p=>`<li${p.empty?' class="e"':''}>${p.empty?'<span></span>':pos(p.p)}<span>${esc(p.n)}<br><small style="color:var(--soft)">${esc(p.sq)}</small></span>${reveal?`<span class="xs">${p.s}</span>`:'<span></span>'}<span></span></li>`).join('')}${Array.from({length:DROUNDS-tm.length},()=>`<li class="e"><span></span><span>frei</span><span></span><span></span></li>`).join('')}</ol>
 ${reveal?(()=>{const r=DR.res[t];return `<div class="xnote"><span class="num">${fmt(r.note)}</span><small>${label(r.note)}</small></div><p class="xcalc">Ø Stärke ${fmt(r.avg)}${r.pen.map(x=>` · ${esc(x[0])} −${x[1]}`).join('')} → (${fmt(r.avg-r.minus)} − 75) ÷ 2</p>`})():''}</div>`}
function dPlayHTML(){const sq=dsq(),ph=DR.phase,duo=DR.mode==='duo';
 const head=`<div class="xbar"><span class="badge" style="--acc:${ACC}">⚡ Runde ${DR.r+1}/${DROUNDS}</span><span class="cnt">${duo?'Zu zweit an einem Handy':'Gegen den Computer'}</span></div>
 <div class="xlot xdq"><small>${esc(sq.kind)} · alle Jahre</small><b>${esc(sq.name)}</b><small>Nenne einen Spieler, der ${sq.kind==='Legenden'?"den Ballon d'Or gewonnen hat":sq.kind==='Verein'?'je für '+esc(sq.name)+' gespielt hat':'je für '+esc(sq.name)+' gespielt hat (A-Nationalteam)'}.</small></div>`;
 const got=[0,1].map(t=>DR.got[t]?`<p class="xdgot" style="--tc:${TCOL[t]}"><b>${esc(DR.names[t])}:</b> ${DR.got[t].empty?'leer':esc(DR.got[t].n)}</p>`:'').join('');
 const input=(who,first)=>`<p class="xturn">${who}${first?' – schnapp dir den Besten!':' – nimm einen anderen Spieler.'}</p>
  <div class="xdtime"><i id="xdbar"></i></div><p class="xdsecw"><span id="xdsec"></span></p>
  <form id="xdf" class="xdform" autocomplete="off"><label class="sr" for="xdin">Spielername</label><input id="xdin" enterkeyhint="go" autocapitalize="words" spellcheck="false" placeholder="Spielername …"><button class="btn" type="submit">Nehmen</button></form><p id="xdfb" class="xdfb" role="status" aria-live="polite"></p>`;
 let body='';
 if(ph==='buzz')body=`<p class="xturn">Wer zuerst drückt, tippt zuerst – und bekommt den Besseren.</p><div class="xdbuzz">${[0,1].map(t=>`<button type="button" class="xdb" data-act="Xdbuzz" data-t="${t}" style="--tc:${TCOL[t]}">${esc(DR.names[t])}<small>Ich weiß einen!</small></button>`).join('')}</div>`;
 else if(ph==='race')body=input('Schneller als der Computer',true)+`<div class="xdai"><span>Computer</span><div><i id="xdai"></i></div></div>`;
 else if(ph==='type')body=input(`<b>${esc(DR.mode==='solo'&&DR.typer===0?'Du':DR.names[DR.typer])}</b> ${DR.mode==='solo'&&DR.typer===0?'bist':'ist'} dran`,!DR.got[1-DR.typer]);
 else if(ph==='aiwait')body=`<p class="xlog">Der Computer wählt …</p>`;
 else if(ph==='result')body=`<button class="play" type="button" data-act="Xdnext">${DR.r+1>=DROUNDS?'Zur Auswertung':'Nächste Mannschaft'}</button>`;
 return head+`<p class="xlog" role="status">${esc(DR.msg)}</p>${DR.egg?`<p class="xegg">${esc(DR.egg)}</p>`:''}${got}${body}
 <div class="xteams">${[0,1].map(t=>dTeamList(t,false)).join('')}</div>
 <p class="note">Die Stärke bleibt bis zum Schluss geheim. Zählt nur der volle Name, der Nachname oder ein bekannter Spitzname. Jeder Spieler kann nur einmal gezogen werden. Am Ende zählt dieselbe Note wie bei „Beste Mannschaft“ – ein Torwart lohnt sich.</p>
 <div class="xend"><div class="acts"><button class="btn ghost" type="button" data-act="Xquit">Abbrechen</button></div></div>`}
function dDraw(){const r=$('xroot');if(r&&NAV().v==='xdplay'){r.innerHTML=dPlayHTML();dBind()}else go({v:'xdplay'})}
function dBind(){const f=$('xdf');if(f){f.addEventListener('submit',e=>{e.preventDefault();dSubmit()});const i=$('xdin');if(i)setTimeout(()=>i.focus({preventScroll:true}),30)}}
function dEndHTML(){const r=DR.res;let head,sub;
 if(DR.win<0){head='Unentschieden!';sub=`Beide Teams bekommen die Note ${fmt(r[0].note)}.`}
 else{const w=DR.win;head=DR.mode==='solo'?(w===0?'Du schlägst den Computer!':'Der Computer gewinnt.'):`${DR.names[w]} gewinnt!`;sub=`${fmt(r[w].note)} zu ${fmt(r[1-w].note)} – ${label(r[w].note)}.`}
 if(DR.mode==='solo')sub+=` Deine beste Note bisher: ${fmt(T.dbest)} · Siege gegen den Computer: ${T.dwins||0}.`;
 return `<div class="xend"><h2>${esc(head)}</h2><p style="margin:0">${esc(sub)}</p>
 <div class="xteams">${[0,1].map(t=>dTeamList(t,true)).join('')}</div>
 <p class="note">Stärke ist die Meinung der Fanthron-Redaktion (Spieler auf dem Höhepunkt der Karriere). Ein leerer Platz zählt 70. Note = (Ø Stärke − Abzüge − 75) ÷ 2.</p>
 ${DR.rej.length?`<p class="note">Nicht erkannt: ${DR.rej.map(x=>`${esc(x.g)} (${esc(x.sq)})`).join(', ')}. Fehlt ein Spieler in unseren Kadern? Melde ihn unten.</p>`:''}
 <div class="acts"><button class="btn" type="button" data-act="Ximg">Ergebnis als Bild</button><button class="btn ghost" type="button" data-act="Xcopy">Text kopieren</button><button class="btn ghost" type="button" data-act="Xdagain">Revanche</button><button class="btn ghost" type="button" data-act="Xmodes">Andere Variante</button></div>
 <button class="repb" type="button" data-act="Xrep">⚑ Fehlenden Spieler oder falschen Kader melden</button></div>`}


/* ---------- Draft für Karten, Marktwert, Ablöse ----------
   5 Runden. Jede Runde liegen 4 Spieler aus (Werte geheim). Zu zweit: Wer zuerst buzzert, wählt zuerst, der andere aus dem Rest.
   Allein: Der Computer greift nach 2–5 Sekunden zu und nimmt den, den er nach Ruf für den besten hält. Höhere Summe gewinnt. */
const PROUNDS=5,POFFER=4;let PD=null,pT=null;
function pStop(){clearTimeout(pT);clearInterval(pT);pT=null}
function pNew(mode,names,kind){pStop();PD={mode,names,kind,r:0,teams:[[],[]],used:new Set(),done:false};pRound()}
function pRound(){pStop();const pool=shuf(KIND[PD.kind].pool.filter(p=>!PD.used.has(p.n)));PD.offer=pool.slice(0,POFFER);PD.got=[null,null];PD.msg='';
 PD.phase=PD.mode==='duo'?'buzz':'race';PD.picker=PD.mode==='duo'?-1:0;
 if(PD.mode==='solo'){PD.aiAt=Date.now()+2000+Math.random()*3000;pT=setInterval(()=>{if(!PD||PD.phase!=='race')return pStop();const ai=$('xpai');
   if(ai)ai.style.width=Math.min(100,100-(PD.aiAt-Date.now())/50)+'%';if(Date.now()>=PD.aiAt){pStop();pAi();pAfter()}},100)}}
function pAi(){const free=PD.offer.filter(p=>!PD.used.has(p.n));const v=free.map(p=>({p,v:p.pr+Math.random()*1.5}));v.sort((a,b)=>b.v-a.v);pGive(1,v[0].p)}
function pGive(t,p){PD.used.add(p.n);PD.got[t]=p;PD.teams[t].push(p);PD.msg=`${PD.mode==='solo'&&t===0?'Du nimmst':PD.names[t]+' nimmt'} ${p.n}.`}
function pAfter(){if(PD.got[0]&&PD.got[1]){PD.phase='result';pDraw();return}
 const o=PD.got[0]?1:0;PD.picker=o;
 if(PD.mode==='solo'&&o===1){PD.phase='aiwait';pDraw();pT=setTimeout(()=>{pAi();pAfter()},800);return}
 PD.phase='pick';pDraw()}
function pTake(i){const p=PD.offer[i];if(!p||PD.used.has(p.n))return;
 if(PD.phase==='race'){pStop();pGive(0,p);pAfter();return}
 if(PD.phase==='pick'){pGive(PD.picker,p);pAfter()}}
function pBuzz(t){if(PD.phase!=='buzz')return;PD.picker=t;PD.phase='pick';PD.msg=`${PD.names[t]} war schneller!`;pDraw()}
function pFinish(){pStop();PD.done=true;const k=PD.kind;PD.res=PD.teams.map(tm=>({sum:Math.round(tm.reduce((a,p)=>a+p.v,0)*100)/100}));PD.res.forEach(r=>r.note=r.sum);
 const c=PD.res[0].sum-PD.res[1].sum;PD.win=c===0?-1:c>0?0:1;T.games++;
 if(PD.mode==='solo'){T.sbest=T.sbest||{};T.sbest[k]=Math.max(T.sbest[k]||0,PD.res[0].sum);if(PD.win===0)T.wins++}
 save(S);go({v:'xpend'});
 try{const fs=window.FanthronStats;if(fs){fs.track('game_end',{mode:'team',kind:k,style:'draft',variant:PD.mode,note:PD.res[0].sum,win:PD.win});fs.ask()}}catch{}
 if(PD.win>=0&&!(PD.mode==='solo'&&PD.win===1))setTimeout(()=>party(`${PD.names[PD.win]} · ${fmtV(k,PD.res[PD.win].sum)}`),250)}
function pBox(t,reveal){const tm=PD.teams[t],k=PD.kind;
 return `<div class="xt${reveal&&PD.win===t?' win':''}" style="--tc:${TCOL[t]}"><h3>${esc(PD.names[t])}<span>${tm.length}/${PROUNDS}</span></h3><ol>${tm.map(p=>`<li>${pos(p.p)}<span>${esc(p.n)}</span><span></span>${reveal?`<span class="xs xv">${isCnt(k)?p.v+' '+KIND[k].ic:(k==='mw'?numV(p.v):fmtV(k,p.v))}</span>`:'<span></span>'}</li>`).join('')}${Array.from({length:PROUNDS-tm.length},()=>`<li class="e"><span></span><span>frei</span><span></span><span></span></li>`).join('')}</ol>
 ${reveal?`<div class="xnote"><span class="num">${numV(PD.res[t].sum)}</span><small>${isCnt(k)?KIND[k].unit:k==='mw'?'Marktwert-Punkte':'Mio. € Ablöse'}</small></div>`:''}</div>`}
function pPlayHTML(){const k=PD.kind,ph=PD.phase,duo=PD.mode==='duo';
 const cards=`<div class="xoff">${PD.offer.map((p,i)=>{const tk=PD.used.has(p.n),who=tk?(PD.got[0]===p?0:1):-1;
  const can=!tk&&(ph==='race'||(ph==='pick'&&!(PD.mode==='solo'&&PD.picker===1)));
  return `<button class="xc${tk?' tk':''}" type="button" data-act="Xptake" data-i="${i}" ${can?'':'disabled'} style="--pc:${PCOL[p.p]}${who>=0?';border-color:'+TCOL[who]:''}">${pos(p.p)}<b>${esc(p.n)}</b><small>${esc(p.c)}</small>${who>=0?`<em style="color:${TCOL[who]}">→ ${esc(PD.names[who])}</em>`:''}</button>`}).join('')}</div>`;
 let body='';
 if(ph==='buzz')body=`<p class="xturn">Wer zuerst drückt, wählt zuerst.</p><div class="xdbuzz">${[0,1].map(t=>`<button type="button" class="xdb" data-act="Xpbuzz" data-t="${t}" style="--tc:${TCOL[t]}">${esc(PD.names[t])}<small>Ich wähle zuerst!</small></button>`).join('')}</div>`;
 else if(ph==='race')body=`<p class="xturn">Schnell! Tippe deinen Spieler an, bevor der Computer zugreift.</p><div class="xdai"><span>Computer</span><div><i id="xpai"></i></div></div>`;
 else if(ph==='pick')body=`<p class="xturn"><b>${esc(PD.mode==='solo'&&PD.picker===0?'Du':PD.names[PD.picker])}</b> ${PD.mode==='solo'&&PD.picker===0?'wählst':'wählt'}${PD.got[1-PD.picker]?' aus dem Rest':' zuerst'}.</p>`;
 else if(ph==='aiwait')body=`<p class="xlog">Der Computer wählt …</p>`;
 else if(ph==='result')body=`<button class="play" type="button" data-act="Xpnext">${PD.r+1>=PROUNDS?'Zur Auswertung':'Nächste Runde'}</button>`;
 return `<div class="xbar"><span class="badge" style="--acc:${ACC}">⚡ Runde ${PD.r+1}/${PROUNDS}</span><span class="cnt">${KIND[k].ic} ${KIND[k].short} · ${duo?'Zu zweit':'Gegen den Computer'}</span></div>
 <p class="xlog" role="status">${esc(PD.msg)}</p>${ph==='result'?cards+body:body+(ph==='buzz'?'':cards)}
 <div class="xteams">${[0,1].map(t=>pBox(t,false)).join('')}</div>
 <p class="note">${esc(KIND[k].name)}: Die Werte bleiben bis zum Schluss geheim. Jede Runde nimmt jeder einen Spieler – wer schneller ist, wählt zuerst. Höhere Summe gewinnt.</p>
 <div class="xend"><div class="acts"><button class="btn ghost" type="button" data-act="Xquit">Abbrechen</button></div></div>`}
function pDraw(){const r=$('xroot');if(r&&NAV().v==='xpplay')r.innerHTML=pPlayHTML();else go({v:'xpplay'})}
function pEndHTML(){const k=PD.kind,r=PD.res;let head,sub;
 if(PD.win<0){head='Unentschieden!';sub=`Beide Teams: ${fmtV(k,r[0].sum)}.`}
 else{const w=PD.win;head=PD.mode==='solo'?(w===0?'Du schlägst den Computer!':'Der Computer gewinnt.'):`${PD.names[w]} gewinnt!`;sub=`${fmtV(k,r[w].sum)} zu ${fmtV(k,r[1-w].sum)}.`}
 if(PD.mode==='solo')sub+=` Dein Rekord: ${fmtV(k,(T.sbest||{})[k]||0)} · Siege gegen den Computer: ${T.wins}.`;
 return `<div class="xend"><h2>${esc(head)}</h2><p style="margin:0">${esc(sub)}</p>
 <div class="xteams">${[0,1].map(t=>pBox(t,true)).join('')}</div>
 <p class="note">${esc(KIND[k].src)}</p>
 <div class="acts"><button class="btn" type="button" data-act="Ximg">Ergebnis als Bild</button><button class="btn ghost" type="button" data-act="Xcopy">Text kopieren</button><button class="btn ghost" type="button" data-act="Xpagain">Revanche</button><button class="btn ghost" type="button" data-act="Xmodes">Andere Variante</button></div>
 <button class="repb" type="button" data-act="Xrep">⚑ ${isCnt(k)?'Falsche Kartenzahl melden':'Wert melden, der nicht passt'}</button></div>`}

/* ---------- Ansichten ---------- */
const pos=p=>`<span class="xpos" style="--pc:${PCOL[p]}">${p}</span>`;
const dealP=p=>p.paid<basePrice(p.s)?'Schnäppchen':p.paid>basePrice(p.s)+1?'Teuer':'';
function scoreboard(){return `<div class="xsb">${G.teams.map((tm,t)=>{const f=full(t),free=SLOTS-tm.length,low=!f&&G.budget[t]<=free+1,g=tm.filter(x=>GOAT.includes(x.n)).length;
  const tags=[g?'🐐'.repeat(g)+' GOAT':'',f?'✅ Kader komplett':'',low?'⚠️ Wenig Punkte':'',!f&&tm.length>=3&&G.budget[t]>=12?'🦊 Sparfuchs':'',G.lead===t&&!G.done?'👆 Liegt vorn':''].filter(Boolean);
  return `<div class="xsc${G.turn===t&&!G.done?' on':''}${low?' low':''}${f?' full':''}" style="--tc:${TCOL[t]}"><div class="xn"><span>${esc(G.names[t])}</span>${G.turn===t&&!G.done?'<em>am Zug</em>':''}</div><div class="xb">${G.budget[t]} <span class="xpt">${G.budget[t]===1?'Punkt':'Punkte'}</span></div><small>Budget übrig</small><small>Verbraucht: ${spent(t)} · Spieler ${tm.length}/${SLOTS}</small>${tags.length?`<div class="xtags">${tags.map(x=>`<span>${x}</span>`).join('')}</div>`:''}</div>`}).join('')}</div>`}
function statBox(t,reveal){const tm=G.teams[t],on=!G.done&&G.turn===t,k=G.kind;
 let h=`<div class="xt${on?' on':''}${reveal&&G.win===t?' win':''}" style="--tc:${TCOL[t]}"><h3>${esc(G.names[t])}<span>${reveal?'Werte in Gelb':'Budget '+pt(G.budget[t])}</span></h3><ol>${tm.map(p=>`<li>${pos(p.p)}<span>${esc(p.n)}</span><span class="xd">für ${p.paid}</span>${reveal?`<span class="xs xv">${isCnt(k)?p.v+' '+KIND[k].ic:(k==='mw'?numV(p.v):fmtV(k,p.v))}</span>`:'<span></span>'}</li>`).join('')}${Array.from({length:SLOTS-tm.length},()=>`<li class="e"><span></span><span>frei</span><span></span><span></span></li>`).join('')}</ol>`;
 if(reveal){const r=G.res[t];h+=`<div class="xnote"><span class="num">${numV(r.sum)}</span><small>${isCnt(k)?(r.sum===1?KIND[k].u1:KIND[k].unit):k==='mw'?'Marktwert-Punkte':'Mio. € Ablöse'}</small></div><p class="xcalc">Restbudget ${pt(G.budget[t])} (zählt nur bei Gleichstand)</p>`}
 return h+'</div>'}
function teamBox(t,reveal){if(isStat())return statBox(t,reveal);const tm=G.teams[t],on=!G.done&&G.turn===t;
 const at=k=>tm.find(x=>x.slot===k);
 const pl=Object.keys(SPOS).map(k=>{const p=at(k),[x,y]=SPOS[k];
  if(!p)return `<div class="xpl e" style="left:${x}%;top:${y}%"><span class="xdot">${k==='J'?'?':k}</span><small>${SLN[k]}</small></div>`;
  const d=reveal?dealP(p):'';
  return `<div class="xpl" style="left:${x}%;top:${y}%;--pc:${PCOL[p.p]}"><span class="xdot">${p.p}</span><b>${esc(p.n)}</b><small>${pt(p.paid)}${reveal?` · <span class="xs">${p.s}</span>`:''}</small>${d?`<span class="xd${d==='Teuer'?' o':''}">${d}</span>`:''}</div>`}).join('');
 let h=`<div class="xt${on?' on':''}${reveal&&G.win===t?' win':''}" style="--tc:${TCOL[t]}"><h3>${esc(G.names[t])}<span>${reveal?'Stärke in Gelb':'Budget '+pt(G.budget[t])}</span></h3><div class="xpitch" role="img" aria-label="Aufstellung ${esc(G.names[t])}"><i></i>${pl}</div>`;
 if(reveal){const r=G.res[t];
  h+=`<div class="xnote"><span class="num">${fmt(r.note)}</span><small>${label(r.note)}</small></div>
  <p class="xcalc">Ø Stärke ${fmt(r.avg)}${r.pen.map(x=>` · ${esc(x[0])} −${x[1]}`).join('')} → (${fmt(r.avg-r.minus)} − 75) ÷ 2 = ${fmt(r.base)} · Restbudget ${pt(G.budget[t])} → +${fmt(r.bonus)}${r.note>=10?' (höchstens 10)':''}</p>`}
 return h+'</div>'}
function playHTML(){const t=G.turn,c=cap(t),p=G.cur,ai=isAI(t);
 let ctl;
 if(G.solo>=0)ctl=ai?`<p class="xlog">Der Computer überlegt …</p>`:`<div class="xbtns"><button class="btn" type="button" data-act="Xtake" style="grid-column:1/-1">Übernehmen für ${pt(takeP(t))}</button></div><p class="note">Der andere kann nicht mitgehen, darum gilt ein fester Punktepreis. Wer jetzt kommt, gehört dir – kein Weiterblättern.</p>`;
 else if(ai)ctl=`<p class="xlog">Der Computer überlegt …</p>`;
 else ctl=`<div class="xbtns">${[1,2,5].map(a=>`<button class="btn" type="button" data-act="Xbid" data-a="${a}" aria-label="${pt(G.high+a)} geben" ${G.high+a>c?'disabled':''}>${G.high?`+${a} → ${G.high+a}`:pt(a)}</button>`).join('')}${G.lead>=0?`<button class="btn xpass" type="button" data-act="Xpass">Passen – ${esc(G.names[G.lead])} bekommt ihn für ${pt(G.high)}</button>`:'<p class="note" style="grid-column:1/-1;margin:0">Du fängst an: Wie viele Punkte ist er dir wert? Passt der andere, gehört der Spieler dir.</p>'}</div>`;
 return `<div class="xbar"><span class="badge" style="--acc:${ACC}">${ICON.shirt}Spieler ${G.lot}</span><span class="cnt">${isStat()?KIND[G.kind].ic+' '+KIND[G.kind].short+' · ':''}${G.mode==='duo'?'Zu zweit':'Gegen den Computer'} · je ${SLOTS} Spieler</span></div>
 <p class="xturn">${G.solo>=0?`<b>${esc(G.names[G.solo])}</b> ${G.solo===0&&G.mode==='solo'?'brauchst':'braucht'} noch ${SLOTS-G.teams[G.solo].length} Spieler – ${full(1-G.solo)?'das andere Team ist voll':`das andere Team hat keinen Platz für ${POS[p.p]}`}.`:`Am Zug: <b>${esc(G.names[t])}</b> · Budget ${pt(G.budget[t])} · höchstens ${c} für diesen Spieler`}</p>
 ${scoreboard()}
 <div class="xlot" style="--pc:${PCOL[p.p]}">${pos(p.p)}<b>${esc(p.n)}</b><small>${esc(p.c)} · ${POS[p.p]}</small>${G.solo>=0?'':`<div class="xbid">${G.lead>=0?`Vorn: ${esc(G.names[G.lead])}<strong>${pt(G.high)}</strong>`:'Noch keine Punkte<strong>–</strong>'}</div>`}</div>
 <p class="xlog" role="status">${esc(G.log)}</p>${G.egg?`<p class="xegg">${esc(G.egg)}</p>`:''}
 ${ctl}
 <div class="xteams">${G.teams.map((_,k)=>teamBox(k,false)).join('')}</div>
 <p class="note">${isStat()?`${G.kind==='red'?'Die Platzverweise bleiben':G.kind==='yel'?'Die Gelben Karten bleiben':G.kind==='mw'?'Die Marktwerte bleiben':'Die Ablösesummen bleiben'} bis zum Schluss geheim. 5 Spieler, Positionen egal. Es gewinnt die höhere Summe, bei Gleichstand das Team mit mehr Restbudget. Pro freiem Platz muss 1 Punkt übrig bleiben.`:'Die Stärke bleibt bis zum Schluss geheim. Jedes Team: 1 Torwart, 1 Abwehr, 1 Mittelfeld, 1 Sturm und 1 Joker (Feldspieler). Jeder übrige Punkt bringt am Ende +0,1. Pro freiem Platz muss 1 Punkt übrig bleiben.'}</p>
 <div class="xend"><div class="acts"><button class="btn ghost" type="button" data-act="Xquit">Abbrechen</button></div></div>`}
function drawPlay(){const r=$('xroot');if(r)r.innerHTML=playHTML();else go({v:'xplay'})}
function endHTML(){const r=G.res,st=isStat(),k=G.kind;let head,sub;
 if(G.win<0){head='Unentschieden!';sub=st?`Beide Teams: ${fmtV(k,r[0].sum)}, gleiches Restbudget.`:`Beide Teams bekommen die Note ${fmt(r[0].note)}.`}
 else{const w=G.win;head=G.mode==='solo'?(w===0?'Du schlägst den Computer!':'Der Computer gewinnt.'):`${G.names[w]} gewinnt!`;sub=st?`${fmtV(k,r[w].sum)} zu ${fmtV(k,r[1-w].sum)}${r[0].sum===r[1].sum?' – mehr Restbudget entscheidet':''}.`:`${fmt(r[w].note)} zu ${fmt(r[1-w].note)} – ${label(r[w].note)}.`}
 if(G.mode==='solo')sub+=st?` Dein Rekord: ${fmtV(k,(T.sbest||{})[k]||0)} · Siege gegen den Computer: ${T.wins}.`:` Deine beste Note bisher: ${fmt(T.best)} · Siege gegen den Computer: ${T.wins}.`;
 return `<div class="xend"><h2>${esc(head)}</h2><p style="margin:0">${esc(sub)}</p>
 <div class="xteams">${G.teams.map((_,k)=>teamBox(k,true)).join('')}</div>
 <p class="note">${st?esc(KIND[k].src):'Stärke ist die Meinung der Fanthron-Redaktion (Spieler auf dem Höhepunkt der Karriere), keine offiziellen Werte. Note = (Ø Stärke − 75) ÷ 2, plus 0,1 pro übrigem Punkt (höchstens +1). „Schnäppchen“ heißt: für weniger Punkte geholt, als die Stärke wert ist.'}</p>
 <div class="acts"><button class="btn" type="button" data-act="Ximg">Ergebnis als Bild</button><button class="btn ghost" type="button" data-act="Xcopy">Text kopieren</button><button class="btn ghost" type="button" data-act="Xagain">Revanche</button><button class="btn ghost" type="button" data-act="Xmodes">Andere Variante</button></div>
 <button class="repb" type="button" data-act="Xrep">⚑ ${st?(isCnt(k)?'Falsche Kartenzahl melden':'Marktwert melden, der nicht passt'):'Spielerwert melden, der nicht passt'}</button></div>`}
const STY={auction:{ic:'🎯',name:'Punkte-Duell',sub:BUDGET+' Punkte pro Team – wer mehr Punkte gibt, bekommt den Spieler'},draft:{ic:'⚡',name:'Schnell-Draft',sub:'Ohne Budget – wer schneller ist, wählt zuerst'}};
function infoFor(k,st){
 if(st==='draft'&&k==='team')return `<span>Jede Runde wird eine <b>Mannschaft</b> genannt – ein Verein, ein Land oder die Ballon-d'Or-Sieger, <b>über alle Jahre</b>.</span><span><b>Zu zweit:</b> Wer zuerst auf seinen Buzzer drückt, tippt zuerst einen Spieler daraus (${FIRST_T} Sek.) und schnappt sich den Besten. Dann tippt der andere einen anderen (${SECOND_T} Sek.).</span><span><b>Allein:</b> Der Computer greift nach ein paar Sekunden zu – sei schneller.</span><span>Zeit um = Platz bleibt leer. Jeder Spieler nur einmal im Spiel. Nach ${DROUNDS} Runden zählt die geheime Stärke – Note 1 bis 10.</span>`;
 if(st==='draft')return `<span>${PROUNDS} Runden. Jede Runde liegen <b>${POFFER} Spieler</b> aus – ihre ${isCnt(k)?'Karten':'Werte'} bleiben geheim.</span><span><b>Zu zweit:</b> Wer zuerst auf seinen Buzzer drückt, wählt zuerst. Der andere nimmt einen aus dem Rest.</span><span><b>Allein:</b> Der Computer greift nach 2 bis 5 Sekunden zu – sei schneller.</span><span>${goalFor(k)}</span>`;
 if(k==='team')return `<span>Jedes Team hat <b>${BUDGET} Punkte</b> für <b>${SLOTS} Spieler</b>.</span><span>Ein Spieler nach dem anderen ist dran. Ihr erhöht abwechselnd die Punkte – wer passt, überlässt ihn dem anderen. Wer anfängt, gibt mindestens 1 Punkt.</span><span>Aufstellung: 1 Torwart, 1 Abwehr, 1 Mittelfeld, 1 Sturm und 1 Joker. Braucht nur noch ein Team eine Position, bekommt es den nächsten Spieler zum festen Preis.</span><span>Die Stärke bleibt geheim. Am Ende bekommt jedes Team eine Note von 1 bis 10. Jeder übrige Punkt zählt +0,1 (höchstens +1).</span>`;
 return `<span><b>${BUDGET} Punkte</b> für <b>${SLOTS} Spieler</b>, Positionen egal. Ihr erhöht abwechselnd die Punkte – wer passt, überlässt den Spieler dem anderen.</span><span>${goalFor(k)}</span><span>Bei Gleichstand gewinnt das Team mit mehr Restbudget.</span>`}
function goalFor(k){return k==='red'?'Gesucht sind die <b>größten Raubeine</b>: Am Ende werden die Platzverweise der ganzen Karriere (Rot und Gelb-Rot) zusammengezählt.':k==='yel'?'Gesucht sind die <b>größten Gelb-Sünder</b>: Am Ende werden die Gelben Karten der ganzen Karriere zusammengezählt (Stand 2024).':k==='mw'?'Gesucht sind die <b>wertvollsten Spieler von heute</b>: Am Ende wird ihr Marktwert zusammengezählt – 1 Punkt entspricht etwa 1 Mio. € (Fanthron-Schätzung, Stand Dezember 2026).':'Gesucht sind die <b>teuersten Transfers</b>: Am Ende wird die höchste je gezahlte Ablöse zusammengezählt, in echten Mio. €. Vorsicht: Manche Stars haben nie Ablöse gekostet.'}
function renderT(v){const C0='Wer baut die bessere Mannschaft?';
 const k=KIND[T.kind]?T.kind:'team',st=STY[T.style]?T.style:'auction',Ck=crumb(C0+' › '+KIND[k].name);
 if(v==='xplay'&&G&&!G.done)return Ck+`<div id="xroot">${playHTML()}</div>`;
 if(v==='xend'&&G&&G.res)return Ck+endHTML();
 if(v==='xdplay'&&DR&&!DR.done){setTimeout(()=>{dBind();if(DR.phase==='race'||DR.phase==='type')dTick()},0);return Ck+`<div id="xroot">${dPlayHTML()}</div>`}
 if(v==='xdend'&&DR&&DR.res)return Ck+dEndHTML();
 if(v==='xpplay'&&PD&&!PD.done)return Ck+`<div id="xroot">${pPlayHTML()}</div>`;
 if(v==='xpend'&&PD&&PD.res)return Ck+pEndHTML();
 clearTimeout(aiT);dStop();pStop();
 if(v==='xset'){const dk=st==='draft';
  const rec=k==='team'?(dk?(T.dbest?` · Bestnote ${fmt(T.dbest)}`:''):(T.best?` · Bestnote ${fmt(T.best)}`:'')):((T.sbest||{})[k]?` · Rekord ${fmtV(k,T.sbest[k])}`:'');
  return Ck+`<h1>${KIND[k].ic} ${esc(KIND[k].name)}</h1>
  <div class="sec">Spielweise</div>
  <div class="prows xsty">${Object.keys(STY).map(x=>`<button class="prow" type="button" data-act="Xstyle" data-s="${x}" aria-pressed="${st===x}" style="--tacc:${st===x?'#f4c400':'var(--line)'}"><span class="ti xem">${STY[x].ic}</span><span><b>${STY[x].name}</b><small>${k==='team'&&x==='draft'?'Verein oder Land wird genannt – wer zuerst einen Spieler tippt, bekommt ihn':STY[x].sub}</small></span>${st===x?'<span class="xok">✓</span>':''}</button>`).join('')}</div>
  <div class="xinfo">${infoFor(k,st)}</div>
  <div class="sec">Zu zweit an einem Handy</div>
  <div class="xnames"><label class="sr" for="xn1">Name Spieler 1</label><input id="xn1" maxlength="16" placeholder="Spieler 1" value="${esc(T.names[0]||'')}"><label class="sr" for="xn2">Name Spieler 2</label><input id="xn2" maxlength="16" placeholder="Spieler 2" value="${esc(T.names[1]||'')}"></div>
  <button class="play" type="button" data-act="Xduo">Zu zweit spielen</button>
  <div class="sec">Allein</div><div class="prows"><button class="prow" type="button" data-act="Xsolo" style="--tacc:${ACC}"><span class="ti">${ICON.shirt}</span><span><b>Gegen den Computer</b><small>${dk?'Er greift nach ein paar Sekunden zu – du musst schneller sein':k==='team'?'Er entscheidet nach dem Ruf der Spieler – nicht nach ihrer echten Stärke':'Er entscheidet nach dem Ruf – nicht nach den echten Zahlen'}${rec}</small></span></button></div>
  <p class="note">Online gegen Freunde kommt nach dem Start der echten Seite.</p>`}
 const groups=[...new Set(Object.values(KIND).map(x=>x.grp))];
 return `<h1>Wer baut die bessere Mannschaft?</h1><p class="setq">Wähle ein Thema. Danach entscheidest du: Schnell-Draft oder Punkte-Duell.</p>
 ${groups.map(g=>`<div class="sec">${esc(g)}</div><div class="tiles">${Object.keys(KIND).filter(x=>KIND[x].grp===g).map(x=>tile({k:x,act:'Xtopic',em:KIND[x].ic,name:KIND[x].name,sub:KIND[x].sub,acc:x==='red'?'#d62828':x==='yel'?'#e0b000':x==='team'?'#0f7a5a':'#2b7a9e'})).join('')}</div>`).join('')}`}
function tAct(a,b){const k=KIND[T.kind]?T.kind:'team',st=STY[T.style]?T.style:'auction';
 if(a==='Xtopic'){T.kind=b.dataset.k;save(S);go({v:'xset'})}
 else if(a==='Xstyle'){T.style=b.dataset.s;save(S);go({v:'xset'})}
 else if(a==='Xsolo'||a==='Xduo'){let nm=['Du','Computer'],m='solo';
  if(a==='Xduo'){const n=[$('xn1').value.trim(),$('xn2').value.trim()];T.names=n;save(S);nm=[n[0]||'Spieler 1',n[1]||'Spieler 2'];m='duo'}
  if(st==='draft'&&k==='team'){dNew(m,nm);go({v:'xdplay'});return}
  if(st==='draft'){pNew(m,nm,k);go({v:'xpplay'});return}
  if(m==='solo'){G=G&&G.mode==='solo'&&G.kind===k?G:null}else G=null;newGame(m,nm,k);go({v:'xplay'});aiMove()}
 else if(a==='Xbid')bid(G.turn,+b.dataset.a);
 else if(a==='Xpass')pass(G.turn);
 else if(a==='Xtake')take(G.turn);
 else if(a==='Xagain'){newGame(G.mode,G.names,G.kind);go({v:'xplay'});aiMove()}
 else if(a==='Xdbuzz')dBuzz(+b.dataset.t);
 else if(a==='Xdnext'){DR.r++;if(DR.r>=DROUNDS)dFinish();else{dRound();dDraw()}}
 else if(a==='Xdagain'){dNew(DR.mode,DR.names);go({v:'xdplay'})}
 else if(a==='Xpbuzz')pBuzz(+b.dataset.t);
 else if(a==='Xptake')pTake(+b.dataset.i);
 else if(a==='Xpnext'){PD.r++;if(PD.r>=PROUNDS)pFinish();else{pRound();pDraw()}}
 else if(a==='Xpagain'){pNew(PD.mode,PD.names,PD.kind);go({v:'xpplay'})}
 else if(a==='Xmodes'){clearTimeout(aiT);dStop();pStop();go({v:'xhome'})}
 else if(a==='Xquit'){clearTimeout(aiT);dStop();pStop();go({v:'xset'})}
 else if(a==='Ximg')shareImg();
 else if(a==='Xcopy')copyText(b)
 else if(a==='Xrep'&&X.report){const v=NAV().v;
  if(v==='xdend')X.report({kind:'Wer baut die bessere Mannschaft? · Schnell-Draft',id:'draft',title:'Kader dieser Runde',text:DR.teams.flatMap(tm=>tm.filter(p=>!p.empty).map(p=>`${p.n} – ${p.sq} – Stärke ${p.s}`)).join('\n')+(DR.rej.length?'\nNicht erkannt: '+DR.rej.map(x=>`${x.g} (${x.sq})`).join(', '):''),src:'Eigene Kaderlisten der Fanthron-Redaktion'});
  else if(v==='xpend')X.report({kind:'Wer baut die bessere Mannschaft? · '+KIND[PD.kind].name+' (Draft)',id:PD.kind,title:'Spieler dieser Runde',text:PD.teams.flatMap(tm=>tm.map(p=>`${p.n} – ${fmtV(PD.kind,p.v)}`)).join('\n'),src:KIND[PD.kind].src});
  else if(isStat())X.report({kind:'Wer baut die bessere Mannschaft? · '+KIND[G.kind].name,id:G.kind,title:'Spieler dieser Runde',text:G.teams.flatMap(tm=>tm.map(p=>`${p.n} – ${fmtV(G.kind,p.v)}`)).join('\n'),src:KIND[G.kind].src});
  else X.report({kind:'Wer baut die bessere Mannschaft? · Spielerwerte',id:'team',title:'Spieler dieser Runde',text:G.teams.flatMap(tm=>tm.map(p=>`${p.n} (${p.p}) – Stärke ${p.s}`)).join('\n'),src:'Eigene Werte der Fanthron-Redaktion'})}}
function stopT(){clearTimeout(aiT);dStop();pStop()}
function tBack(){stopT();const v=NAV().v;go(v==='xhome'?{v:'home'}:v==='xset'?{v:'xhome'}:{v:'xset'})}

/* ---------- Teilen ---------- */
const topNote=()=>G.mode==='solo'?G.res[0].note:Math.max(...G.res.map(x=>x.note));
const beatT=()=>`${G.mode==='solo'?'Schlag meine':'Schlag die'} Note ${fmt(topNote())}!`;
const teamLine=t=>G.teams[t].map(p=>`${p.p} ${p.n}`).join(', ');
const isD=()=>NAV().v==='xdend'&&DR&&DR.res;
const isP=()=>NAV().v==='xpend'&&PD&&PD.res;
/* Für Rote Karten, Marktwert und Schnell-Draft: Teams als Liste statt Spielfeld */
function listData(){if(isP()){const k=PD.kind,r=PD.res;return{title:KIND[k].name+' · Draft',names:PD.names,win:PD.win,solo:PD.mode==='solo',score:r.map(x=>numV(x.sum)),unit:isCnt(k)?KIND[k].unit:k==='mw'?'Marktwert-Punkte':'Mio. € Ablöse',rows:PD.teams.map(tm=>tm.map(p=>[p.n,fmtV(k,p.v)])),foot:`${PROUNDS} Runden Schnell-Draft · ${PD.mode==='duo'?'Zu zweit':'Gegen den Computer'}`,beat:`Schlag meine ${fmtV(k,PD.mode==='solo'?r[0].sum:Math.max(r[0].sum,r[1].sum))}!`}}
 if(isD()){const r=DR.res;return{title:'Schnell-Draft',names:DR.names,win:DR.win,solo:DR.mode==='solo',score:r.map(x=>fmt(x.note)),unit:'von 10',rows:DR.teams.map(tm=>tm.map(p=>[p.empty?'—':p.n,p.empty?'leer':p.p+' · '+p.s])),foot:`${DROUNDS} Runden · ${DR.mode==='duo'?'Zu zweit':'Gegen den Computer'}`,beat:`Schlag meine Note ${fmt(DR.mode==='solo'?r[0].note:Math.max(r[0].note,r[1].note))}!`}}
 const k=G.kind,r=G.res;return{title:KIND[k].name,names:G.names,win:G.win,solo:G.mode==='solo',score:r.map(x=>numV(x.sum)),unit:isCnt(k)?KIND[k].unit:k==='mw'?'Marktwert-Punkte':'Mio. € Ablöse',rows:G.teams.map(tm=>tm.map(p=>[p.n,fmtV(k,p.v)])),foot:`${BUDGET} Punkte Budget · ${SLOTS} Spieler · ${G.mode==='duo'?'Zu zweit':'Gegen den Computer'}`,beat:`Schlag meine ${fmtV(k,G.mode==='solo'?r[0].sum:Math.max(r[0].sum,r[1].sum))}!`}}
async function copyText(b){if(isD()||isP()||isStat()){const d=listData();let t=`Fanthron · ${d.title}\n`;d.names.forEach((n,k)=>{t+=`${n}: ${d.score[k]} ${d.unit} (${d.rows[k].map(x=>x[0]).join(', ')})\n`});t+=`${d.foot}\n${d.beat} fanthron.de`;
  try{await navigator.clipboard.writeText(t);b.textContent='Kopiert!'}catch{b.textContent='Kopieren nicht möglich'}setTimeout(()=>b.textContent='Text kopieren',1800);return}
 const r=G.res;let t='Fanthron · Wer baut die bessere Mannschaft?\n';
 G.teams.forEach((_,k)=>{t+=`${G.names[k]}: ${fmt(r[k].note)}/10 (${teamLine(k)})\n`});
 t+=`${BUDGET} Punkte Budget · ${SLOTS} Spieler\n${beatT()} fanthron.de`;
 try{await navigator.clipboard.writeText(t);b.textContent='Kopiert!'}catch{b.textContent='Kopieren nicht möglich'}setTimeout(()=>b.textContent='Text kopieren',1800)}
async function makeListImage(){
 try{await document.fonts.load('900 80px Archivo');await document.fonts.load('600 40px Inter')}catch{}
 const d=listData(),W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 let g=c.createLinearGradient(0,0,0,H);{const k=window.FanthronLook?.g||['#0d2a19','#04110a'];g.addColorStop(0,k[0]);g.addColorStop(1,k[1])}c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle=ACC;c.fillRect(0,0,W,18);window.FanthronLook?.crown(c,W);
 c.font='900 64px Archivo, Impact, sans-serif';const a='FAN',b='THRON',wa=c.measureText(a).width,wb=c.measureText(b).width;
 c.textAlign='left';c.fillStyle='#fff';c.fillText(a,W/2-(wa+wb)/2,150);c.fillStyle='#f4ff5f';c.fillText(b,W/2-(wa+wb)/2+wa,150);
 c.textAlign='center';c.fillStyle='rgba(255,255,255,.75)';c.font='600 40px Inter, sans-serif';c.fillText('Wer baut die bessere Mannschaft? · '+d.title,W/2,215,980);
 const fit=(txt,wt,max,minS,w)=>{let s=max;do{c.font=`${wt} ${s}px Archivo, sans-serif`;s-=2}while(c.measureText(txt).width>w&&s>minS)};
 const head=d.win<0?'UNENTSCHIEDEN!':d.solo?(d.win===0?'DU SCHLÄGST DEN COMPUTER!':'DER COMPUTER GEWINNT'):`${d.names[d.win]} gewinnt!`.toUpperCase();
 c.fillStyle='#fff';fit(head,900,70,36,920);c.fillText(head,W/2,330);
 const top=380,bh=610;
 d.names.forEach((nm,k)=>{const y=top+k*(bh+30),win=d.win===k;
  rr(c,90,y,W-180,bh,32);c.fillStyle=win?'rgba(244,255,95,.12)':'rgba(255,255,255,.06)';c.fill();if(win){c.lineWidth=5;c.strokeStyle='#f4c400';c.stroke()}
  c.textAlign='left';c.fillStyle=TCOL[k];fit(nm,900,52,30,520);c.fillText(nm,140,y+90);
  c.textAlign='right';c.fillStyle='#f4ff5f';fit(d.score[k],900,100,50,300);c.fillText(d.score[k],W-140,y+98);
  c.fillStyle='rgba(255,255,255,.7)';c.font='600 30px Inter, sans-serif';c.fillText(d.unit,W-140,y+150);
  d.rows[k].forEach((row,i)=>{const ry=y+215+i*78;rr(c,130,ry-50,W-260,66,16);c.fillStyle='rgba(0,0,0,.35)';c.fill();
   c.textAlign='left';c.fillStyle='#fff';let fs=36;do{c.font=`700 ${fs}px Inter, sans-serif`;fs-=2}while(c.measureText(row[0]).width>520&&fs>20);c.fillText(row[0],160,ry-5);
   c.textAlign='right';c.fillStyle='#f4ff5f';c.font='800 32px Archivo, sans-serif';c.fillText(row[1],W-160,ry-5)})});
 c.textAlign='center';c.fillStyle='rgba(255,255,255,.8)';c.font='600 40px Inter, sans-serif';c.fillText(d.foot,W/2,1678,980);
 const ft=`${d.beat} fanthron.de`;let fs=50;do{c.font=`900 ${fs}px Archivo, sans-serif`;fs-=2}while(c.measureText(ft).width>820&&fs>24);const pw=c.measureText(ft).width+100;c.fillStyle='#f4c400';rr(c,W/2-pw/2,1710,pw,110,55);c.fill();c.fillStyle='#111';c.fillText(ft,W/2,1782);
 return cv}
async function makeTeamImage(){if(isD()||isP()||isStat())return makeListImage();
 try{await document.fonts.load('900 80px Archivo');await document.fonts.load('600 40px Inter')}catch{}
 const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 let g=c.createLinearGradient(0,0,0,H);{const k=window.FanthronLook?.g||['#0d2a19','#04110a'];g.addColorStop(0,k[0]);g.addColorStop(1,k[1])}c.fillStyle=g;c.fillRect(0,0,W,H);
 g=c.createRadialGradient(W/2,-200,50,W/2,-200,1300);g.addColorStop(0,'rgba(255,251,224,.35)');g.addColorStop(1,'rgba(255,251,224,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle=ACC;c.fillRect(0,0,W,18);window.FanthronLook?.crown(c,W);
 c.font='900 64px Archivo, Impact, sans-serif';const a='FAN',b='THRON',wa=c.measureText(a).width,wb=c.measureText(b).width;
 c.textAlign='left';c.fillStyle='#fff';c.fillText(a,W/2-(wa+wb)/2,150);c.fillStyle='#f4ff5f';c.fillText(b,W/2-(wa+wb)/2+wa,150);
 c.textAlign='center';c.fillStyle='rgba(255,255,255,.75)';c.font='600 40px Inter, sans-serif';c.fillText('Wer baut die bessere Mannschaft?',W/2,215);
 const fit=(txt,wt,max,minS,w)=>{let s=max;do{c.font=`${wt} ${s}px Archivo, sans-serif`;s-=2}while(c.measureText(txt).width>w&&s>minS)};
 const r=G.res,duo=true;
 const head=G.win<0?'UNENTSCHIEDEN!':G.mode==='solo'?(G.win===0?'DU SCHLÄGST DEN COMPUTER!':'DER COMPUTER GEWINNT'):`${G.names[G.win]} gewinnt!`.toUpperCase();
 c.fillStyle='#fff';fit(head,900,70,36,920);c.fillText(head,W/2,330);
 const top=380,bh=duo?610:1180;
 G.teams.forEach((tm,k)=>{const y=top+k*(bh+30),win=duo&&G.win===k;
  rr(c,90,y,W-180,bh,32);c.fillStyle=win?'rgba(244,255,95,.12)':'rgba(255,255,255,.06)';c.fill();if(win){c.lineWidth=5;c.strokeStyle='#f4c400';c.stroke()}
  c.textAlign='left';c.fillStyle='#fff';fit(G.names[k],900,52,30,560);c.fillText(G.names[k],140,y+90);
  c.textAlign='right';c.fillStyle='#f4ff5f';c.font=`900 ${duo?110:200}px Archivo, Impact, sans-serif`;c.fillText(fmt(r[k].note),W-140,y+(duo?120:210));
  if(!duo){c.textAlign='left';c.fillStyle='rgba(255,255,255,.75)';c.font='600 40px Inter, sans-serif';c.fillText('von 10',140,y+150)}
  const px=130,py=y+150,pw=W-260,ph=bh-180;c.save();rr(c,px,py,pw,ph,20);c.clip();
  for(let b=0;b<8;b++){c.fillStyle=b%2?'#1b6d38':'#1f7a3f';c.fillRect(px,py+b*ph/8,pw,ph/8+1)}
  c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=4;c.strokeRect(px+pw*.24,py+ph*.8,pw*.52,ph*.2+10);c.beginPath();c.arc(px+pw/2,py,pw*.15,0,Math.PI);c.stroke();c.restore();
  rr(c,px,py,pw,ph,20);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=3;c.stroke();
  Object.keys(SPOS).forEach(sl=>{const p=tm.find(x=>x.slot===sl);if(!p)return;const cx=px+pw*SPOS[sl][0]/100,cy=py+ph*SPOS[sl][1]/100;
   c.textAlign='center';let fs=30;do{c.font=`700 ${fs}px Inter, sans-serif`;fs-=2}while(c.measureText(p.n).width>250&&fs>18);
   const tw=Math.max(c.measureText(p.n).width,120)+36;rr(c,cx-tw/2,cy-34,tw,78,18);c.fillStyle='rgba(0,0,0,.6)';c.fill();
   c.fillStyle=PCOL[p.p];c.beginPath();c.arc(cx-tw/2+2,cy-34+2,14,0,Math.PI*2);c.fill();
   c.fillStyle='#fff';c.fillText(p.n,cx,cy);c.fillStyle='#f4ff5f';c.font='800 26px Archivo, sans-serif';c.fillText(`${p.p} · ${p.s}`,cx,cy+32)})});
 c.textAlign='center';c.fillStyle='rgba(255,255,255,.8)';c.font='600 40px Inter, sans-serif';c.fillText(`${BUDGET} Punkte Budget · ${SLOTS} Spieler · ${G.mode==='duo'?'Zu zweit':'Gegen den Computer'}`,W/2,1678);
 const ft=`${beatT()} fanthron.de`;let fs=50;do{c.font=`900 ${fs}px Archivo, sans-serif`;fs-=2}while(c.measureText(ft).width>820&&fs>24);const pw=c.measureText(ft).width+100;c.fillStyle='#f4c400';rr(c,W/2-pw/2,1710,pw,110,55);c.fill();c.fillStyle='#111';c.fillText(ft,W/2,1782);
 return cv}
async function shareImg(){const cv=await makeTeamImage();
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const file=blob&&new File([blob],'fanthron-team.png',{type:'image/png'});
 try{if(file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:`${isD()||isP()||isStat()?listData().beat:beatT()} Baust du ein besseres Team? fanthron.de`});return}}catch(e){if(e&&e.name==='AbortError')return}
 const url=cv.toDataURL('image/png');const d=document.createElement('div');d.className='sheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Ergebnisbild');
 d.innerHTML=`<div class="box"><img alt="Ergebnisbild: Wer baut die bessere Mannschaft?" src="${url}"><p>Lange drücken bzw. Rechtsklick, um das Bild zu speichern – dann in TikTok oder Instagram hochladen.</p><div class="acts"><button class="btn ghost" type="button" data-x>Schließen</button></div></div>`;
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.remove()});
 document.addEventListener('keydown',function k(e){if(e.key==='Escape'){d.remove();document.removeEventListener('keydown',k)}});
 document.body.appendChild(d);d.querySelector('[data-x]').focus()}

return {renderT,tAct,tBack,stopT,POOL,rate,basePrice};
};
