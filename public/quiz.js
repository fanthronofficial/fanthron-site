/* Fanthron – Quiz-Modus. Fragen oben in QSETS, Ablauf darunter.
   Wird von index.html mit FanthronQuiz({...}) gestartet. */
window.FanthronQuiz=function(X){
const {S,save,esc,go,crumb,tile,ICON,pad,rr,party,$,render}=X;const report=X.report||(()=>{});const NAV=X.nav;const LN=()=>X.learn&&X.learn();
/* ---------- Quiz: Fragen ----------
   [id, Stufe 1–3, Frage, 'richtig|falsch|falsch|falsch', Erklärung, Quelle]. Antworten werden beim Spielen gemischt. */
const QSETS={
 qcl:[
 ['cl01',1,'Welcher Verein hat die meisten Titel in der Champions League?','Real Madrid|AC Mailand|FC Bayern|FC Liverpool','Real Madrid hat 15 Titel (Stand nach dem Finale 2026), vor Milan mit 7.','UEFA.com, Champions-League-Siegerliste (Stand 30. Mai 2026)'],
 ['cl02',1,'Wer gewann 2013 das rein deutsche Finale in Wembley?','FC Bayern|Borussia Dortmund|FC Chelsea|FC Barcelona','Bayern schlug den BVB mit 2:1.','UEFA.com, Finale 2013'],
 ['cl03',2,'Wer schoss Bayern im Finale 2013 gegen den BVB in der 89. Minute zum Sieg?','Arjen Robben|Mario Mandžukić|Thomas Müller|Franck Ribéry','Robben traf zum 2:1, Mandžukić hatte das 1:0 erzielt.','UEFA.com, Finale 2013'],
 ['cl04',1,'Wer gewann 2012 das „Finale dahoam“ in München?','FC Chelsea|FC Bayern|Real Madrid|FC Barcelona','Chelsea gewann im Elfmeterschießen gegen Bayern.','UEFA.com, Finale 2012'],
 ['cl05',2,'Wie oft hat der FC Bayern die Champions League gewonnen?','6-mal|5-mal|4-mal|7-mal','1974, 1975, 1976, 2001, 2013 und 2020.','UEFA.com, Champions-League-Siegerliste'],
 ['cl06',2,'Wer gewann 1956 als erster Verein die Champions League?','Real Madrid|Benfica Lissabon|AC Mailand|Celtic Glasgow','Real gewann danach noch vier weitere Male in Folge. Die UEFA zählt alle Jahre seit 1956 zur Champions League.','UEFA.com, Champions-League-Siegerliste'],
 ['cl07',3,'Gegen welchen Verein gewann Real Madrid das erste Champions-League-Finale 1956?','Stade de Reims|AC Florenz|Eintracht Frankfurt|AC Mailand','4:3 in Paris.','Wikipedia „1956 European Cup final“'],
 ['cl08',2,'Wer drehte 1999 in Barcelona das Finale gegen Bayern mit zwei Toren in der Nachspielzeit?','Manchester United|Juventus Turin|FC Valencia|Real Madrid','Sheringham und Solskjær trafen zum 2:1.','UEFA.com, Finale 1999'],
 ['cl09',1,'Gegen wen gewann Borussia Dortmund 1997 das Champions-League-Finale?','Juventus Turin|Ajax Amsterdam|Manchester United|Real Madrid','3:1 im Münchner Olympiastadion.','UEFA.com, Finale 1997'],
 ['cl10',2,'Welcher Joker traf im Finale 1997 für den BVB kurz nach seiner Einwechslung per Lupfer zum 3:1?','Lars Ricken|Karl-Heinz Riedle|Andreas Möller|Stéphane Chapuisat','Riedle hatte vorher zweimal getroffen.','UEFA.com, Finale 1997'],
 ['cl11',2,'Gegen wen holte Liverpool 2005 in Istanbul ein 0:3 auf und gewann im Elfmeterschießen?','AC Mailand|Juventus Turin|Inter Mailand|FC Chelsea','Das „Wunder von Istanbul“.','UEFA.com, Finale 2005'],
 ['cl12',3,'Wer gewann als einziger Spieler die Champions League mit drei verschiedenen Vereinen?','Clarence Seedorf|Cristiano Ronaldo|Samuel Eto’o|Zlatan Ibrahimović','Ajax 1995, Real 1998, Milan 2003 und 2007.','UEFA.com, „Seedorf’s unique feat“; Wikipedia „List of footballers who won the UEFA Champions League with more than one club“'],
 ['cl13',2,'Welcher Trainer hat die meisten Titel in der Champions League?','Carlo Ancelotti|Pep Guardiola|Zinédine Zidane|Alex Ferguson','Fünf Titel: 2003 und 2007 mit Milan, 2014, 2022 und 2024 mit Real.','Wikipedia „List of European Cup and UEFA Champions League winning managers“'],
 ['cl14',1,'Wer ist Rekordtorschütze der Champions League?','Cristiano Ronaldo|Lionel Messi|Robert Lewandowski|Karim Benzema','140 Tore, vor Messi mit 129.','UEFA.com, All-time top scorers (Stand 9. Dezember 2026)'],
 ['cl15',2,'Real Madrid gewann die Champions League 2016, 2017 und 2018. Wer war Trainer?','Zinédine Zidane|Carlo Ancelotti|José Mourinho|Rafael Benítez','Drei Titel in Folge – das hatte seit Bayern in den 70ern niemand mehr geschafft.','UEFA.com, Champions-League-Siegerliste'],
 ['cl16',2,'Welcher Außenseiter gewann 2004 unter José Mourinho die Champions League?','FC Porto|AS Monaco|Deportivo La Coruña|Benfica Lissabon','3:0 im Finale gegen Monaco.','UEFA.com, Finale 2004'],
 ['cl17',3,'Welcher deutsche Verein verlor 1960 das Champions-League-Finale mit 3:7 gegen Real Madrid?','Eintracht Frankfurt|Hamburger SV|1. FC Köln|FC Schalke 04','Gespielt in Glasgow.','UEFA.com, Finale 1960'],
 ['cl18',2,'Wer köpfte Bayern im Finale 2020 gegen Paris Saint-Germain zum 1:0-Sieg?','Kingsley Coman|Robert Lewandowski|Serge Gnabry|Thomas Müller','Ausgerechnet Coman, der aus der PSG-Jugend kommt.','UEFA.com, Finale 2020'],
 ['cl19',1,'Wer gewann die Champions League 2026?','Paris Saint-Germain|FC Arsenal|FC Bayern|Real Madrid','PSG gewann das Finale im Elfmeterschießen gegen Arsenal.','UEFA.com, Finale 2026'],
 ['cl20',3,'Wer schoss den HSV 1983 im Finale gegen Juventus zum Champions-League-Titel?','Felix Magath|Horst Hrubesch|Manfred Kaltz|Kevin Keegan','1:0 in Athen per Fernschuss.','UEFA.com, Finale 1983'],
 ['cl21',2,'Wie oft hintereinander gewann Bayern in den 70ern die Champions League?','3-mal|2-mal|4-mal|5-mal','1974, 1975 und 1976.','UEFA.com, Champions-League-Siegerliste']],
 qde:[
 ['de01',1,'In welchem Jahr startete die Bundesliga?','1963|1954|1970|1949','Die erste Saison war 1963/64.','bundesliga.com, Geschichte der Bundesliga'],
 ['de02',1,'Welcher Verein ist deutscher Rekordmeister?','FC Bayern|Borussia Dortmund|1. FC Nürnberg|FC Schalke 04','35 Titel (Stand nach 2025/26).','Wikipedia „List of German football champions“'],
 ['de03',2,'Wer wurde 1964 der erste Meister der Bundesliga?','1. FC Köln|FC Bayern|Borussia Dortmund|1. FC Nürnberg','Bayern spielte damals noch gar nicht in der Bundesliga – erst ab 1965.','bundesliga.com, alle Meister'],
 ['de04',2,'Wie viele Tore schoss Gerd Müller in der Saison 1971/72 – fast 50 Jahre lang Rekord?','40|36|38|42','Erst Lewandowski übertraf ihn 2020/21 mit 41 Toren.','bundesliga.com, Torrekorde'],
 ['de05',1,'Welcher Verein wurde 2024 als erster ungeschlagen Bundesliga-Meister?','Bayer Leverkusen|FC Bayern|VfB Stuttgart|Borussia Dortmund','Leverkusens erster Meistertitel überhaupt.','bundesliga.com, Saison 2023/24'],
 ['de06',1,'Wer war 2024 Trainer des ungeschlagenen Meisters Leverkusen?','Xabi Alonso|Julian Nagelsmann|Sebastian Hoeneß|Thomas Tuchel','Alonso wechselte 2025 zu Real Madrid.','bundesliga.com, Saison 2023/24'],
 ['de07',2,'Wie viele Bundesliga-Tore schoss Gerd Müller insgesamt?','365|312|401|340','Bis heute Rekord, vor Lewandowski mit 312.','Wikipedia „List of Bundesliga top scorers“'],
 ['de08',3,'Welches Team verlor 1978 mit 0:12 gegen Gladbach – die höchste Niederlage der Bundesliga-Geschichte?','Borussia Dortmund|FC Schalke 04|Tasmania Berlin|1. FC Köln','Am letzten Spieltag 1977/78. Gladbach wurde trotzdem nur Zweiter – Köln hatte die bessere Tordifferenz.','bundesliga.com, Rekorde'],
 ['de09',3,'Welcher Verein gilt mit nur zwei Siegen in der Saison 1965/66 als schwächster Bundesligist aller Zeiten?','Tasmania Berlin|Hertha BSC|Tennis Borussia Berlin|SC Paderborn','Nur 8:60 Punkte (alte Zählung) und 15:108 Tore.','Wikipedia „1965–66 Bundesliga“ (Abschlusstabelle)'],
 ['de10',1,'Wer hat den DFB-Pokal am häufigsten gewonnen?','FC Bayern|Werder Bremen|FC Schalke 04|Eintracht Frankfurt','21 Siege (Stand nach dem Finale 2026).','Wikipedia „DFB-Pokal“'],
 ['de11',2,'Wo findet das DFB-Pokal-Finale seit 1985 jedes Jahr statt?','Berlin|München|Köln|Frankfurt','Im Olympiastadion.','dfb.de, Geschichte des DFB-Pokals'],
 ['de12',3,'Wer hat die meisten Bundesliga-Spiele bestritten?','Charly Körbel|Manfred Kaltz|Oliver Kahn|Thomas Müller','602 Spiele, alle für Eintracht Frankfurt.','bundesliga.com, Rekordspieler'],
 ['de13',2,'Welcher Verein wurde 2009 unter Felix Magath überraschend Meister?','VfL Wolfsburg|VfB Stuttgart|Werder Bremen|Hertha BSC','Mit dem Sturmduo Grafite und Džeko.','bundesliga.com, alle Meister'],
 ['de14',3,'Wer traf 2001 in der Nachspielzeit in Hamburg per Freistoß zur Bayern-Meisterschaft – während Schalke schon feierte?','Patrik Andersson|Stefan Effenberg|Giovane Élber|Mehmet Scholl','Indirekter Freistoß zum 1:1. Schalke wurde „Meister der Herzen“.','Wikipedia „Bundesliga 2000/01“'],
 ['de15',2,'Welcher Verein wurde 1998 als Aufsteiger direkt deutscher Meister?','1. FC Kaiserslautern|VfL Wolfsburg|Hertha BSC|1860 München','Trainer war Otto Rehhagel.','bundesliga.com, alle Meister'],
 ['de16',1,'Wie viele Vereine spielen in der Bundesliga?','18|16|20|22','Seit 1965 sind es 18 (1991/92 ausnahmsweise 20).','bundesliga.com'],
 ['de17',1,'Wie viele Punkte gibt es in der Bundesliga seit 1995/96 für einen Sieg?','3|2|4|1','Vorher gab es 2 Punkte.','bundesliga.com'],
 ['de18',3,'Welcher Torwart erzielte 1997 als erster Bundesliga-Keeper ein Tor aus dem Spiel heraus – im Revierderby?','Jens Lehmann|Oliver Kahn|Hans-Jörg Butt|Frank Rost','Lehmann köpfte für Schalke in Dortmund in der Nachspielzeit zum 2:2.','dfb.de, „Als Lehmann Schalke zum Ausgleich köpfte“'],
 ['de19',2,'Wer ist deutscher Rekordnationalspieler?','Lothar Matthäus|Miroslav Klose|Thomas Müller|Manuel Neuer','150 Länderspiele.','dfb.de, Rekordnationalspieler'],
 ['de20',2,'Wer ist Rekordtorschütze der deutschen Nationalmannschaft?','Miroslav Klose|Gerd Müller|Lukas Podolski|Rudi Völler','71 Tore, vor Gerd Müller mit 68.','dfb.de, Rekordtorschützen'],
 ['de21',2,'Wer hält den Rekord für die meisten Tore in einer Bundesliga-Saison?','Robert Lewandowski|Gerd Müller|Harry Kane|Pierre-Emerick Aubameyang','41 Tore in der Saison 2020/21, eins mehr als Gerd Müller 1971/72 (Stand Dezember 2026).','bundesliga.com, Bundesliga-Rekorde (abgerufen 11.12.2026)']],
 qwc:[
 ['wc01',1,'Wer wurde 2026 Weltmeister?','Spanien|Argentinien|Frankreich|Deutschland','1:0 nach Verlängerung im Finale gegen Argentinien.','FIFA.com, WM 2026'],
 ['wc02',1,'Wie oft wurde Deutschland Weltmeister?','4-mal|3-mal|5-mal|2-mal','1954, 1974, 1990 und 2014.','FIFA.com, alle Weltmeister'],
 ['wc03',1,'Welches Land hat die meisten WM-Titel?','Brasilien|Deutschland|Italien|Argentinien','Fünf Titel: 1958, 1962, 1970, 1994, 2002.','FIFA.com, alle Weltmeister'],
 ['wc04',2,'Wer schoss Deutschland im WM-Finale 2014 zum Titel?','Mario Götze|André Schürrle|Thomas Müller|Miroslav Klose','1:0 nach Verlängerung gegen Argentinien, Vorlage Schürrle.','FIFA.com, Finale 2014'],
 ['wc05',2,'Wie endete das WM-Halbfinale 2014 zwischen Brasilien und Deutschland?','1:7|0:5|1:6|2:7','In Belo Horizonte, Deutschland führte nach 29 Minuten 5:0.','FIFA.com, WM 2014'],
 ['wc06',2,'Gegen wen gewann Deutschland 1954 das „Wunder von Bern“?','Ungarn|Brasilien|Österreich|Uruguay','3:2 gegen den großen Favoriten.','FIFA.com, Finale 1954'],
 ['wc07',3,'Wer schoss im WM-Finale 1954 das Siegtor zum 3:2?','Helmut Rahn|Fritz Walter|Max Morlock|Ottmar Walter','„Rahn schießt – Tor!“','FIFA.com, Finale 1954'],
 ['wc08',2,'Wer ist seit der WM 2026 Rekordtorschütze bei WM-Endrunden?','Kylian Mbappé|Miroslav Klose|Lionel Messi|Ronaldo','22 Tore, vor Messi (21) und Klose (16).','Wikipedia „List of FIFA World Cup top goalscorers“ (Stand 19. Juli 2026)'],
 ['wc09',1,'Wer war Bundestrainer, als Deutschland 2014 Weltmeister wurde?','Joachim Löw|Jürgen Klinsmann|Hansi Flick|Rudi Völler','Löw war von 2006 bis 2021 Bundestrainer.','dfb.de'],
 ['wc10',2,'Wer gewann die WM 2006 in Deutschland?','Italien|Frankreich|Deutschland|Portugal','Im Elfmeterschießen gegen Frankreich.','FIFA.com, Finale 2006'],
 ['wc11',2,'Wer flog im WM-Finale 2006 nach einem Kopfstoß gegen Materazzi vom Platz?','Zinédine Zidane|Thierry Henry|Patrick Vieira|Franck Ribéry','Es war Zidanes letztes Spiel als Profi.','FIFA.com, Finale 2006'],
 ['wc12',1,'Wer gewann die WM 2022 in Katar?','Argentinien|Frankreich|Kroatien|Brasilien','Nach 3:3 im Elfmeterschießen gegen Frankreich.','FIFA.com, Finale 2022'],
 ['wc13',2,'Wer erzielte im WM-Finale 2022 einen Hattrick – und verlor trotzdem?','Kylian Mbappé|Lionel Messi|Olivier Giroud|Antoine Griezmann','Der zweite Hattrick in einem WM-Finale nach Geoff Hurst 1966.','FIFA.com, Finale 2022'],
 ['wc14',2,'Wie oft wurde Deutschland Europameister?','3-mal|2-mal|4-mal|1-mal','1972, 1980 und 1996.','UEFA.com, alle Europameister'],
 ['wc15',2,'Welches Land ist mit vier Titeln Rekord-Europameister?','Spanien|Deutschland|Italien|Frankreich','1964, 2008, 2012 und 2024.','UEFA.com, alle Europameister'],
 ['wc16',2,'Wer entschied das EM-Finale 1996 gegen Tschechien mit einem Golden Goal?','Oliver Bierhoff|Jürgen Klinsmann|Matthias Sammer|Andreas Möller','Bierhoff traf zum 1:1 und zum 2:1 in der Verlängerung.','UEFA.com, Finale 1996'],
 ['wc17',2,'Welcher deutsche Trainer führte Griechenland 2004 sensationell zum EM-Titel?','Otto Rehhagel|Berti Vogts|Jupp Heynckes|Felix Magath','1:0 im Finale gegen Gastgeber Portugal.','UEFA.com, Finale 2004'],
 ['wc18',3,'Welches Land wurde 1992 Europameister, obwohl es erst kurz vor dem Turnier für Jugoslawien nachgerückt war?','Dänemark|Schweden|Niederlande|Griechenland','2:0 im Finale gegen Deutschland.','UEFA.com, EM 1992'],
 ['wc19',2,'In welchem Land fand 1930 die erste Weltmeisterschaft statt?','Uruguay|Italien|Brasilien|Frankreich','Gastgeber Uruguay wurde auch Weltmeister.','FIFA.com, WM 1930'],
 ['wc20',1,'Wer gewann den Ballon d’Or 2026?','Harry Kane|Kylian Mbappé|Lamine Yamal|Ousmane Dembélé','Dembélé hatte 2025 gewonnen.','France Football / NBC Sports, 26. Oktober 2026'],
 ['wc21',1,'Wer hat die meisten Ballon-d’Or-Siege?','Lionel Messi|Cristiano Ronaldo|Michel Platini|Johan Cruyff','Acht Siege, Ronaldo hat fünf.','France Football, Liste der Sieger'],
 ['wc22',3,'Welcher Deutsche gewann als bisher letzter den Ballon d’Or?','Matthias Sammer|Lothar Matthäus|Karl-Heinz Rummenigge|Franz Beckenbauer','1996, nach dem EM-Titel mit Deutschland.','France Football, Liste der Sieger']],
 qfcb:[
 ['fcb01',1,'In welchem Jahr wurde der FC Bayern gegründet?','1900|1909|1896|1919','Am 27. Februar 1900.','fcbayern.com, Vereinsgeschichte'],
 ['fcb02',2,'Seit welchem Jahr spielt der FC Bayern in der Allianz Arena?','2005|2002|2006|2008','Vorher im Olympiastadion.','fcbayern.com, Allianz Arena'],
 ['fcb03',1,'Unter welchem Trainer gewann Bayern 2013 das erste Triple?','Jupp Heynckes|Pep Guardiola|Louis van Gaal|Ottmar Hitzfeld','Meister, Pokal und Champions League.','fcbayern.com, Vereinsgeschichte'],
 ['fcb04',2,'Unter welchem Trainer gewann Bayern 2020 das zweite Triple?','Hansi Flick|Niko Kovač|Julian Nagelsmann|Carlo Ancelotti','Flick hatte im November 2019 von Kovač übernommen.','fcbayern.com, Vereinsgeschichte'],
 ['fcb05',2,'Wie heißt das Maskottchen des FC Bayern?','Berni|Emma|Hennes|Fritzle','Emma ist beim BVB, Hennes in Köln, Fritzle in Stuttgart.','fcbayern.com, Berni'],
 ['fcb06',2,'Wer hat die meisten Pflichtspiele für den FC Bayern bestritten?','Thomas Müller|Sepp Maier|Oliver Kahn|Manuel Neuer','756 Spiele von 2008 bis 2025.','Wikipedia „List of FC Bayern Munich records and statistics“ (Stand nach 2025/26)'],
 ['fcb07',1,'Wer ist Rekordtorschütze des FC Bayern?','Gerd Müller|Robert Lewandowski|Karl-Heinz Rummenigge|Thomas Müller','Allein 365 Bundesliga-Tore für Bayern – bis heute Rekord.','fcbayern.com, „Gerd Müllers Karriere in Zahlen“'],
 ['fcb08',2,'Wie viele deutsche Meisterschaften gewann Bayern von 2013 bis 2023 in Folge?','11|9|10|12','Die Serie endete 2024 mit Leverkusens Titel.','bundesliga.com, alle Meister'],
 ['fcb09',3,'In welchem Jahr wurde Bayern zum ersten Mal deutscher Meister?','1932|1969|1955|1910','2:0 im Finale gegen Eintracht Frankfurt.','fcbayern.com, Vereinsgeschichte'],
 ['fcb10',2,'Wer wurde 1979 mit 27 Jahren Manager des FC Bayern?','Uli Hoeneß|Karl-Heinz Rummenigge|Franz Beckenbauer|Paul Breitner','Er beendete wegen einer Knieverletzung früh seine Karriere.','fcbayern.com, Uli Hoeneß'],
 ['fcb11',1,'Von welchem Verein kam Harry Kane 2023 zum FC Bayern?','Tottenham Hotspur|Manchester City|FC Arsenal|FC Chelsea','Die Ablöse lag laut Medienberichten bei rund 100 Millionen Euro.','fcbayern.com, Transfer Kane'],
 ['fcb12',2,'Gegen wen gewann der FC Bayern 2001 das Champions-League-Finale?','FC Valencia|Real Madrid|Manchester United|Juventus Turin','1:1 nach Verlängerung, 5:4 im Elfmeterschießen in Mailand.','Wikipedia „2001 UEFA Champions League final“'],
 ['fcb13',2,'Wie viele Elfmeter hielt Oliver Kahn im Elfmeterschießen des Finals 2001?','3|1|2|4','Damit sicherte er Bayern den Titel im San Siro.','Wikipedia „2001 UEFA Champions League final“'],
 ['fcb14',1,'Welcher Bayern-Spieler gewann 2026 den Ballon d’Or?','Harry Kane|Jamal Musiala|Manuel Neuer|Michael Olise','Zuletzt hatte 1981 mit Karl-Heinz Rummenigge ein Bayern-Spieler gewonnen.','France Football / UEFA.com, Ballon d’Or'],
 ['fcb15',3,'Wie oft hat der FC Bayern den DFB-Pokal gewonnen? (Stand 2026)','21|19|20|23','Rekord – zuletzt 2026.','dfb.de, DFB-Pokal-Sieger'],
 ['fcb16',3,'In welcher Stadt gewann Bayern 1932 das Finale um die erste deutsche Meisterschaft?','Nürnberg|München|Berlin|Frankfurt','2:0 gegen Eintracht Frankfurt.','fcbayern.com, Vereinsgeschichte'],
 ['fcb17',3,'An welchen Verein wurde Uli Hoeneß Ende 1978 ausgeliehen?','1. FC Nürnberg|TSV 1860 München|FC Augsburg|VfB Stuttgart','Wegen seiner Knieverletzung beendete er danach seine Karriere.','Wikipedia „Uli Hoeneß“'],
 ['fcb18',2,'Wie viele Titel gewann Thomas Müller mit dem FC Bayern?','33|25|29|37','Darunter 13 deutsche Meisterschaften.','fcbayern.com, Thomas Müller'],
 ['fcb19',3,'Wie viele Europapokal-Tore erzielte Gerd Müller für den FC Bayern?','66|48|57|72','In 74 Spielen.','fcbayern.com, „Gerd Müllers Karriere in Zahlen“']],
 qbvb:[
 ['bvb01',1,'In welchem Jahr wurde Borussia Dortmund gegründet?','1909|1900|1904|1919','Am 19. Dezember 1909.','bvb.de, Vereinsgeschichte'],
 ['bvb02',1,'Wie wird die Südtribüne im Dortmunder Stadion genannt?','Gelbe Wand|Schwarze Wand|Nordkurve|Westkurve','Sie gilt als größte Stehplatztribüne Europas.','bvb.de, Stadion'],
 ['bvb03',2,'Welcher Trainer gewann mit dem BVB 1997 die Champions League?','Ottmar Hitzfeld|Jürgen Klopp|Nevio Scala|Matthias Sammer','Hitzfeld gewann sie 2001 noch einmal mit Bayern.','UEFA.com, Finale 1997'],
 ['bvb04',1,'Welcher Trainer holte mit dem BVB 2012 das erste Double der Vereinsgeschichte?','Jürgen Klopp|Thomas Tuchel|Lucien Favre|Edin Terzić','Meister und Pokal, 5:2 im Finale gegen Bayern.','bvb.de, Vereinsgeschichte'],
 ['bvb05',3,'Welchen Europapokal gewann der BVB 1966 als erster deutscher Verein?','Europapokal der Pokalsieger|Champions League|UEFA-Pokal|Messestädte-Pokal','2:1 nach Verlängerung gegen Liverpool in Glasgow.','UEFA.com, Pokalsieger-Finale 1966'],
 ['bvb06',2,'Wie viele deutsche Meistertitel hat der BVB?','8|5|6|10','1956, 1957, 1963, 1995, 1996, 2002, 2011 und 2012.','Wikipedia „List of German football champions“'],
 ['bvb07',1,'Wie heißt das Dortmunder Stadion mit Sponsorennamen?','Signal Iduna Park|Veltins-Arena|Allianz Arena|Red Bull Arena','Der offizielle Name ist Westfalenstadion.','bvb.de, Stadion'],
 ['bvb08',1,'Wer ist der Gegner des BVB im großen Revierderby?','FC Schalke 04|Bayer Leverkusen|1. FC Köln|Borussia Mönchengladbach','Beide Vereine kommen aus dem Ruhrgebiet.','bvb.de, Revierderby'],
 ['bvb09',2,'Gegen wen verlor der BVB das Champions-League-Finale 2024 in Wembley?','Real Madrid|FC Bayern|Manchester City|Paris Saint-Germain','0:2 durch Tore von Carvajal und Vinícius.','UEFA.com, Finale 2024'],
 ['bvb10',2,'Welcher gebürtige Dortmunder spielte von 2012 bis 2024 für den BVB?','Marco Reus|Mats Hummels|Mario Götze|Roman Weidenfeller','Vorher spielte er in Gladbach.','bvb.de, Marco Reus'],
 ['bvb11',3,'In welchem Stadion spielte der BVB vor dem Bau des Westfalenstadions?','Stadion Rote Erde|Parkstadion|Glückauf-Kampfbahn|Ruhrstadion','Es steht direkt neben dem heutigen Stadion.','bvb.de, Stadion Rote Erde'],
 ['bvb12',2,'Wofür stehen die Buchstaben „BV“ in BVB?','Ballspielverein|Ballsportverein|Bürgerverein|Bergbauverein','Der volle Name: Ballspielverein Borussia 09 e. V. Dortmund.','bvb.de'],
 ['bvb13',1,'Wie heißt das Maskottchen von Borussia Dortmund?','Emma|Berni|Hennes|Attila','Eine Biene, benannt nach Lothar Emmerich.','bvb.de, Emma'],
 ['bvb14',3,'Welcher Trainer gewann mit dem BVB 1966 den Europapokal der Pokalsieger?','Willi Multhaup|Max Merkel|Branko Zebec|Udo Lattek','2:1 nach Verlängerung gegen den FC Liverpool in Glasgow.','Wikipedia „1966 European Cup Winners’ Cup final“'],
 ['bvb15',2,'Seit welchem Jahr spielt der BVB im Westfalenstadion?','1974|1966|1980|1988','Gebaut für die WM 1974, direkt neben dem Stadion Rote Erde.','Wikipedia „Westfalenstadion“'],
 ['bvb16',2,'Wie oft hat der BVB den DFB-Pokal gewonnen? (Stand 2026)','5|3|4|6','1965, 1989, 2012, 2017 und 2021.','Wikipedia „Borussia Dortmund“'],
 ['bvb17',2,'Welcher BVB-Spieler gewann 1996 den Ballon d’Or?','Matthias Sammer|Andreas Möller|Jürgen Kohler|Karl-Heinz Riedle','Im selben Jahr wurde er mit Deutschland Europameister.','France Football / UEFA.com, Ballon d’Or'],
 ['bvb18',3,'Gegen wen gewann der BVB 1997 den Weltpokal?','Cruzeiro Belo Horizonte|River Plate|Boca Juniors|FC São Paulo','2:0 in Tokio.','Wikipedia „1997 Intercontinental Cup“'],
 ['bvb19',1,'Von wann bis wann war Jürgen Klopp Trainer des BVB?','2008–2015|2006–2013|2010–2016|2008–2018','Danach ging er zum FC Liverpool.','Wikipedia „Jürgen Klopp“'],
 ['bvb20',3,'In welchem Jahr wurde der BVB zum ersten Mal deutscher Meister?','1956|1963|1948|1966','Ein Jahr später gelang die Titelverteidigung.','Wikipedia „Borussia Dortmund“']],
 qrma:[
 ['rm01',1,'Wie heißt das Stadion von Real Madrid?','Santiago Bernabéu|Camp Nou|Metropolitano|Mestalla','Benannt nach dem früheren Präsidenten.','realmadrid.com, Stadion'],
 ['rm02',2,'In welchem Jahr wurde Real Madrid gegründet?','1902|1899|1910|1920','Das „Real“ (königlich) kam erst 1920 dazu.','realmadrid.com, Geschichte'],
 ['rm03',1,'Wer ist Rekordtorschütze von Real Madrid?','Cristiano Ronaldo|Karim Benzema|Raúl|Alfredo Di Stéfano','450 Pflichtspieltore in neun Jahren.','realmadrid.com; GOAL „Real Madrid all-time top scorers“'],
 ['rm04',2,'Wie nannten die Fans Reals zehnten Champions-League-Titel 2014?','La Décima|La Novena|La Undécima|La Duodécima','Real hatte zwölf Jahre darauf gewartet.','UEFA.com, Finale 2014'],
 ['rm05',2,'Gegen wen gewann Real 2014 das Finale um „La Décima“?','Atlético Madrid|Juventus Turin|FC Liverpool|Borussia Dortmund','4:1 nach Verlängerung in Lissabon.','UEFA.com, Finale 2014'],
 ['rm06',3,'Wer köpfte Real im Finale 2014 in der Nachspielzeit zum 1:1?','Sergio Ramos|Cristiano Ronaldo|Gareth Bale|Karim Benzema','In der 93. Minute – danach siegte Real in der Verlängerung.','UEFA.com, Finale 2014'],
 ['rm07',1,'Von welchem Verein wechselte Toni Kroos 2014 zu Real Madrid?','FC Bayern|Bayer Leverkusen|Borussia Dortmund|FC Schalke 04','Mit Real gewann Kroos noch fünfmal die Champions League: 2016, 2017, 2018, 2022 und 2024.','realmadrid.com, Toni Kroos'],
 ['rm08',2,'Welcher Präsident holte ab 2000 die „Galácticos“ wie Figo, Zidane und Beckham?','Florentino Pérez|Ramón Calderón|Lorenzo Sanz|Santiago Bernabéu','Seit 2009 ist er erneut Präsident.','realmadrid.com, Präsidenten'],
 ['rm09',2,'Wie oft gewann Real ab 1956 die Champions League in Folge?','5|3|4|6','1956 bis 1960 – bis heute Rekord.','UEFA.com, Champions-League-Siegerliste'],
 ['rm10',1,'Von welchem Verein kam Kylian Mbappé 2024 zu Real?','Paris Saint-Germain|AS Monaco|FC Liverpool|FC Arsenal','Ablösefrei nach Vertragsende.','realmadrid.com, Mbappé'],
 ['rm11',1,'Wie heißt das Duell zwischen Real Madrid und dem FC Barcelona?','El Clásico|Derbi madrileño|Superclásico|Derby della Madonnina','Das Derbi madrileño ist Real gegen Atlético.','realmadrid.com'],
 ['rm12',1,'Wie oft hat Real Madrid die Champions League gewonnen? (Stand 2026)','15|13|11|17','Rekord – zuletzt 2024 gegen den BVB.','UEFA.com, Champions-League-Siegerliste'],
 ['rm13',2,'Welcher Real-Spieler beendete 2018 die Ballon-d’Or-Serie von Messi und Ronaldo?','Luka Modrić|Sergio Ramos|Toni Kroos|Karim Benzema','Von 2008 bis 2017 hatten nur die beiden gewonnen.','France Football / UEFA.com, Ballon d’Or'],
 ['rm14',2,'Welcher Real-Stürmer gewann 2022 den Ballon d’Or?','Karim Benzema|Vinícius Júnior|Cristiano Ronaldo|Gareth Bale','Erster Franzose seit Zinédine Zidane 1998.','France Football / UEFA.com, Ballon d’Or'],
 ['rm15',3,'Wer trainierte Real bei den ersten Champions-League-Titeln 1956 und 1957?','José Villalonga|Miguel Muñoz|Santiago Bernabéu|Helenio Herrera','Bernabéu war Präsident, das Stadion trägt seinen Namen.','UEFA.com, Champions-League-Geschichte'],
 ['rm16',2,'Gegen welchen deutschen Verein gewann Real 2002 das Finale in Glasgow?','Bayer Leverkusen|FC Bayern|Borussia Dortmund|FC Schalke 04','2:1 – mit Zidanes berühmtem Volleytor.','RSSSF, Champions-League-Finals'],
 ['rm17',3,'Gegen wen gewann Real 1998 nach 32 Jahren wieder die Champions League?','Juventus Turin|AC Mailand|Borussia Dortmund|FC Valencia','1:0 in Amsterdam.','RSSSF, Champions-League-Finals'],
 ['rm18',2,'Gegen wen gewann Real das Champions-League-Finale 2022 in Paris?','FC Liverpool|Manchester City|FC Chelsea|Juventus Turin','1:0 durch Vinícius Júnior.','RSSSF, Champions-League-Finals'],
 ['rm19',2,'Wie gewann Real 2016 das Finale in Mailand gegen Atlético Madrid?','Im Elfmeterschießen|In der Verlängerung|2:0 nach 90 Minuten|Durch ein Golden Goal','Nach 1:1 hieß es 5:3 im Elfmeterschießen.','RSSSF, Champions-League-Finals']],
 qbar:[
 ['fb01',1,'Wie heißt das Stadion des FC Barcelona?','Camp Nou|Santiago Bernabéu|Mestalla|San Mamés','Heute mit Sponsor: Spotify Camp Nou.','fcbarcelona.com, Stadion'],
 ['fb02',3,'Welcher Schweizer gründete 1899 den FC Barcelona?','Joan Gamper|Ladislao Kubala|Josep Sunyol|Ottmar Hitzfeld','Eigentlich Hans Gamper aus Winterthur.','fcbarcelona.com, Geschichte'],
 ['fb03',1,'Wie lautet das Motto des FC Barcelona?','Més que un club|Hala Madrid|You’ll Never Walk Alone|Mia san mia','Katalanisch für „Mehr als ein Verein“.','fcbarcelona.com'],
 ['fb04',3,'Wie viele Pflichtspieltore erzielte Lionel Messi für Barça?','672|612|701|554','In 778 Spielen von 2004 bis 2021.','fcbarcelona.com, Messi'],
 ['fb05',1,'Unter welchem Trainer gewann Barça 2009 alle sechs möglichen Titel?','Pep Guardiola|Frank Rijkaard|Luis Enrique|Tito Vilanova','Guardiolas erste Saison als Profitrainer.','fcbarcelona.com, Geschichte'],
 ['fb06',3,'Wer schoss Barça 1992 im Wembley-Finale gegen Sampdoria per Freistoß zum ersten Champions-League-Titel?','Ronald Koeman|Hristo Stoichkov|Michael Laudrup|Pep Guardiola','1:0 in der Verlängerung.','UEFA.com, Finale 1992'],
 ['fb07',2,'Wer trainierte das „Dream Team“, das 1992 Barças ersten Champions-League-Titel holte?','Johan Cruyff|Louis van Gaal|Bobby Robson|Terry Venables','Cruyff hatte vorher schon als Spieler bei Barça gespielt.','fcbarcelona.com, Cruyff'],
 ['fb08',1,'Wie heißt Barças berühmte Nachwuchsakademie?','La Masia|La Fábrica|La Cantera Blanca|Clairefontaine','La Fábrica ist Reals Akademie, Clairefontaine die französische.','fcbarcelona.com, La Masia'],
 ['fb09',1,'Welcher deutsche Trainer übernahm 2024 den FC Barcelona?','Hansi Flick|Jürgen Klopp|Thomas Tuchel|Julian Nagelsmann','Vorher war er Bundestrainer.','fcbarcelona.com, Hansi Flick'],
 ['fb10',2,'Von welchem Verein kam Marc-André ter Stegen 2014 zu Barça?','Borussia Mönchengladbach|Bayer Leverkusen|1. FC Köln|FC Schalke 04','Er ist ein Gladbacher Eigengewächs.','fcbarcelona.com, ter Stegen'],
 ['fb11',2,'Wie viele Titel in der Champions League hat Barça?','5|3|4|7','1992, 2006, 2009, 2011 und 2015.','UEFA.com, Champions-League-Siegerliste'],
 ['fb12',1,'Welches Barça-Talent wurde 2024 mit 17 Jahren Europameister?','Lamine Yamal|Pedri|Gavi|Ansu Fati','Er wurde am Tag vor dem Finale 17.','UEFA.com, EM 2024'],
 ['fb13',2,'Gegen wen gewann Barça 2006 das Champions-League-Finale in Paris?','FC Arsenal|AC Mailand|Manchester United|Juventus Turin','2:1 nach 0:1-Rückstand.','RSSSF, Champions-League-Finals'],
 ['fb14',2,'Gegen welchen Verein gewann Barça die Champions-League-Finals 2009 und 2011?','Manchester United|FC Chelsea|FC Arsenal|FC Liverpool','2:0 in Rom und 3:1 in London.','RSSSF, Champions-League-Finals'],
 ['fb15',2,'Gegen wen gewann Barça 2015 in Berlin seinen bisher letzten Champions-League-Titel? (Stand 2026)','Juventus Turin|FC Bayern|Atlético Madrid|Paris Saint-Germain','3:1 im Berliner Olympiastadion.','RSSSF, Champions-League-Finals'],
 ['fb16',3,'Welcher Barça-Spieler gewann 1994 den Ballon d’Or?','Hristo Stoichkov|Romário|Michael Laudrup|Ronald Koeman','Der Bulgare spielte in Cruyffs „Dream Team“.','France Football / UEFA.com, Ballon d’Or'],
 ['fb17',2,'Welcher Brasilianer gewann 2005 als Barça-Spieler den Ballon d’Or?','Ronaldinho|Rivaldo|Ronaldo|Neymar','Ein Jahr später gewann Barça die Champions League.','France Football / UEFA.com, Ballon d’Or'],
 ['fb18',3,'Welcher Barça-Spieler gewann 1999 den Ballon d’Or?','Rivaldo|Luís Figo|Patrick Kluivert|Ronaldinho','Figo gewann ihn ein Jahr später – da schon bei Real.','France Football / UEFA.com, Ballon d’Or'],
 ['fb19',3,'Wie viele Titel gewann Barça unter Pep Guardiola (2008–2012)?','14|9|11|17','Darunter zweimal die Champions League.','fcbarcelona.com, Pep Guardiola'],
 ['fb20',3,'Wie oft ist der FC Barcelona spanischer Meister? (Stand 2026)','29|26|27|33','Zuletzt 2025 und 2026.','Wikipedia „List of Spanish football champions“']],
 qs04:[ // FC Schalke 04
 ['s0401',1,'In welchem Jahr wurde der FC Schalke 04 gegründet?','1904|1900|1909|1924','Am 4. Mai 1904. Die 04 im Namen erinnert daran.','Wikipedia, FC Schalke 04 / bundesliga.com, 10 Dinge über Schalke'],
 ['s0402',1,'Wie heißt das Stadion von Schalke 04 mit Sponsorennamen?','Veltins-Arena|Signal Iduna Park|BayArena|MHPArena','Eröffnet im Sommer 2001, damals als Arena AufSchalke.','Wikipedia, FC Schalke 04 / schalke04.de, Meilensteine'],
 ['s0403',1,'Schalkes Spieler heißen „die Knappen“. Was ist ein Knappe?','Ein Bergmann|Ein Schmied|Ein Fischer|Ein Müller','Viele Spieler und Fans arbeiteten früher in den Zechen.','bundesliga.com, 10 Dinge über Schalke / Wikipedia (engl.), FC Schalke 04'],
 ['s0404',1,'Welche Vereinsfarben hat Schalke 04?','Blau und Weiß|Rot und Weiß|Schwarz und Gelb|Grün und Weiß','Bis 1924 spielte der Verein in Rot und Gelb.','bundesliga.com, 10 Dinge über Schalke / Wikipedia, FC Schalke 04'],
 ['s0405',1,'Wie heißt das Maskottchen von Schalke 04?','Erwin|Hennes|Jünter|Fritzle','Ein Knappe, also ein Bergmann, und kein Tier.','Stuttgarter Zeitung, Maskottchen / bundesliga.com, Erwin'],
 ['s0406',1,'In welchem Jahr wurde Schalke zum „Meister der Herzen“?','2001|1997|2005|2010','Bayern traf in Hamburg in der Nachspielzeit zum 1:1 und nahm Schalke den Titel weg.','dfb.de, Meister der Herzen / Wikipedia, FC Schalke 04'],
 ['s0407',2,'Wie viele deutsche Meistertitel hat Schalke 04?','7|5|6|8','1934, 1935, 1937, 1939, 1940, 1942 und 1958.','Wikipedia, FC Schalke 04 / bundesliga.com, 10 Dinge über Schalke'],
 ['s0408',2,'In welchem Jahr wurde Schalke zum letzten Mal deutscher Meister?','1958|1942|1972|1965','3:0 im Finale gegen den Hamburger SV.','schalke04.de, Meilensteine / Wikipedia, FC Schalke 04'],
 ['s0409',2,'Unter welchem Trainer gewann Schalke 1997 den UEFA-Pokal?','Huub Stevens|Jörg Berger|Ralf Rangnick|Felix Magath','Die Mannschaft ist bis heute als „Eurofighter“ bekannt.','dfb.de Datencenter, Finale 1997 / sport1.de, Stevens'],
 ['s0410',2,'Gegen wen gewann Schalke 1997 das UEFA-Pokal-Finale?','Inter Mailand|AC Mailand|Juventus Turin|AS Monaco','Im Elfmeterschießen in Mailand, 4:1.','UEFA.com, UEFA-Pokal 1996/97 / schalke04.de, Meilensteine'],
 ['s0411',2,'Wen besiegte Schalke 2011 im DFB-Pokal-Finale mit 5:0?','MSV Duisburg|FC Bayern|Bayer Leverkusen|Werder Bremen','Es war Schalkes fünfter Pokalsieg.','dfb.de, alle Pokalsieger / schalke04.de, Meilensteine'],
 ['s0412',2,'In welchem Stadion spielte Schalke von 1973 bis 2001?','Parkstadion|Glückauf-Kampfbahn|Ruhrstadion|Stadion Rote Erde','Gebaut wurde es für die WM 1974.','Wikipedia, FC Schalke 04 / schalke04.de, Meilensteine'],
 ['s0413',2,'Von welchem Verein kam Raúl 2010 zu Schalke 04?','Real Madrid|Atlético Madrid|FC Barcelona|FC Valencia','Mit Schalke gewann er 2011 den DFB-Pokal.','bundesliga.com, Raúl / UEFA.com, Raúl zu Schalke'],
 ['s0414',2,'Wer schoss die meisten Bundesliga-Tore für Schalke 04?','Klaus Fischer|Klaas-Jan Huntelaar|Ebbe Sand|Raúl','182 Tore. Berühmt war er für seine Fallrückzieher.','bundesliga.com, 10 Dinge über Schalke / Wikipedia (engl.), Klaus Fischer'],
 ['s0415',2,'Wie heißt der berühmte Kurzpass-Stil der alten Schalker Meistermannschaft?','Schalker Kreisel|Schalker Walze|Schalker Karussell|Schalker Riegel','Benannt nach dem Spielzeug, weil der Ball ständig kreiste.','Wikipedia (engl.), FC Schalke 04 / schalke04.de, Meilensteine'],
 ['s0416',3,'Unter welchem Namen wurde Schalke 1904 gegründet?','Westfalia Schalke|Borussia Schalke|Germania Gelsenkirchen|Union Schalke','Schalke 04 heißt der Verein erst seit 1924.','schalke04.de, Meilensteine / Wikipedia, FC Schalke 04'],
 ['s0417',3,'Wer verwandelte 1997 im UEFA-Pokal-Finale den entscheidenden Elfmeter für Schalke?','Marc Wilmots|Olaf Thon|Ingo Anderbrügge|Martin Max','Alle vier Schalker Schützen trafen, Wilmots als Letzter.','dfb.de Datencenter, Finale 1997 / Wikipedia, FC Schalke 04'],
 ['s0418',3,'Gegen wen gewann Schalke 1958 das Finale um die deutsche Meisterschaft?','Hamburger SV|1. FC Nürnberg|Borussia Dortmund|1. FC Köln','3:0. Es ist bis heute Schalkes letzter Meistertitel.','schalke04.de, Meilensteine / Wikipedia (engl.), Deutsche Meisterschaft 1958'],
 ['s0419',3,'Mit welchem Ergebnis gewann Schalke 2011 im Champions-League-Viertelfinale bei Inter Mailand?','5:2|3:1|2:0|4:3','Im Halbfinale war dann gegen Manchester United Schluss.','sport1.de, Wunder von Mailand / Wikipedia (engl.), Champions League 2010/11'],
 ['s0420',3,'Wie hieß Schalkes Stadion vor dem Umzug ins Parkstadion?','Glückauf-Kampfbahn|Stadion Rote Erde|Stadion am Zoo|Grugastadion','Eröffnet 1928.','Wikipedia, FC Schalke 04 / schalke04.de, Meilensteine'],
 ],
 qsge:[ // Eintracht Frankfurt
 ['sge01',1,'In welchem Jahr wurde Eintracht Frankfurt gegründet?','1899|1904|1909|1920','Am 8. März 1899 entstand der Vorgängerverein Frankfurter FC Victoria.','Wikipedia, Eintracht Frankfurt / eintracht.de, 125 Jahre'],
 ['sge02',1,'Welches Tier ist Attila, das lebende Maskottchen der Eintracht?','Steinadler|Falke|Uhu|Weißkopfseeadler','Vor Heimspielen dreht er oft eine Runde im Stadion.','Stuttgarter Zeitung, Maskottchen / Wikipedia, Eintracht Frankfurt'],
 ['sge03',1,'Gegen wen gewann Frankfurt 2022 das Finale der Europa League?','Glasgow Rangers|FC Barcelona|West Ham United|FC Sevilla','1:1 nach Verlängerung, 5:4 im Elfmeterschießen.','UEFA.com, Finale 2022 / Wikipedia, Eintracht Frankfurt'],
 ['sge04',1,'Wie heißt das Frankfurter Stadion mit Sponsorennamen?','Deutsche Bank Park|Allianz Arena|Volkswagen Arena|Mewa Arena','So heißt es seit 2020.','hessenschau.de, Waldstadion / Wikipedia, Eintracht Frankfurt'],
 ['sge05',1,'Gegen wen gewann Frankfurt 2018 das DFB-Pokal-Finale mit 3:1?','FC Bayern|Borussia Dortmund|RB Leipzig|FC Schalke 04','Es war der erste Titel seit 30 Jahren.','dfb.de, alle Pokalsieger / eintracht.de, Titel und Rekorde'],
 ['sge06',1,'Welcher Frankfurter Torwart hielt 2022 im Elfmeterschießen des Europa-League-Finals gegen Aaron Ramsey?','Kevin Trapp|Lukas Hrádecký|Frederik Rønnow|Oka Nikolov','Danach verwandelte Borré den entscheidenden Elfmeter.','UEFA.com, Finale 2022 / hessenschau.de, Finale 2022'],
 ['sge07',2,'Unter welchem Trainer gewann Frankfurt 2022 die Europa League?','Oliver Glasner|Adi Hütter|Niko Kovač|Dino Toppmöller','Die Eintracht verlor im ganzen Wettbewerb kein Spiel.','bundesliga.com, Vereinsporträt Frankfurt / UEFA.com, Finale 2022'],
 ['sge08',2,'Welcher Trainer gewann mit Frankfurt 2018 den DFB-Pokal?','Niko Kovač|Adi Hütter|Armin Veh|Thomas Schaaf','Danach wechselte er zum Finalgegner FC Bayern.','bundesliga.com, Vereinsporträt Frankfurt / dfb.de, Pokalfinale 2018'],
 ['sge09',2,'In welchem Jahr wurde Eintracht Frankfurt deutscher Meister?','1959|1954|1966|1974','Es ist bis heute der einzige Meistertitel des Vereins.','eintracht.de, Titel und Rekorde / Wikipedia, Eintracht Frankfurt'],
 ['sge10',2,'Welcher Frankfurter hat die meisten Bundesliga-Spiele aller Zeiten?','Karl-Heinz „Charly“ Körbel|Jürgen Grabowski|Bernd Hölzenbein|Alexander Meier','Er spielte von 1972 bis 1991 nur für die Eintracht.','eintracht.de, Titel und Rekorde / bundesliga.com, Vereinsporträt Frankfurt'],
 ['sge11',2,'Gegen welchen Bundesligisten gewann Frankfurt 1980 das UEFA-Pokal-Finale?','Borussia Mönchengladbach|1. FC Köln|VfB Stuttgart|Hamburger SV','2:3 und 1:0. Das Auswärtstor entschied.','eintracht.de, Titel und Rekorde / Wikipedia, Eintracht Frankfurt'],
 ['sge12',2,'Wie wird das Frankfurter Stadion traditionell genannt?','Waldstadion|Parkstadion|Mainstadion|Riederwaldstadion','Es liegt im Frankfurter Stadtwald.','hessenschau.de, Waldstadion / Wikipedia, Eintracht Frankfurt'],
 ['sge13',2,'Welchen Verein warf Frankfurt 2022 im Viertelfinale der Europa League mit einem 3:2 auswärts raus?','FC Barcelona|Real Betis|West Ham United|Atlético Madrid','Kostić traf im Camp Nou doppelt.','UEFA.com, Barcelona – Frankfurt / ESPN, Barcelona – Frankfurt'],
 ['sge14',2,'Wer schoss 2020/21 mit 28 Bundesliga-Toren einen Frankfurter Vereinsrekord?','André Silva|Luka Jović|Sébastien Haller|Anthony Yeboah','Der alte Rekord von Bernd Hölzenbein stand bei 26.','eintracht.de, André Silva / Wikipedia (engl.), Rekorde Eintracht'],
 ['sge15',2,'Wer verwandelte 2022 im Finale der Europa League den entscheidenden Elfmeter für Frankfurt?','Rafael Borré|Filip Kostić|Daichi Kamada|Ajdin Hrustić','Er hatte auch schon das 1:1 geschossen.','hessenschau.de, Finale 2022 / UEFA.com, Finale 2022'],
 ['sge16',3,'Gegen wen gewann Frankfurt 1959 das Finale um die deutsche Meisterschaft?','Kickers Offenbach|1. FC Köln|Hamburger SV|1. FC Nürnberg','5:3 nach Verlängerung in Berlin, gegen den Nachbarn.','eintracht.de, Titel und Rekorde / Wikipedia, Eintracht Frankfurt'],
 ['sge17',3,'Wie viele Bundesliga-Spiele machte Karl-Heinz Körbel?','602|581|568|632','Rekord, alle für Eintracht Frankfurt.','eintracht.de, Titel und Rekorde / Wikipedia, Eintracht Frankfurt'],
 ['sge18',3,'Wer schoss 1980 im Rückspiel des UEFA-Pokal-Finals das 1:0 für Frankfurt?','Fred Schaub|Bernd Hölzenbein|Cha Bum-kun|Bernd Nickel','In der 81. Minute gegen Gladbach.','eintracht.de, Titel und Rekorde / Wikipedia, Eintracht Frankfurt'],
 ['sge19',3,'Wer schoss Frankfurt 1988 mit einem Freistoß zum DFB-Pokal-Sieg gegen Bochum?','Lajos Détári|Uwe Bein|Andreas Möller|Jørn Andersen','1:0 in der 81. Minute.','eintracht.de, Titel und Rekorde / dfb.de Datencenter, Pokalfinale 1988'],
 ['sge20',3,'Wer schoss die meisten Bundesliga-Tore für Eintracht Frankfurt?','Bernd Hölzenbein|Alexander Meier|Anthony Yeboah|Jürgen Grabowski','160 Tore.','eintracht.de, Titel und Rekorde / bundesliga.com, Vereinsporträt Frankfurt'],
 ],
 qkoe:[ // 1. FC Köln
 ['koe01',1,'In welchem Jahr wurde der 1. FC Köln gegründet?','1948|1901|1919|1963','Am 13. Februar 1948.','fc.de, Historie / Wikipedia, 1. FC Köln'],
 ['koe02',1,'Welches Tier ist Hennes, das Maskottchen des 1. FC Köln?','Geißbock|Esel|Schafbock|Hirsch','Er lebt im Kölner Zoo.','fc.de, Hennes / bundesliga.com, Köln und der Dom'],
 ['koe03',1,'Wie heißt das Kölner Stadion mit Sponsorennamen?','RheinEnergieStadion|BayArena|Merkur Spiel-Arena|ista-Borussia-Park','Viele Fans sagen weiter Müngersdorfer Stadion.','Wikipedia (engl.), 1. FC Köln / bundesliga.com, Köln und der Dom'],
 ['koe04',1,'Welches Bauwerk ist im Wappen des 1. FC Köln zu sehen?','Kölner Dom|Hohenzollernbrücke|Kölner Rathaus|Severinstorburg','Dazu der Geißbock.','FIFA.com, 70 Jahre 1. FC Köln / bundesliga.com, Köln und der Dom'],
 ['koe05',1,'Welcher Weltmeister von 2014 kam aus der Jugend des 1. FC Köln?','Lukas Podolski|Thomas Müller|Mario Götze|Bastian Schweinsteiger','Mit zehn Jahren kam er zum FC, 2003 folgte das Bundesliga-Debüt.','bundesliga.com, Podolski / sport1.de, Podolskis Abschied'],
 ['koe06',1,'Wie heißt die Hymne des 1. FC Köln?','Mer stonn zo dir, FC Kölle|You’ll Never Walk Alone|Stern des Südens|Blau und Weiß, wie lieb ich dich','Die Melodie stammt vom schottischen Lied „Loch Lomond“.','bundesliga.com, Köln und der Dom / fotoeins.com, FC-Hymne'],
 ['koe07',2,'Nach wem ist der Geißbock Hennes benannt?','Hennes Weisweiler|Hans Schäfer|Franz Kremer|Hennes Löhr','Weisweiler war 1950 Spielertrainer in Köln.','fc.de, Hennes / FIFA.com, 70 Jahre 1. FC Köln'],
 ['koe08',2,'In welchem Jahr wurde der 1. FC Köln erster Meister der Bundesliga-Geschichte?','1964|1963|1965|1967','Gleich in der ersten Bundesliga-Saison 1963/64.','FIFA.com, 70 Jahre 1. FC Köln / Wikipedia, 1. FC Köln'],
 ['koe09',2,'Wie viele deutsche Meistertitel hat der 1. FC Köln?','3|2|4|5','1962, 1964 und 1978.','FIFA.com, 70 Jahre 1. FC Köln / Wikipedia, 1. FC Köln'],
 ['koe10',2,'In welchem Jahr gewann der 1. FC Köln das Double?','1978|1964|1968|1983','Meisterschaft und DFB-Pokal in einer Saison.','fc.de, Historie / dfb.de, Saison 1977/78'],
 ['koe11',2,'Welcher Trainer holte mit dem 1. FC Köln 1978 das Double?','Hennes Weisweiler|Rinus Michels|Udo Lattek|Christoph Daum','Vorher war er mit Gladbach dreimal Meister geworden.','FIFA.com, 70 Jahre 1. FC Köln / Wikipedia, 1. FC Köln'],
 ['koe12',2,'Wie oft hat der 1. FC Köln den DFB-Pokal gewonnen? (Stand 2026)','4|2|3|5','1968, 1977, 1978 und 1983.','dfb.de, alle Pokalsieger / FIFA.com, 70 Jahre 1. FC Köln'],
 ['koe13',2,'Gegen wen verlor der 1. FC Köln 1986 das UEFA-Pokal-Finale?','Real Madrid|FC Barcelona|Inter Mailand|FC Liverpool','1:5 in Madrid, 2:0 in Berlin.','UEFA.com, UEFA-Pokal 1985/86 / Wikipedia, 1. FC Köln'],
 ['koe14',2,'Wodurch schied der 1. FC Köln 1965 nach drei Unentschieden gegen Liverpool aus?','Münzwurf|Elfmeterschießen|Auswärtstorregel|Losziehung aus der Trommel','Es war ein Viertelfinale der Champions League. Der erste Wurf musste sogar wiederholt werden.','liverpoolfc.com, Münzwurf 1965 / Wikipedia (engl.), 1. FC Köln'],
 ['koe15',2,'Wie viele Tore schoss Dieter Müller 1977 in einem Bundesliga-Spiel gegen Werder Bremen?','6|4|5|7','Beim 7:2. Das ist bis heute Rekord.','bundesliga.com, Dieter Müller / dfb.de, Saison 1977/78'],
 ['koe16',3,'Wer schoss 1983 das Siegtor für Köln im DFB-Pokal-Finale?','Pierre Littbarski|Klaus Allofs|Klaus Fischer|Stephan Engels','1:0 in der 68. Minute.','dfb.de Datencenter, Pokalfinale 1983 / bundesliga.com, Kölns Jahrhundertelf'],
 ['koe17',3,'Gegen welchen Verein gewann der 1. FC Köln 1983 das DFB-Pokal-Finale?','Fortuna Köln|Fortuna Düsseldorf|Hertha BSC|VfL Bochum','Ein reines Kölner Finale, im eigenen Stadion.','dfb.de, alle Pokalsieger / Wikipedia, 1. FC Köln'],
 ['koe18',3,'Wer war der erste Präsident des 1. FC Köln?','Franz Kremer|Hennes Weisweiler|Hans Schäfer|Wolfgang Overath','Unter ihm wurde der FC 1964 Meister.','fc.de, Historie / Wikipedia, 1. FC Köln'],
 ['koe19',3,'Welche zwei Vereine schlossen sich 1948 zum 1. FC Köln zusammen?','Kölner BC 01 und SpVgg Sülz 07|VfL Köln 99 und Mülheimer SV|Fortuna Köln und Viktoria Köln|SpVgg Sülz 07 und VfL Köln 99','Am 13. Februar 1948.','fc.de, Historie / Wikipedia, 1. FC Köln'],
 ['koe20',3,'Gegen wen machte Köln am letzten Spieltag 1977/78 mit einem 5:0 die Meisterschaft klar?','FC St. Pauli|Hamburger SV|MSV Duisburg|Werder Bremen','Gladbach gewann gleichzeitig 12:0, es fehlten drei Tore.','dfb.de, Saison 1977/78 / bundesliga.com, Gladbach – BVB 12:0'],
 ],
 qhsv:[ // Hamburger SV
 ['hsv01',1,'Wie heißt das Stadion des Hamburger SV?','Volksparkstadion|Millerntor-Stadion|Weserstadion|Ostseestadion','Am Millerntor spielt der FC St. Pauli.','Wikipedia, Hamburger SV / bundesliga.com, Vereinsporträt HSV'],
 ['hsv02',1,'Welchen Spitznamen bekam der HSV, weil er von 1963 bis 2018 immer in der Bundesliga spielte?','Dino|Löwe|Adler|Elefant','Kein anderes Gründungsmitglied der Bundesliga hielt sich so lange ohne Abstieg.','bundesliga.com, Vereinsporträt HSV / Wikipedia, Hamburger SV'],
 ['hsv03',1,'Welcher HSV-Stürmer war 1964 der erste Torschützenkönig der Bundesliga?','Uwe Seeler|Charly Dörfel|Horst Hrubesch|Manfred Kaltz','Er schoss 30 Tore.','bundesliga.com, Vereinsporträt HSV / Wikipedia (engl.), Hamburger SV'],
 ['hsv04',1,'In welchem Jahr stieg der HSV zum ersten Mal aus der Bundesliga ab?','2018|2014|2016|2020','Nach fast 55 Jahren in der Bundesliga.','Wikipedia, Hamburger SV / bundesliga.com, Vereinsporträt HSV'],
 ['hsv05',1,'Welche Farbe haben die Hosen, nach denen der HSV einen Spitznamen hat?','Rot|Blau|Schwarz|Weiß','Die „Rothosen“.','bundesliga.com, Vereinsporträt HSV / Wikipedia, Hamburger SV'],
 ['hsv06',1,'In welchem Jahr stieg der HSV wieder in die Bundesliga auf?','2025|2022|2023|2024','Mit einem 6:1 gegen Ulm, nach sieben Jahren.','hsv.de, Aufstieg 2025 / Wikipedia (engl.), Hamburger SV'],
 ['hsv07',2,'Nach wem ist das HSV-Maskottchen Dino Hermann benannt?','Masseur Hermann Rieger|Trainer Ernst Happel|Torwart Uli Stein|Stürmer Horst Hrubesch','Rieger war ab 1978 beim HSV und ein Fanliebling.','hannover96.de, HSV-Porträt / Wikipedia (engl.), Hamburger SV'],
 ['hsv08',2,'Gegen wen gewann der HSV 1983 das Champions-League-Finale?','Juventus Turin|Real Madrid|FC Liverpool|Aston Villa','1:0 in Athen.','Wikipedia, Hamburger SV / sport1.de, Finale 1983'],
 ['hsv09',2,'Wer schoss 1983 das Siegtor im Champions-League-Finale für den HSV?','Felix Magath|Horst Hrubesch|Manfred Kaltz|Jürgen Milewski','In der 8. Minute.','Wikipedia, Hamburger SV / sport1.de, Finale 1983'],
 ['hsv10',2,'Welcher Trainer gewann 1983 mit dem HSV die Champions League?','Ernst Happel|Branko Zebec|Udo Lattek|Kuno Klötzer','Der Österreicher hatte sie 1970 schon mit Feyenoord geholt.','sport1.de, Finale 1983 / Wikipedia, Hamburger SV'],
 ['hsv11',2,'Von welchem Verein kam Kevin Keegan 1977 zum HSV?','FC Liverpool|Manchester United|Newcastle United|FC Southampton','Mit dem HSV wurde er 1979 deutscher Meister.','hsv.de, Kevin Keegan / Wikipedia, Hamburger SV'],
 ['hsv12',2,'Wie oft gewann Kevin Keegan als HSV-Spieler den Ballon d’Or?','2|1|3|Nie','1978 und 1979.','bundesliga.com, Ballon-d’Or-Sieger / Wikipedia (engl.), Hamburger SV'],
 ['hsv13',2,'Wie viele deutsche Meistertitel hat der Hamburger SV?','6|4|5|7','1923, 1928, 1960, 1979, 1982 und 1983.','hannover96.de, HSV-Porträt / Wikipedia, Hamburger SV'],
 ['hsv14',2,'Welchen Europapokal gewann der HSV 1977?','Europapokal der Pokalsieger|UEFA-Pokal|Champions League|Messestädte-Pokal','Es war der erste Europapokal-Sieg des Vereins.','bundesliga.com, Vereinsporträt HSV / Wikipedia, Hamburger SV'],
 ['hsv15',2,'Wer hat die meisten Bundesliga-Spiele für den HSV gemacht?','Manfred Kaltz|Uwe Seeler|Felix Magath|Ditmar Jakobs','581 Spiele. Bekannt war er für seine „Bananenflanken“.','bundesliga.com, Vereinsporträt HSV / Wikipedia (engl.), Manfred Kaltz'],
 ['hsv16',3,'In welcher Stadt gewann der HSV 1983 das Champions-League-Finale?','Athen|Rom|Paris|London','Im Olympiastadion.','sport1.de, Finale 1983 / Wikipedia, Hamburger SV'],
 ['hsv17',3,'Gegen wen gewann der HSV 1977 das Finale im Europapokal der Pokalsieger?','RSC Anderlecht|Atlético Madrid|FC Southampton|SSC Neapel','2:0 in Amsterdam.','UEFA.com, HSV gegen Anderlecht / Wikipedia (engl.), Hamburger SV'],
 ['hsv18',3,'In welchem Jahr verzichtete der HSV auf den deutschen Meistertitel?','1922|1919|1925|1930','Gegen Nürnberg gab es auch im zweiten Endspiel keinen regulären Sieger.','hsv.de, Endspiel 1922 / Wikipedia, Hamburger SV'],
 ['hsv19',3,'Wie viele Bundesliga-Spiele in Folge blieb der HSV von 1982 bis 1983 ungeschlagen?','36|28|32|41','Der Rekord hielt bis 2013, dann war Bayern besser.','RSSSF, 36 Spiele ungeschlagen / Wikipedia (engl.), Hamburger SV'],
 ['hsv20',3,'Gegen wen gewann der HSV 1987 das DFB-Pokal-Finale?','Stuttgarter Kickers|VfB Stuttgart|Borussia Mönchengladbach|1. FC Kaiserslautern','3:1. Es war der dritte Pokalsieg des Vereins.','dfb.de, alle Pokalsieger / Wikipedia, Hamburger SV'],
 ],
 qvfb:[ // VfB Stuttgart
 ['vfb01',1,'Welches Gründungsjahr trägt der VfB Stuttgart?','1893|1900|1904|1912','Am 9. September 1893 als FV Stuttgart gegründet.','Wikipedia, VfB Stuttgart / UEFA.com, Porträt VfB'],
 ['vfb02',1,'Wie heißt das Stadion des VfB Stuttgart mit Sponsorennamen?','MHPArena|SNP Arena|Europa-Park Stadion|WWK Arena','Früher hieß es Neckarstadion.','bundesliga.com, Vereinsporträt VfB / Wikipedia (engl.), VfB Stuttgart'],
 ['vfb03',1,'Welches Tier ist Fritzle, das Maskottchen des VfB Stuttgart?','Krokodil|Pferd|Drache|Löwe','Seit 1992 beim VfB.','vfb.de, Fritzle / Stuttgarter Zeitung, 30 Jahre Fritzle'],
 ['vfb04',1,'Welche Farbe hat der Brustring auf dem weißen VfB-Trikot?','Rot|Schwarz|Gelb|Blau','Zum ersten Mal getragen wurde er 1925.','bundesliga.com, 100 Jahre Brustring / vfb.de, 100 Jahre roter Brustring'],
 ['vfb05',1,'Gegen welchen Drittligisten gewann der VfB 2025 das DFB-Pokal-Finale?','Arminia Bielefeld|1. FC Saarbrücken|Dynamo Dresden|Energie Cottbus','4:2 in Berlin.','dfb.de, Pokalfinale 2025 / Wikipedia (engl.), VfB Stuttgart'],
 ['vfb06',1,'In welchem Jahr wurde der VfB Stuttgart zuletzt deutscher Meister?','2007|1992|2003|2009','2:1 gegen Cottbus am letzten Spieltag.','bundesliga.com, Meister 2007 / Wikipedia, VfB Stuttgart'],
 ['vfb07',1,'Unter welchem Trainer gewann der VfB 2025 den DFB-Pokal?','Sebastian Hoeneß|Pellegrino Matarazzo|Bruno Labbadia|Tim Walter','2023 hatte er den VfB in der Relegation gerettet.','bundesliga.com, Pokalsieg 2025 / Wikipedia (engl.), Sebastian Hoeneß'],
 ['vfb08',2,'Wie viele deutsche Meistertitel hat der VfB Stuttgart?','5|3|4|6','1950, 1952, 1984, 1992 und 2007.','Wikipedia, VfB Stuttgart / bundesliga.com, Vereinsporträt VfB'],
 ['vfb09',2,'Welcher Trainer wurde 2007 mit dem VfB Meister?','Armin Veh|Giovanni Trapattoni|Felix Magath|Markus Babbel','Die Mannschaft um Khedira und Gomez war noch sehr jung.','bundesliga.com, Meister 2007 / Wikipedia, VfB Stuttgart'],
 ['vfb10',2,'Welcher Trainer wurde 1992 mit dem VfB Meister?','Christoph Daum|Arie Haan|Jürgen Sundermann|Winfried Schäfer','Am letzten Spieltag mit einem 2:1 in Leverkusen.','vfb.de, 16. Mai 1992 / Wikipedia, VfB Stuttgart'],
 ['vfb11',2,'Wer bildete mit Krassimir Balakow und Fredi Bobic das „magische Dreieck“?','Giovane Élber|Jürgen Klinsmann|Cacau|Kevin Kurányi','1997 schoss er beide Tore im Pokalfinale.','dfb.de, Pokalsieg 1997 / Wikipedia, VfB Stuttgart'],
 ['vfb12',2,'Gegen wen gewann der VfB 1997 das DFB-Pokal-Finale?','Energie Cottbus|Karlsruher SC|1. FC Kaiserslautern|FC Bayern','2:0 durch zwei Tore von Élber.','dfb.de, alle Pokalsieger / Wikipedia, VfB Stuttgart'],
 ['vfb13',2,'Welcher spätere Bundestrainer holte 1997 mit dem VfB den DFB-Pokal?','Joachim Löw|Jürgen Klinsmann|Hansi Flick|Rudi Völler','Es war sein erster großer Titel als Trainer.','dfb.de, Pokalsieg 1997 / Stuttgarter Zeitung, Pokalsieg 1997'],
 ['vfb14',2,'Wie viele Bundesliga-Tore schoss Serhou Guirassy 2023/24 für den VfB?','28|24|26|31','Vereinsrekord. Vorher hatte ihn Mario Gomez mit 24.','vfb.de, Guirassy / Wikipedia (engl.), Guirassy'],
 ['vfb15',3,'Welcher Trainer wurde 1984 mit dem VfB Meister?','Helmut Benthaus|Jürgen Sundermann|Otto Barić|Willi Entenmann','Es war der erste Titel seit 32 Jahren.','vfb.de, 26. Mai 1984 / Wikipedia, VfB Stuttgart'],
 ['vfb16',3,'Mit welchem Verein schloss sich der FV Stuttgart 1912 zum VfB zusammen?','Kronen-Club Cannstatt|Stuttgarter Kickers|Stuttgarter SC|Sportfreunde Stuttgart','Am 2. April 1912.','vfb.de, Fusion 1912 / Wikipedia, VfB Stuttgart'],
 ['vfb17',3,'Gegen wen verlor der VfB 1998 das Finale im Europapokal der Pokalsieger?','FC Chelsea|Lazio Rom|Real Saragossa|Paris Saint-Germain','0:1 in Stockholm durch ein Tor von Gianfranco Zola.','Wikipedia (engl.), Finale 1998 / UEFA.com, Porträt VfB'],
 ['vfb18',3,'Gegen wen verlor der VfB 1989 das UEFA-Pokal-Finale?','SSC Neapel|Inter Mailand|Juventus Turin|AC Florenz','1:2 und 3:3 gegen das Team von Diego Maradona.','UEFA.com, UEFA-Pokal 1988/89 / Wikipedia, VfB Stuttgart'],
 ['vfb19',3,'Wer schoss 2007 am letzten Spieltag das 2:1 gegen Cottbus zur Meisterschaft?','Sami Khedira|Thomas Hitzlsperger|Mario Gomez|Cacau','Hitzlsperger hatte zum 1:1 getroffen.','bundesliga.com, Meister 2007 / vfb.de, 19. Mai 2007'],
 ['vfb20',3,'Welcher VfB-Spieler ist als „einarmige Legende“ bekannt?','Robert Schlienz|Erwin Waldner|Karl Allgöwer|Guido Buchwald','1948 verlor er bei einem Autounfall den linken Unterarm. Meister wurde er 1950 und 1952.','Stuttgarter Zeitung, Schlienz / Wikipedia (engl.), Robert Schlienz'],
 ],
 qbmg:[ // Borussia Mönchengladbach
 ['bmg01',1,'In welchem Jahr wurde Borussia Mönchengladbach gegründet?','1900|1904|1909|1893','Am 1. August 1900.','Wikipedia, Borussia Mönchengladbach / UEFA.com, Zehn Fakten zu Gladbach'],
 ['bmg02',1,'Welchen Spitznamen hat die Mannschaft von Borussia Mönchengladbach?','Die Fohlen|Die Löwen|Die Wölfe|Die Zebras','Er entstand in den 1960ern wegen der jungen, wilden Spielweise.','Wikipedia, Borussia Mönchengladbach / bundesliga.com, Vereinsporträt Gladbach'],
 ['bmg03',1,'Wie heißt das Stadion von Borussia Mönchengladbach mit Sponsorennamen?','ista-Borussia-Park|Signal Iduna Park|BayArena|SNP Arena','Eröffnet 2004 als Borussia-Park. Den Sponsor im Namen gibt es seit der Saison 2026/27.','bundesliga.com, Stadien 2026/27 / stadionwelt.de, Namensrecht Gladbach'],
 ['bmg04',1,'Wie heißt das Maskottchen von Borussia Mönchengladbach?','Jünter|Hennes|Erwin|Emma','Ein Fohlen, benannt nach Günter Netzer.','Wikipedia (engl.), Jünter / Stuttgarter Zeitung, 30 Jahre Fritzle'],
 ['bmg05',1,'Welcher Gladbacher wechselte sich 1973 im DFB-Pokal-Finale selbst ein und schoss das Siegtor?','Günter Netzer|Jupp Heynckes|Berti Vogts|Rainer Bonhof','Zum 2:1 gegen Köln. Danach ging er zu Real Madrid.','sport1.de, Netzer 1973 / UEFA.com, Zehn Fakten zu Gladbach'],
 ['bmg06',1,'Zu welchem Verein wechselte Marco Reus 2012 von Gladbach?','Borussia Dortmund|FC Bayern|FC Arsenal|FC Schalke 04','Für rund 17 Millionen Euro.','Wikipedia (engl.), Marco Reus / sport1.de, von Gladbach zum BVB'],
 ['bmg07',2,'Wie hieß Gladbachs Stadion bis 2004?','Bökelbergstadion|Rheinstadion|Grenzlandstadion|Georg-Melches-Stadion','Dort spielte die Mannschaft der 1970er-Jahre.','Wikipedia, Borussia Mönchengladbach / UEFA.com, Zehn Fakten zu Gladbach'],
 ['bmg08',2,'Wie viele deutsche Meistertitel hat Borussia Mönchengladbach?','5|3|4|6','1970, 1971, 1975, 1976 und 1977.','UEFA.com, Zehn Fakten zu Gladbach / Wikipedia, Borussia Mönchengladbach'],
 ['bmg09',2,'Welcher Trainer führte Gladbach 1970 zum ersten Meistertitel?','Hennes Weisweiler|Udo Lattek|Jupp Heynckes|Bernd Krauss','Er war von 1964 bis 1975 Trainer in Gladbach.','t-online.de, Gladbach 1970 / Wikipedia (engl.), Hennes Weisweiler'],
 ['bmg10',2,'Gegen wen spielte Gladbach 1971 beim berühmten „Büchsenwurfspiel“?','Inter Mailand|Real Madrid|FC Liverpool|AC Mailand','Eine Getränkedose flog aufs Feld, das Spiel wurde annulliert.','t-online.de, Büchsenwurf / Wikipedia, Borussia Mönchengladbach'],
 ['bmg11',2,'Welchen Verein besiegte Gladbach 1978 mit 12:0?','Borussia Dortmund|FC Schalke 04|Eintracht Braunschweig|Werder Bremen','Bis heute der höchste Sieg der Bundesliga-Geschichte.','bundesliga.com, Gladbach – BVB 12:0 / Wikipedia, Borussia Mönchengladbach'],
 ['bmg12',2,'Wie oft gewann Borussia Mönchengladbach den UEFA-Pokal?','2|1|3|4','1975 und 1979.','UEFA.com, Zehn Fakten zu Gladbach / Wikipedia, Borussia Mönchengladbach'],
 ['bmg13',2,'Gegen wen verlor Gladbach 1977 das Champions-League-Finale?','FC Liverpool|FC Bayern|Ajax Amsterdam|Real Madrid','1:3 in Rom.','Wikipedia, Borussia Mönchengladbach / bundesliga.com, Vereinsporträt Gladbach'],
 ['bmg14',2,'Wer schoss die meisten Bundesliga-Tore für Borussia Mönchengladbach?','Jupp Heynckes|Allan Simonsen|Günter Netzer|Herbert Laumen','195 Tore. Später wurde er als Trainer mit Bayern Triple-Sieger.','bundesliga.com, Vereinsporträt Gladbach / Wikipedia (engl.), Jupp Heynckes'],
 ['bmg15',2,'Welcher Gladbacher gewann 1977 den Ballon d’Or?','Allan Simonsen|Günter Netzer|Berti Vogts|Jupp Heynckes','Der Däne lag knapp vor Kevin Keegan.','Wikipedia (engl.), Ballon d’Or 1977 / bundesliga.com, Ballon-d’Or-Sieger'],
 ['bmg16',3,'Gegen wen spielte Gladbach 1971, als am Bökelberg der Torpfosten brach?','Werder Bremen|FC Bayern|1. FC Köln|Hamburger SV','Das Spiel wurde für Bremen gewertet. Meister wurde Gladbach trotzdem.','dfb.de, Pfostenbruch / Wikipedia, Borussia Mönchengladbach'],
 ['bmg17',3,'Welches Ergebnis wurde nach dem Büchsenwurf 1971 annulliert?','7:1|5:0|4:2|6:3','Das Wiederholungsspiel in Berlin endete 0:0, Gladbach schied aus.','t-online.de, Büchsenwurf / bundesliga.com, Vereinsporträt Gladbach'],
 ['bmg18',3,'Wie viele Tore schoss Jupp Heynckes beim 12:0 von 1978?','5|3|4|6','Es war sein letztes Bundesliga-Spiel.','bundesliga.com, Gladbach – BVB 12:0 / dfb.de, Heynckes-Interview'],
 ['bmg19',3,'Gegen wen gewann Gladbach 1979 das UEFA-Pokal-Finale?','Roter Stern Belgrad|Twente Enschede|Eintracht Frankfurt|MSV Duisburg','1:1 und 1:0. Simonsen traf per Elfmeter.','UEFA.com, UEFA-Pokal 1978/79 / Wikipedia, Borussia Mönchengladbach'],
 ['bmg20',3,'Wer machte die meisten Bundesliga-Spiele für Borussia Mönchengladbach?','Berti Vogts|Uwe Kamps|Jupp Heynckes|Christian Hochstätter','419 Spiele von 1965 bis 1979.','bundesliga.com, Vereinsporträt Gladbach / dfb.de Datencenter, Berti Vogts'],
 ],
 qb04:[ // Bayer 04 Leverkusen
 ['b0401',1,'In welchem Jahr wurde Bayer 04 Leverkusen gegründet?','1904|1899|1909|1912','Am 1. Juli 1904 als Werksverein der Firma Bayer.','bayer04.de, Zeitleiste / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0402',1,'Welchen Spitznamen hat die Mannschaft von Bayer Leverkusen?','Werkself|Fohlen|Knappen|Störche','Der Name kommt vom Bayer-Werk.','UEFA.com, Leverkusen / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0403',1,'Wie heißt das Stadion von Bayer Leverkusen?','BayArena|Volksparkstadion|ista-Borussia-Park|Rheinstadion','So heißt es seit 1998.','bayer04.de, Zeitleiste / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0404',1,'Welches Tier ist das Maskottchen von Bayer Leverkusen?','Ein Löwe|Ein Adler|Ein Elch|Ein Wolf','Er heißt Brian the Lion.','Stuttgarter Zeitung, Maskottchen 2019 / Stuttgarter Zeitung, 30 Jahre Fritzle'],
 ['b0405',1,'Welcher Trainer führte Leverkusen 2024 zur ersten deutschen Meisterschaft?','Xabi Alonso|Peter Bosz|Roger Schmidt|Gerardo Seoane','Entschieden war es am 29. Spieltag mit einem 5:0 gegen Bremen.','Berliner Zeitung, Meister 2024 / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0406',1,'Gegen wen verlor Leverkusen 2002 das Champions-League-Finale?','Real Madrid|Manchester United|Juventus Turin|FC Barcelona','1:2 in Glasgow.','bayer04.de, Zeitleiste / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0407',2,'In welchem Jahr gewann Leverkusen den UEFA-Pokal?','1988|1979|1993|1997','Es war der erste große Titel des Vereins.','bayer04.de, Zeitleiste / UEFA.com, Leverkusen'],
 ['b0408',2,'Gegen wen gewann Leverkusen 1988 das UEFA-Pokal-Finale?','Espanyol Barcelona|SSC Neapel|Benfica Lissabon|RSC Anderlecht','Nach einem 0:3 im Hinspiel im Elfmeterschießen.','UEFA.com, UEFA-Pokal 1987/88 / dfb.de Datencenter, Rückspiel 1988'],
 ['b0409',2,'Wer schoss die meisten Tore für Bayer Leverkusen?','Ulf Kirsten|Stefan Kießling|Rudi Völler|Dimitar Berbatow','Er spielte von 1990 bis 2003 für Leverkusen.','bundesliga.com, Vereinsporträt Leverkusen / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0410',2,'Bei welchem Verein verspielte Leverkusen im Mai 2000 am letzten Spieltag die Meisterschaft?','SpVgg Unterhaching|SC Freiburg|Hansa Rostock|TSV 1860 München','0:2 verloren, ein Punkt hätte gereicht. Meister wurde Bayern.','bayer04.de, Unterhaching / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0411',2,'Gegen wen gewann Leverkusen 2024 das DFB-Pokal-Finale?','1. FC Kaiserslautern|SC Freiburg|1. FC Saarbrücken|Fortuna Düsseldorf','1:0. Damit war das Double perfekt.','dfb.de, alle Pokalsieger / bayer04.de, Zeitleiste'],
 ['b0412',2,'Gegen wen verlor Leverkusen 2024 das Europa-League-Finale?','Atalanta Bergamo|AS Rom|FC Liverpool|FC Sevilla','0:3. Es war die einzige Niederlage der ganzen Saison.','bayer04.de, Zeitleiste / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0413',2,'Welcher Leverkusener erzielte 2013 in Hoffenheim das „Phantomtor“?','Stefan Kießling|Sidney Sam|Lars Bender|Gonzalo Castro','Der Ball rutschte durch ein Loch im Außennetz.','sport1.de, Phantomtor / lto.de, Phantomtor'],
 ['b0414',2,'Gegen wen verlor Leverkusen 2002 das DFB-Pokal-Finale?','FC Schalke 04|FC Bayern|Werder Bremen|1. FC Köln','2:4 in Berlin.','dfb.de, alle Pokalsieger / bayer04.de, Zeitleiste'],
 ['b0415',2,'Wie viele Pflichtspiele verlor Leverkusen in der Saison 2023/24?','1|0|2|4','Nur das Europa-League-Finale. 51 Spiele in Folge blieb das Team ungeschlagen.','bayer04.de, Zeitleiste / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0416',3,'Gegen welche Mannschaft gewann Leverkusen 1993 das DFB-Pokal-Finale?','Hertha BSC Amateure|Hannover 96|1. FC Köln|Borussia Mönchengladbach','1:0. Hertha war mit der zweiten Mannschaft im Finale.','dfb.de, alle Pokalsieger / bayer04.de, Zeitleiste'],
 ['b0417',3,'Wer war beim UEFA-Pokal-Sieg 1988 Trainer von Leverkusen?','Erich Ribbeck|Christoph Daum|Dragoslav Stepanović|Rinus Michels','Später war er Bundestrainer.','UEFA.com, UEFA-Pokal 1987/88 / dfb.de Datencenter, Rückspiel 1988'],
 ['b0418',3,'Wer schoss im UEFA-Pokal-Rückspiel 1988 das 3:0 für Leverkusen?','Cha Bum-kun|Tita|Falko Götz|Herbert Waas','In der 81. Minute. Das rettete Leverkusen in die Verlängerung.','UEFA.com, UEFA-Pokal 1987/88 / dfb.de Datencenter, Rückspiel 1988'],
 ['b0419',3,'Wer machte die meisten Bundesliga-Spiele für Leverkusen?','Rüdiger Vollborn|Stefan Kießling|Ulf Kirsten|Carsten Ramelow','401 Spiele. Der Torwart gewann 1988 den UEFA-Pokal und 1993 den DFB-Pokal.','bundesliga.com, Vereinsporträt Leverkusen / Wikipedia (engl.), Bayer 04 Leverkusen'],
 ['b0420',3,'Gegen welchen Drittligisten schied Leverkusen 2022 in der ersten Runde des DFB-Pokals aus?','SV Elversberg|1. FC Saarbrücken|Dynamo Dresden|VfL Osnabrück','3:4. Vier Jahre später spielte Elversberg selbst in der Bundesliga.','bayer04.de, 3:4 in Elversberg / worldfootball.net, DFB-Pokal 2022/23'],
 ],
 qsvw:[ // Werder Bremen
 ['svw01',1,'In welchem Jahr wurde Werder Bremen gegründet?','1899|1904|1887|1909','Am 4. Februar 1899.','Wikipedia (engl.), Werder Bremen / bundesliga.com, Club-Info Bremen'],
 ['svw02',1,'Wie heißt das Stadion von Werder Bremen?','Weserstadion|Volksparkstadion|Nordseestadion|Westfalenstadion','Es liegt direkt an der Weser.','bundesliga.com, Vereinsporträt Bremen / Wikipedia (engl.), Werder Bremen'],
 ['svw03',1,'Welche Farben hat Werder Bremen?','Grün und Weiß|Blau und Weiß|Rot und Weiß|Schwarz und Gelb','Der Spitzname lautet „Die Grün-Weißen“.','bundesliga.com, Vereinsporträt Bremen / Wikipedia (engl.), Werder Bremen'],
 ['svw04',1,'In welchem Jahr gewann Werder Bremen das Double aus Meisterschaft und DFB-Pokal?','2004|1993|1999|2009','Die Meisterschaft war nach einem 3:1 bei Bayern perfekt.','bundesliga.com, Vereinsporträt Bremen / sport1.de, Ailton'],
 ['svw05',1,'Welcher Bremer wurde 2004 mit 28 Toren Torschützenkönig?','Ailton|Miroslav Klose|Ivan Klasnić|Johan Micoud','Sein Spitzname war „Kugelblitz“.','sport1.de, Ailton / bundesliga.com, Double 2004'],
 ['svw06',1,'Welcher Trainer war von 1981 bis 1995 bei Werder Bremen?','Otto Rehhagel|Thomas Schaaf|Udo Lattek|Felix Magath','Danach ging er zum FC Bayern.','bundesliga.com, Vereinsporträt Bremen / Wikipedia (engl.), Werder Bremen'],
 ['svw07',2,'Wie viele deutsche Meistertitel hat Werder Bremen?','4|3|5|6','1965, 1988, 1993 und 2004.','bundesliga.com, Vereinsporträt Bremen / bundesliga.com, Club-Info Bremen'],
 ['svw08',2,'Wie oft gewann Werder Bremen den DFB-Pokal?','6|4|5|8','1961, 1991, 1994, 1999, 2004 und 2009. (Stand 2026)','dfb.de, alle Pokalsieger / bundesliga.com, Club-Info Bremen'],
 ['svw09',2,'Welcher Trainer holte 2004 mit Werder das Double?','Thomas Schaaf|Otto Rehhagel|Wolfgang Sidka|Felix Magath','Er trainierte Werder von 1999 bis 2013.','sport1.de, Ailton / Wikipedia (engl.), Werder Bremen'],
 ['svw10',2,'Gegen wen gewann Werder 1992 das Finale im Europapokal der Pokalsieger?','AS Monaco|AC Parma|FC Brügge|Atlético Madrid','2:0 in Lissabon.','werder.de, Chronik 1988 bis 1995 / Wikipedia (engl.), Werder Bremen'],
 ['svw11',2,'Gegen wen gewann Werder 2009 das DFB-Pokal-Finale?','Bayer Leverkusen|Hamburger SV|FC Bayern|Borussia Dortmund','1:0 durch ein Tor von Mesut Özil.','dfb.de, alle Pokalsieger / bundesliga.com, Vereinsporträt Bremen'],
 ['svw12',2,'Wer schoss die meisten Bundesliga-Tore für Werder Bremen?','Claudio Pizarro|Marco Bode|Ailton|Rudi Völler','109 Tore.','bundesliga.com, Vereinsporträt Bremen / bundesliga.com, Pizarro'],
 ['svw13',2,'Gegen wen gewann Werder 1999 das DFB-Pokal-Finale im Elfmeterschießen?','FC Bayern|VfB Stuttgart|1. FC Köln|VfL Wolfsburg','Trainer Thomas Schaaf war da erst wenige Wochen im Amt.','dfb.de, alle Pokalsieger / bundesliga.com, Vereinsporträt Bremen'],
 ['svw14',2,'Gegen wen verlor Werder 2009 das UEFA-Pokal-Finale?','Schachtar Donezk|ZSKA Moskau|FC Sevilla|Zenit St. Petersburg','1:2 nach Verlängerung in Istanbul.','UEFA.com, Finale 2009 / Wikipedia (engl.), Werder Bremen'],
 ['svw15',3,'Wer verschoss 1986 gegen Bayern den Elfmeter, der Werder die Meisterschaft kostete?','Michael Kutzop|Rudi Völler|Norbert Meier|Bruno Pezzey','Der Ball ging an den Pfosten, es blieb beim 0:0.','sport1.de, Kutzop / dfb.de, Saison 1985/86'],
 ['svw16',3,'Gegen wen verlor Werder 1986 am letzten Spieltag und damit den Titel?','VfB Stuttgart|Hamburger SV|Borussia Mönchengladbach|1. FC Köln','1:2. Bayern wurde wegen der besseren Tordifferenz Meister.','sport1.de, Kutzop / dfb.de, Saison 1985/86'],
 ['svw17',3,'Gegen wen gewann Werder 1994 das DFB-Pokal-Finale?','Rot-Weiss Essen|Hertha BSC|1. FC Köln|Eintracht Frankfurt','3:1 in Berlin.','dfb.de, alle Pokalsieger / dfb.de Datencenter, Pokalfinale 1994'],
 ['svw18',3,'Gegen welchen Zweitligisten gewann Werder 2004 das DFB-Pokal-Finale?','Alemannia Aachen|MSV Duisburg|1. FC Union Berlin|Energie Cottbus','3:2 in Berlin.','dfb.de, alle Pokalsieger / bundesliga.com, Double 2004'],
 ['svw19',3,'Gegen wen gewann Werder 1991 das DFB-Pokal-Finale im Elfmeterschießen?','1. FC Köln|Eintracht Frankfurt|Hannover 96|FC Schalke 04','Nach 120 Minuten stand es 1:1.','dfb.de, alle Pokalsieger / werder.de, Chronik 1988 bis 1995'],
 ['svw20',3,'In welchem Jahr gewann Werder zum ersten Mal den DFB-Pokal?','1961|1955|1965|1991','2:0 gegen Kaiserslautern.','dfb.de, alle Pokalsieger / bundesliga.com, Club-Info Bremen'],
 ],
 qscf:[ // SC Freiburg
 ['scf01',1,'Wie heißt das Stadion des SC Freiburg?','Europa-Park Stadion|Weserstadion|Volksparkstadion|WWK Arena','Der SC spielt dort seit 2021.','bundesliga.com, Vereinsporträt Freiburg / Wikipedia (engl.), SC Freiburg'],
 ['scf02',1,'Welches Tier ist das Maskottchen des SC Freiburg?','Ein Fuchs|Ein Bär|Ein Hirsch|Ein Wolf','Es heißt Füchsle.','Stuttgarter Zeitung, Maskottchen 2019 / Stuttgarter Zeitung, 30 Jahre Fritzle'],
 ['scf03',1,'Welcher Trainer war von Ende 2011 bis 2024 beim SC Freiburg?','Christian Streich|Volker Finke|Robin Dutt|Julian Schuster','Vorher war er dort lange Jugendtrainer.','bundesliga.com, Vereinsporträt Freiburg / Wikipedia (engl.), SC Freiburg'],
 ['scf04',1,'In welchem Jahr wurde der SC Freiburg gegründet?','1904|1899|1912|1920','Zum Verein wuchsen zwei Freiburger Klubs von 1904 zusammen.','bundesliga.com, Club-Info Freiburg / Wikipedia (engl.), SC Freiburg'],
 ['scf05',2,'In welchem Stadion spielte der SC Freiburg bis 2021?','Dreisamstadion|Bruchwegstadion|Rosenaustadion|Wildparkstadion','Fast 70 Jahre lang war es die Heimat des SC.','bundesliga.com, Vereinsporträt Freiburg / bundesliga.com, Abschied vom Dreisamstadion'],
 ['scf06',2,'In welchem Jahr stieg der SC Freiburg zum ersten Mal in die Bundesliga auf?','1993|1978|1985|2003','Trainer war Volker Finke.','bundesliga.com, Vereinsporträt Freiburg / bundesliga.com, Club-Info Freiburg'],
 ['scf07',2,'Wie viele Jahre am Stück war Volker Finke Trainer in Freiburg?','16|8|11|20','Von 1991 bis 2007.','bundesliga.com, Vereinsporträt Freiburg / bundesliga.com, Abschied vom Dreisamstadion'],
 ['scf08',2,'Welcher spätere Bundestrainer war lange Freiburgs Rekordtorschütze?','Joachim Löw|Berti Vogts|Jürgen Klinsmann|Hansi Flick','2020 überholte ihn Nils Petersen, 2026 zog Vincenzo Grifo mit Petersen gleich.','bundesliga.com, Club-Info Freiburg / bundesliga.com, Grifo'],
 ['scf09',2,'Gegen wen verlor Freiburg 2022 das DFB-Pokal-Finale?','RB Leipzig|FC Bayern|Borussia Dortmund|Eintracht Frankfurt','Im Elfmeterschießen. Es war Freiburgs erstes Pokalfinale.','dfb.de, alle Pokalsieger / bundesliga.com, Vereinsporträt Freiburg'],
 ['scf10',2,'Gegen wen verlor Freiburg 2026 das Europa-League-Finale?','Aston Villa|Tottenham Hotspur|AS Rom|FC Porto','0:3 in Istanbul.','UEFA.com, Finale 2026 / zdfheute.de, Finale 2026'],
 ['scf11',3,'Auf welchem Platz beendete Freiburg die Bundesliga-Saison 1994/95?','Platz 3|Platz 2|Platz 5|Platz 7','Es war erst die zweite Bundesliga-Saison des Vereins.','bundesliga.com, Vereinsporträt Freiburg / bundesliga.com, Abschied vom Dreisamstadion'],
 ['scf12',3,'Wer trainierte Freiburg im Europa-League-Finale 2026?','Julian Schuster|Christian Streich|Robin Dutt|Marcus Sorg','Er übernahm 2024 von Christian Streich.','UEFA.com, Finale 2026 / Wikipedia (engl.), SC Freiburg'],
 ],
 qm05:[ // 1. FSV Mainz 05
 ['m0501',1,'Wofür steht die „05“ im Namen von Mainz 05?','Für das Gründungsjahr 1905|Für den ersten Aufstieg 2005|Für fünf Gründungsmitglieder|Für die Postleitzahl','Gegründet im März 1905.','bundesliga.com, Vereinsporträt Mainz / Wikipedia (engl.), Mainz 05'],
 ['m0502',1,'Wie heißt das Stadion von Mainz 05?','MEWA Arena|SNP Arena|WWK Arena|BayArena','Eröffnet 2011, damals als Coface Arena. (Stand 2026)','mainz05.de, Fakten / Wikipedia (engl.), Mainz 05'],
 ['m0503',1,'Welcher Trainer führte Mainz zum ersten Bundesliga-Aufstieg?','Jürgen Klopp|Thomas Tuchel|Wolfgang Frank|Martin Schmidt','2004, nach zwei knapp verpassten Aufstiegen.','bundesliga.com, Mainz in der 2. Liga / bundesliga.com, Klopp in Mainz'],
 ['m0504',1,'Zu welchem Verein ging Jürgen Klopp 2008 nach seiner Zeit in Mainz?','Borussia Dortmund|FC Liverpool|FC Bayern|Bayer Leverkusen','Dort wurde er 2011 und 2012 Meister.','bundesliga.com, Vereinsporträt Mainz / bundesliga.com, Klopp in Mainz'],
 ['m0505',2,'In welchem Jahr stieg Mainz 05 zum ersten Mal in die Bundesliga auf?','2004|1997|2002|2009','Nach 14 Jahren am Stück in der 2. Bundesliga.','bundesliga.com, Vereinsporträt Mainz / mainz05.de, Fakten'],
 ['m0506',2,'Welcher Trainer übernahm Mainz 2009 kurz vor dem ersten Spieltag?','Thomas Tuchel|Jürgen Klopp|Sandro Schwarz|Bo Svensson','Vorher war er mit der Mainzer U19 Deutscher Meister geworden.','bundesliga.com, Vereinsporträt Mainz / Wikipedia (engl.), Mainz 05'],
 ['m0507',2,'Wie viele Spiele gewann Mainz zum Start der Saison 2010/11 in Folge?','7|4|5|9','Damit stellte Mainz den damaligen Startrekord der Bundesliga ein.','UEFA.com, Startrekord Mainz / Wikipedia (engl.), Mainz 05'],
 ['m0508',2,'Was war Jürgen Klopp direkt vor seinem Start als Mainzer Trainer 2001?','Spieler in Mainz|Trainer in Frankfurt|TV-Experte|Jugendtrainer in Stuttgart','Er wurde zu Karneval vom Spieler zum Trainer.','sport1.de, Klopp und der Rosenmontag / bundesliga.com, Klopp in Mainz'],
 ['m0509',2,'Wie hieß das alte Stadion von Mainz 05?','Stadion am Bruchweg|Stadion am Bieberer Berg|Dreisamstadion|Ludwigsparkstadion','Dort spielte Mainz bis 2011.','Wikipedia (engl.), Mainz 05 / bundesliga.com, Club-Info Mainz'],
 ['m0510',2,'Auf welchem Platz beendete Mainz die Saison 2010/11?','Platz 5|Platz 3|Platz 7|Platz 9','Damit qualifizierte sich Mainz für die Europa League.','mainz05.de, Fakten / bundesliga.com, Vereinsporträt Mainz'],
 ['m0511',3,'Gegen wen machte Mainz am letzten Spieltag 2004 den Aufstieg perfekt?','Eintracht Trier|Alemannia Aachen|Karlsruher SC|Energie Cottbus','3:0. Mit 54 Punkten reichte es für Platz drei.','bundesliga.com, Mainz in der 2. Liga / bundesliga.com, Klopp in Mainz'],
 ['m0512',3,'Welcher Verein stieg 2003 statt Mainz wegen eines Tores mehr auf?','Eintracht Frankfurt|Alemannia Aachen|Greuther Fürth|MSV Duisburg','Frankfurt traf in der Nachspielzeit des letzten Spieltags.','bundesliga.com, Mainz in der 2. Liga / bundesliga.com, Klopp in Mainz'],
 ['m0513',3,'Wie viele Zweitliga-Spiele machte Jürgen Klopp für Mainz?','325|128|211|402','Das ist Vereinsrekord in der 2. Bundesliga.','bundesliga.com, Mainz in der 2. Liga / bundesliga.com, Klopp in Mainz'],
 ['m0514',3,'Wen löste Jürgen Klopp 2001 als Trainer in Mainz ab?','Eckhard Krautzun|Wolfgang Frank|Jörn Andersen|René Vandereycken','Klopps erstes Spiel war ein 1:0 gegen Duisburg.','bundesliga.com, Vereinsporträt Mainz / sport1.de, Klopp und der Rosenmontag'],
 ],
 qfca:[ // FC Augsburg
 ['fca01',1,'Wie heißt das Stadion des FC Augsburg?','WWK Arena|MEWA Arena|SNP Arena|Allianz Arena','Eröffnet 2009. (Stand 2026)','Wikipedia (engl.), FC Augsburg / bundesliga.com, Club-Info Augsburg'],
 ['fca02',1,'Welchen Spitznamen hat der FC Augsburg?','Fuggerstädter|Domstädter|Löwen|Kraichgauer','Er kommt von der Augsburger Kaufmannsfamilie Fugger.','bundesliga.com, Vereinsporträt Augsburg / bundesliga.com, Club-Info Augsburg'],
 ['fca03',1,'In welchem Jahr stieg Augsburg zum ersten Mal in die Bundesliga auf?','2011|2006|2009|2014','Seit der Saison 2011/12 spielt der FCA in der Bundesliga.','bundesliga.com, Vereinsporträt Augsburg / fcaugsburg.de, Geschichte'],
 ['fca04',2,'In welchem Jahr wurde der Verein gegründet, aus dem der FC Augsburg entstand?','1907|1899|1919|1945','Am 8. August 1907 als FC Alemannia.','Wikipedia (engl.), FC Augsburg / fcaugsburg.de, Geschichte'],
 ['fca05',2,'Welcher Trainer führte Augsburg 2011 in die Bundesliga?','Jos Luhukay|Markus Weinzierl|Holger Fach|Manuel Baum','Danach kam Markus Weinzierl.','bundesliga.com, Club-Info Augsburg / fcaugsburg.de, Aufstieg 2011'],
 ['fca06',2,'Auf welchem Platz beendete Augsburg die Saison 2014/15?','Platz 5|Platz 3|Platz 7|Platz 9','Es ist die beste Platzierung der Vereinsgeschichte.','bundesliga.com, Vereinsporträt Augsburg / Wikipedia (engl.), FC Augsburg'],
 ['fca07',2,'Gegen wen schied Augsburg 2016 in der Europa League aus?','FC Liverpool|Manchester United|Athletic Bilbao|FC Sevilla','0:0 zu Hause und 0:1 in Anfield.','bundesliga.com, Vereinsporträt Augsburg / Wikipedia (engl.), FC Augsburg'],
 ['fca08',2,'In welchem Stadion spielte Augsburg vor dem Umzug 2009?','Rosenaustadion|Grünwalder Stadion|Donaustadion|Frankenstadion','Es wurde auf Trümmerschutt des Zweiten Weltkriegs gebaut.','Wikipedia (engl.), FC Augsburg / fcaugsburg.de, Geschichte'],
 ['fca09',2,'Welcher Nationalspieler aus Augsburg wurde in Italien mit Bologna und Juventus Meister?','Helmut Haller|Karl-Heinz Schnellinger|Uwe Seeler|Wolfgang Overath','1973 kehrte er nach Augsburg zurück.','bundesliga.com, Vereinsporträt Augsburg / Wikipedia (engl.), FC Augsburg'],
 ['fca10',2,'Welcher Trainer führte Augsburg 2015 in die Europa League?','Markus Weinzierl|Jos Luhukay|Dirk Schuster|Heiko Herrlich','2016 wechselte er zu Schalke.','Wikipedia (engl.), FC Augsburg / bundesliga.com, Club-Info Augsburg'],
 ['fca11',3,'Wer schoss 2011 das Tor zum ersten Bundesliga-Aufstieg?','Stephan Hain|Michael Thurk|Sascha Mölders|Daniel Baier','In der 85. Minute zum 2:1.','bundesliga.com, Vereinsporträt Augsburg / fcaugsburg.de, Aufstieg 2011'],
 ['fca12',3,'Gegen wen machte Augsburg 2011 den Aufstieg perfekt?','FSV Frankfurt|VfL Bochum|Greuther Fürth|Hertha BSC','2:1 am 8. Mai 2011.','fcaugsburg.de, Geschichte / fcaugsburg.de, Aufstieg 2011'],
 ['fca13',3,'Durch die Fusion mit welchem Verein entstand 1969 der FC Augsburg?','Schwaben Augsburg|TSV Gersthofen|SSV Ulm|TSV 1860 München','Der Ballspiel-Club Augsburg und die Fußballer von Schwaben schlossen sich zusammen.','bundesliga.com, Vereinsporträt Augsburg / fcaugsburg.de, Geschichte'],
 ],
 qfcu:[ // 1. FC Union Berlin
 ['fcu01',1,'Welchen Spitznamen hat Union Berlin?','Die Eisernen|Die Alte Dame|Die Veilchen|Die Kiezkicker','Der Schlachtruf lautet „Eisern Union“.','bundesliga.com, Vereinsporträt Union / visitberlin.de, Union Berlin'],
 ['fcu02',1,'Wie heißt das Stadion von Union Berlin?','Stadion An der Alten Försterei|Jahnstadion|Poststadion|Mommsenstadion','Eröffnet wurde es 1920.','bundesliga.com, Vereinsporträt Union / visitberlin.de, Union Berlin'],
 ['fcu03',1,'Welche Farben hat Union Berlin?','Rot und Weiß|Blau und Weiß|Grün und Weiß|Schwarz und Gelb','Bis 1951 spielte der Vorgängerverein in Blau und Weiß.','visitberlin.de, Union Berlin / Wikipedia (engl.), Union Berlin'],
 ['fcu04',1,'In welchem Jahr stieg Union zum ersten Mal in die Bundesliga auf?','2019|2001|2016|2022','In der Relegation gegen Stuttgart.','bundesliga.com, Vereinsporträt Union / fc-union-berlin.de, Geschichte'],
 ['fcu05',1,'Welcher Trainer führte Union in die Bundesliga und in die Champions League?','Urs Fischer|Steffen Baumgart|Jens Keller|Nenad Bjelica','Der Schweizer war von 2018 bis 2023 Trainer.','bundesliga.com, Vereinsporträt Union / Wikipedia (engl.), Union Berlin'],
 ['fcu06',2,'Was für eine Figur ist Unions Maskottchen Keule?','Ein Ritter|Ein Bär|Ein Förster|Ein Drache','Ritter Keule gibt es seit 2000.','Stuttgarter Zeitung, Maskottchen 2019 / Stuttgarter Zeitung, 30 Jahre Fritzle'],
 ['fcu07',2,'In welchem Jahr wurde der 1. FC Union Berlin unter diesem Namen gegründet?','1966|1906|1945|1990','Am 20. Januar 1966.','fc-union-berlin.de, Geschichte / Wikipedia (engl.), Union Berlin'],
 ['fcu08',2,'Gegen wen verlor Union 2001 das DFB-Pokal-Finale?','FC Schalke 04|FC Bayern|Bayer Leverkusen|Werder Bremen','0:2. Union spielte damals in der Regionalliga.','dfb.de, alle Pokalsieger / Wikipedia (engl.), Union Berlin'],
 ['fcu09',2,'Wer half 2008 beim Umbau des Stadions An der Alten Försterei mit?','Über 2.000 Fans|Die Bundeswehr|Die Spieler von Hertha|Studenten der TU Berlin','Sie arbeiteten freiwillig auf der Baustelle.','The Berliner, Union-Fans / Wikipedia (engl.), Union Berlin'],
 ['fcu10',2,'Wer wurde 2026 bei Union die erste Cheftrainerin der Bundesliga?','Marie-Louise Eta|Sabrina Wittmann|Imke Wübbenhorst|Inka Grings','Sie übernahm im April bis zum Saisonende.','deutschland.de, Eta / bundesliga.com, Eta'],
 ['fcu11',2,'Auf welchen spanischen Verein traf Union 2023 in der Champions League?','Real Madrid|FC Barcelona|Atlético Madrid|FC Sevilla','Es war Unions erste Saison in dem Wettbewerb.','fc-union-berlin.de, Auslosung 2023 / Wikipedia (engl.), Union Berlin'],
 ['fcu12',3,'Welcher portugiesische Verein war 2023 Unions Gegner in der Champions League?','SC Braga|FC Porto|Benfica Lissabon|Sporting Lissabon','Dazu kamen Real Madrid und Neapel.','fc-union-berlin.de, Auslosung 2023 / Wikipedia (engl.), Union Berlin'],
 ['fcu13',3,'In welchem Jahr gewann Union den DDR-Pokal?','1968|1974|1959|1986','2:1 im Finale gegen Carl Zeiss Jena.','fc-union-berlin.de, Geschichte / Wikipedia (engl.), Union Berlin'],
 ['fcu14',3,'Wie viele Arbeitsstunden leisteten Unions Fans beim Stadionumbau ungefähr?','140.000|5.000|20.000|1.000.000','Mehr als 2.000 Freiwillige halfen mit.','visitberlin.de, Alte Försterei / The Berliner, Union-Fans'],
 ],
 qtsg:[ // TSG Hoffenheim
 ['tsg01',1,'In welcher Stadt spielt die TSG Hoffenheim?','Sinsheim|Heidelberg|Heilbronn|Mannheim','Hoffenheim ist ein Stadtteil von Sinsheim.','bundesliga.com, Vereinsporträt Hoffenheim / Wikipedia (engl.), TSG Hoffenheim'],
 ['tsg02',1,'Welcher Unternehmer machte Hoffenheim groß?','Dietmar Hopp|Dietrich Mateschitz|Martin Kind|Klaus-Michael Kühne','Er ist Mitgründer von SAP und spielte früher selbst im Verein.','bundesliga.com, Vereinsporträt Hoffenheim / bundesliga.com, 10 Dinge über Hoffenheim'],
 ['tsg03',1,'In welchem Jahr stieg Hoffenheim zum ersten Mal in die Bundesliga auf?','2008|2004|2011|2013','Nach nur einer Saison in der 2. Bundesliga.','bundesliga.com, Vereinsporträt Hoffenheim / Wikipedia (engl.), TSG Hoffenheim'],
 ['tsg04',1,'Welches Tier ist Hoffenheims Maskottchen Hoffi?','Ein Elch|Ein Bär|Ein Hase|Ein Löwe','Der Name kommt von Hoffenheim.','Stuttgarter Zeitung, Maskottchen 2019 / Stuttgarter Zeitung, 30 Jahre Fritzle'],
 ['tsg05',1,'Wer wurde 2016 in Hoffenheim mit 28 Jahren Bundesliga-Trainer?','Julian Nagelsmann|Domenico Tedesco|Thomas Tuchel|Sandro Wagner','Er war der jüngste feste Cheftrainer der Bundesliga-Geschichte.','bundesliga.com, Vereinsporträt Hoffenheim / bundesliga.com, 10 Dinge über Hoffenheim'],
 ['tsg06',2,'Welcher Trainer führte Hoffenheim von der dritten Liga in die Bundesliga?','Ralf Rangnick|Hansi Flick|Holger Stanislawski|Markus Gisdol','Zwei Aufstiege in zwei Jahren.','bundesliga.com, Vereinsporträt Hoffenheim / bundesliga.com, 10 Dinge über Hoffenheim'],
 ['tsg07',2,'Auf welchem Platz stand Hoffenheim zur Winterpause seiner ersten Bundesliga-Saison?','Platz 1|Platz 5|Platz 9|Platz 15','Am Ende wurde es Platz sieben.','bundesliga.com, Vereinsporträt Hoffenheim / bundesliga.com, 10 Dinge über Hoffenheim'],
 ['tsg08',2,'Wer schoss die meisten Bundesliga-Tore für Hoffenheim?','Andrej Kramarić|Vedad Ibišević|Sejad Salihović|Roberto Firmino','Der Kroate spielt seit 2016 für die TSG. (Stand 2026)','bundesliga.com, Vereinsporträt Hoffenheim / Wikipedia (engl.), TSG Hoffenheim'],
 ['tsg09',2,'Welcher Brasilianer spielte bis 2015 in Hoffenheim und ging dann zum FC Liverpool?','Roberto Firmino|Philippe Coutinho|Joelinton|Luiz Gustavo','2013/14 schoss er 16 Bundesliga-Tore.','bundesliga.com, 10 Dinge über Hoffenheim / UEFA.com, Firmino'],
 ['tsg10',2,'Gegen wen kassierte Hoffenheim 2013 das „Phantomtor“?','Bayer Leverkusen|Borussia Dortmund|FC Bayern|VfL Wolfsburg','Kießlings Kopfball ging durch ein Loch im Netz. Das Tor zählte.','sport1.de, Phantomtor / lto.de, Phantomtor'],
 ['tsg11',2,'In welchem Jahr wurde die TSG Hoffenheim gegründet?','1899|1909|1921|1945','Damals als Turnverein.','bundesliga.com, Vereinsporträt Hoffenheim / Wikipedia (engl.), TSG Hoffenheim'],
 ['tsg12',3,'Gegen wen rettete sich Hoffenheim 2013 in der Relegation?','1. FC Kaiserslautern|Karlsruher SC|Fortuna Düsseldorf|1. FC Köln','Vorher gelang ein Sieg am letzten Spieltag in Dortmund.','bundesliga.com, 10 Dinge über Hoffenheim / Wikipedia (engl.), TSG Hoffenheim'],
 ['tsg13',3,'Welcher spätere Bundestrainer war vor Ralf Rangnick lange Trainer in Hoffenheim?','Hansi Flick|Joachim Löw|Jürgen Klinsmann|Rudi Völler','Er führte den Verein in die Regionalliga.','bundesliga.com, Vereinsporträt Hoffenheim / bundesliga.com, 10 Dinge über Hoffenheim'],
 ['tsg14',3,'In welcher Saison spielte Hoffenheim erstmals in der Gruppenphase der Champions League?','2018/19|2014/15|2016/17|2020/21','In einer Gruppe mit Manchester City, Lyon und Schachtar Donezk.','bundesliga.com, 10 Dinge über Hoffenheim / Wikipedia (engl.), TSG Hoffenheim'],
 ],
 qrbl:[ // RB Leipzig
 ['rbl01',1,'In welchem Jahr wurde RB Leipzig gegründet?','2009|1999|2005|2013','Der Verein übernahm das Startrecht eines Fünftligisten.','Wikipedia (engl.), RB Leipzig / UEFA.com, Leipzig'],
 ['rbl02',1,'Wofür steht „RB“ im Vereinsnamen offiziell?','RasenBallsport|Red Bull|Rot-Blau|Reichsbahn','Der Name spielt auf Red Bull an.','Wikipedia (engl.), RB Leipzig / bundesliga.com, Club-Info Leipzig'],
 ['rbl03',1,'Wie heißt das Stadion von RB Leipzig?','Red Bull Arena|Ostseestadion|Rudolf-Harbig-Stadion|BayArena','Knapp 48.000 Plätze.','bundesliga.com, Stadien 2026/27 / leipzig.de, Red Bull Arena'],
 ['rbl04',1,'Welches Tier ist Leipzigs Maskottchen Bulli?','Ein Bulle|Ein Löwe|Ein Bär|Eine Bulldogge','Passend zum Spitznamen „Die Roten Bullen“.','Stuttgarter Zeitung, 30 Jahre Fritzle / Stuttgarter Zeitung, Maskottchen 2019'],
 ['rbl05',1,'In welchem Jahr stieg RB Leipzig in die Bundesliga auf?','2016|2012|2014|2018','Nur sieben Jahre nach der Gründung.','bundesliga.com, Vereinsporträt Leipzig / Wikipedia (engl.), RB Leipzig'],
 ['rbl06',2,'Welchen Platz belegte Leipzig in seiner ersten Bundesliga-Saison?','Platz 2|Platz 4|Platz 6|Platz 10','Trainer war Ralph Hasenhüttl.','bundesliga.com, Vereinsporträt Leipzig / bundesliga.com, Leipzig 2016/17'],
 ['rbl07',2,'Wie hieß das Leipziger Stadion bis 2010?','Zentralstadion|Bruno-Plache-Stadion|Alfred-Kunze-Sportpark|Ostseestadion','2006 war es ein WM-Stadion.','leipzig.de, Red Bull Arena / Wikipedia (engl.), RB Leipzig'],
 ['rbl08',2,'Gegen wen gewann Leipzig 2022 zum ersten Mal den DFB-Pokal?','SC Freiburg|Borussia Dortmund|Eintracht Frankfurt|FC Bayern','Im Elfmeterschießen, nach einem 1:1.','dfb.de, alle Pokalsieger / Wikipedia (engl.), RB Leipzig'],
 ['rbl09',2,'Gegen wen gewann Leipzig 2023 das DFB-Pokal-Finale?','Eintracht Frankfurt|VfB Stuttgart|SC Freiburg|1. FC Union Berlin','2:0. Damit verteidigte Leipzig den Titel.','dfb.de, alle Pokalsieger / Wikipedia (engl.), RB Leipzig'],
 ['rbl10',2,'Wer schoss die meisten Bundesliga-Tore für RB Leipzig?','Timo Werner|Yussuf Poulsen|Christopher Nkunku|Emil Forsberg','Er kam 2016 vom VfB Stuttgart. (Stand 2026)','bundesliga.com, Vereinsporträt Leipzig / bundesliga.com, Abschied Werner'],
 ['rbl11',2,'Gegen wen verlor Leipzig 2020 das Halbfinale der Champions League?','Paris Saint-Germain|FC Bayern|Manchester City|FC Liverpool','0:3 in Lissabon.','UEFA.com, Leipzig / Wikipedia (engl.), RB Leipzig'],
 ['rbl12',3,'Von welchem Verein übernahm RB Leipzig 2009 das Startrecht in der Oberliga?','SSV Markranstädt|Sachsen Leipzig|VfB Leipzig|Chemie Leipzig','Markranstädt liegt gleich neben Leipzig.','bundesliga.com, Vereinsporträt Leipzig / Wikipedia (engl.), RB Leipzig'],
 ['rbl13',3,'Welcher Leipziger schoss im Supercup 2023 alle drei Tore gegen Bayern?','Dani Olmo|Xavi Simons|Loïs Openda|Timo Werner','Leipzig gewann in München 3:0.','bundesliga.com, Supercup 2023 / fcbayern.com, Supercup 2023'],
 ['rbl14',3,'Gegen wen verlor Leipzig 2019 sein erstes DFB-Pokal-Finale?','FC Bayern|Borussia Dortmund|SC Freiburg|Eintracht Frankfurt','0:3 in Berlin.','dfb.de, alle Pokalsieger / bundesliga.com, Club-Info Leipzig'],
 ],
 qsve:[ // SV Elversberg
 ['sve01',1,'In welchem Bundesland liegt Elversberg?','Saarland|Rheinland-Pfalz|Hessen|Baden-Württemberg','Die Gemeinde heißt Spiesen-Elversberg.','bundesliga.com, 10 Dinge über Elversberg / deutschland.de, Elversberg'],
 ['sve02',1,'In welchem Jahr stieg Elversberg zum ersten Mal in die Bundesliga auf?','2026|2023|2024|2025','Als Zweiter der 2. Bundesliga.','bundesliga.com, Aufstieg Elversberg / deutschland.de, Elversberg'],
 ['sve03',1,'Wie viele Einwohner hat Spiesen-Elversberg ungefähr?','13.000|3.000|45.000|90.000','Die ganze Gemeinde würde in fast jedes Bundesliga-Stadion passen.','deutschland.de, Elversberg / zdfheute.de, Dorfklub Elversberg'],
 ['sve04',1,'Wie heißt das Stadion der SV Elversberg mit Sponsorennamen?','Ursapharm-Arena an der Kaiserlinde|Ludwigsparkstadion|Waldstadion Homburg|Ellenfeldstadion','Dort spielt der Verein seit 1983. (Stand 2026)','bundesliga.com, Aufstieg Elversberg / deutschland.de, Elversberg'],
 ['sve05',2,'Welcher Trainer stieg 2026 mit Elversberg in die Bundesliga auf?','Vincent Wagner|Horst Steffen|Frank Schmidt|Ralf Kettemann','Es war seine erste Saison im Verein.','bundesliga.com, Aufstieg Elversberg / deutschland.de, Elversberg'],
 ['sve06',2,'Gegen wen gewann Elversberg 2026 sein allererstes Bundesliga-Spiel?','Bayer Leverkusen|Borussia Dortmund|1. FC Köln|SC Freiburg','3:2 am 29. August 2026.','breaking-news-saarland.de, 3:2 gegen Leverkusen / hylo.sport, 3:2 gegen Leverkusen'],
 ['sve07',2,'Gegen wen verlor Elversberg 2025 die Relegation zur Bundesliga?','1. FC Heidenheim|VfL Wolfsburg|FC St. Pauli|Holstein Kiel','Das entscheidende Tor fiel in der letzten Minute.','bundesliga.com, Aufstieg Elversberg / Wikipedia (engl.), SV Elversberg'],
 ['sve08',2,'Welcher spätere Nationalspieler war 2022/23 an Elversberg ausgeliehen?','Nick Woltemade|Florian Wirtz|Deniz Undav|Maximilian Beier','Er kam von Werder Bremen und wurde Spieler der Saison in der 3. Liga.','dfb.de, Spieler der Saison / dfb.de, Interview Woltemade'],
 ['sve09',2,'Welchen Bundesligisten warf Elversberg 2022 aus dem DFB-Pokal?','Bayer Leverkusen|FC Schalke 04|Hertha BSC|VfB Stuttgart','4:3 in der ersten Runde.','bayer04.de, 3:4 in Elversberg / worldfootball.net, DFB-Pokal 2022/23'],
 ['sve10',2,'In welchem Jahr wurde die SV Elversberg gegründet?','1907|1921|1946|1968','Damals als FC Germania Elversberg.','bundesliga.com, Aufstieg Elversberg / Wikipedia (engl.), SV Elversberg'],
 ['sve11',3,'Wer schoss das erste Bundesliga-Tor für Elversberg?','Lukas Petkov|Cole Campbell|David Mokwa|Fisnik Asllani','In der 8. Minute gegen Leverkusen.','breaking-news-saarland.de, 3:2 gegen Leverkusen / hylo.sport, 3:2 gegen Leverkusen'],
 ['sve12',3,'Welcher Trainer führte Elversberg 2023 in die 2. Bundesliga?','Horst Steffen|Vincent Wagner|Michael Wiesinger|Roland Seitz','2025 wechselte er zu Werder Bremen.','dfb.de, Interview Woltemade / Wikipedia (engl.), SV Elversberg'],
 ['sve13',3,'Wie heißt der Präsident der SV Elversberg?','Dominik Holzer|Dietmar Hopp|Bernd Huf|Nils-Ole Book','Sein Vater Frank war vor ihm Präsident. (Stand 2026)','bundesliga.com, Aufstieg Elversberg / Wikipedia (engl.), SV Elversberg'],
 ],
 q26:[ // Fußballjahr 2026 (Neujahrs-Event, jede Frage mit zwei Quellen geprüft am 1.1.2027)
  ['j01',1,'Wer wurde 2026 Weltmeister?','Spanien|Argentinien|Frankreich|England','Spanien schlug Argentinien im Finale mit 1:0 nach Verlängerung. Es ist der zweite WM-Titel nach 2010.','Al Jazeera, Finalbericht 19.7.2026; Wikipedia, FIFA World Cup 2026'],
  ['j02',1,'Welcher Verein gewann 2026 die Champions League?','Paris Saint-Germain|FC Arsenal|FC Bayern|Real Madrid','Paris besiegte Arsenal im Finale mit 4:3 im Elfmeterschießen und verteidigte den Titel.','UEFA.com, Jahresrückblick 2026; Wikipedia, Finale 2026'],
  ['j03',1,'Wer gewann den Ballon d’Or 2026?','Harry Kane|Kylian Mbappé|Lamine Yamal|Rodri','Kane ist der erste englische Sieger seit Michael Owen 2001. Mbappé wurde Zweiter, Yamal Dritter.','UEFA.com, Jahresrückblick 2026; ITV News, 26.10.2026'],
  ['j04',1,'Wer wurde 2026 neuer Bundestrainer?','Jürgen Klopp|Thomas Tuchel|Xabi Alonso|Jürgen Klinsmann','Klopp wurde im Juli 2026 vorgestellt und folgte auf Julian Nagelsmann.','DFB.de, Vorstellung von Jürgen Klopp; bundesliga.com'],
  ['j05',1,'Gegen wen schied Deutschland bei der WM 2026 aus?','Paraguay|Spanien|Marokko|Japan','Im Sechzehntelfinale stand es 1:1 nach Verlängerung, Paraguay gewann 4:3 im Elfmeterschießen.','DFB-Datencenter, 29.6.2026; ZDFheute'],
  ['j06',1,'Wie viele Mannschaften spielten bei der WM 2026 mit?','48|32|40|64','Zum ersten Mal waren es 48 statt 32 Teams. Gespielt wurde in den USA, Mexiko und Kanada.','Wikipedia, FIFA World Cup 2026; Al Jazeera'],
  ['j07',1,'Wer gewann 2026 den DFB-Pokal?','FC Bayern|VfB Stuttgart|Bayer Leverkusen|Borussia Dortmund','Bayern schlug den Titelverteidiger Stuttgart in Berlin mit 3:0. Alle drei Tore schoss Harry Kane.','Wikipedia, DFB-Pokal-Finale 2026; FC Bayern, Kanes Rekordsaison'],
  ['j08',2,'Wer schoss das Siegtor im WM-Finale 2026?','Ferran Torres|Lamine Yamal|Mikel Oyarzabal|Nico Williams','Der eingewechselte Torres traf in der 106. Minute zum 1:0.','Al Jazeera, 20.7.2026; MyJoyOnline, Finalbericht'],
  ['j09',2,'Wer wurde Torschützenkönig der WM 2026?','Kylian Mbappé|Lionel Messi|Erling Haaland|Harry Kane','Mbappé traf zehnmal, Messi kam auf acht Tore. Schon 2022 war Mbappé bester Torschütze.','Al Jazeera, WM-Auszeichnungen 20.7.2026; Wikipedia'],
  ['j10',2,'Wer wurde als bester Spieler der WM 2026 ausgezeichnet?','Rodri|Lionel Messi|Kylian Mbappé|Jude Bellingham','Rodri bekam den Goldenen Ball, Messi den Silbernen und Mbappé den Bronzenen.','Al Jazeera, WM-Auszeichnungen 20.7.2026; Wikipedia'],
  ['j11',2,'In welcher Stadt fand das Finale der Champions League 2026 statt?','Budapest|München|London|Istanbul','Gespielt wurde am 30. Mai in der Puskás Aréna.','UEFA.com, Jahresrückblick 2026; Euronews, 30.5.2026'],
  ['j12',2,'Gegen wen verlor der SC Freiburg 2026 das Finale der Europa League?','Aston Villa|Tottenham Hotspur|AS Rom|Real Betis','Freiburg unterlag in Istanbul mit 0:3.','UEFA.com, Finalbericht 20.5.2026; ZDFheute'],
  ['j13',2,'Welcher Verein wurde 2026 englischer Meister?','FC Arsenal|Manchester City|FC Liverpool|FC Chelsea','Für Arsenal war es der erste Meistertitel seit 2004.','PremierLeague.com; NBC Sports'],
  ['j14',2,'Welcher Verein stieg 2026 zum ersten Mal in die Bundesliga auf?','SV Elversberg|SC Paderborn|Hannover 96|SV Darmstadt 98','Elversberg schaffte den Aufstieg zusammen mit Schalke und Paderborn, die beide schon früher in der Bundesliga waren.','ZDFheute; bundesliga.com'],
  ['j15',2,'Welcher Verein stieg 2026 zum ersten Mal aus der Bundesliga ab?','VfL Wolfsburg|Werder Bremen|1. FC Köln|FC Augsburg','Nach 29 Jahren in der Bundesliga verlor Wolfsburg die Relegation gegen Paderborn.','ZDFheute; Wikipedia, Bundesliga 2025/26'],
  ['j16',2,'Gegen wen machte der FC Barcelona im Mai 2026 die spanische Meisterschaft klar?','Real Madrid|Atlético Madrid|Espanyol Barcelona|FC Villarreal','Barça gewann den Clásico mit 2:0 und holte den 29. Meistertitel.','RTÉ, 10.5.2026; Sports Illustrated'],
  ['j17',3,'Wie viele Tore schoss der FC Bayern in der Bundesliga-Saison 2025/26?','122|101|109|115','Das ist Rekord. Die alte Bestmarke von 101 Toren stammte aus der Saison 1971/72.','bundesliga.com, Zahlen der Saison 2025/26; Wikipedia'],
  ['j18',3,'Wie viele Bundesliga-Tore schoss Harry Kane in der Saison 2025/26?','36|31|41|44','Damit wurde er zum dritten Mal in Folge Torschützenkönig. Der Rekord von Lewandowski (41) blieb bestehen.','FC Bayern, Mai 2026; bundesliga.com, Zahlen der Saison 2025/26'],
  ['j19',3,'Wie endete das Spiel um Platz drei bei der WM 2026 zwischen England und Frankreich?','6:4|2:1|3:0|5:2','England gewann ein Spiel mit zehn Toren und wurde Dritter.','ITV News, 18.7.2026; Al Jazeera'],
  ['j20',3,'Welcher Verein gewann 2026 die Conference League?','Crystal Palace|Rayo Vallecano|AC Florenz|RC Straßburg','Palace schlug Rayo Vallecano in Leipzig mit 1:0, das Tor schoss Jean-Philippe Mateta.','UEFA.com, Finalbericht 27.5.2026; Sky Sports'],
 ],
 qscp:[ // SC Paderborn 07
 ['scp01',1,'Wer schoss 2014 für Paderborn ein Tor aus über 80 Metern?','Moritz Stoppelkamp|Elias Kachunga|Uwe Hünemeier|Alban Meha','Es ist das weiteste Tor der Bundesliga-Geschichte.','bundesliga.com, Vereinsporträt Paderborn / Wikipedia (engl.), SC Paderborn'],
 ['scp02',1,'Wie heißt das Stadion des SC Paderborn?','Home Deluxe Arena|SchücoArena|Vonovia Ruhrstadion|Merkur Spiel-Arena','Früher hieß es Benteler-Arena. (Stand 2026)','teutoburgerwald.de, Home Deluxe Arena / Wikipedia (engl.), Stadion Paderborn'],
 ['scp03',1,'In welchem Jahr stieg Paderborn zum ersten Mal in die Bundesliga auf?','2014|2005|2010|2019','Nach einer Saison ging es wieder runter.','bundesliga.com, Vereinsporträt Paderborn / Wikipedia (engl.), SC Paderborn'],
 ['scp04',1,'Gegen wen gewann Paderborn 2026 die Relegation zur Bundesliga?','VfL Wolfsburg|Hamburger SV|1. FC Heidenheim|FC St. Pauli','2:1 nach Verlängerung im Rückspiel.','mainz05.de, Paderborn im Porträt / zdfheute.de, Relegation 2026'],
 ['scp05',2,'Gegen wen schoss Moritz Stoppelkamp 2014 sein Rekordtor?','Hannover 96|FC Bayern|Hamburger SV|1. FC Köln','Paderborn gewann 2:0.','bundesliga.com, Vereinsporträt Paderborn / Wikipedia (engl.), SC Paderborn'],
 ['scp06',2,'Welcher Trainer stieg 2014 mit Paderborn in die Bundesliga auf?','André Breitenreiter|Steffen Baumgart|Roger Schmidt|Stefan Effenberg','2015 wechselte er zu Schalke.','bundesliga.com, Vereinsporträt Paderborn / Wikipedia (engl.), SC Paderborn'],
 ['scp07',2,'Welcher Trainer führte Paderborn 2018 und 2019 zu zwei Aufstiegen in Folge?','Steffen Baumgart|Lukas Kwasniok|André Breitenreiter|Stefan Effenberg','Von der 3. Liga bis in die Bundesliga.','bundesliga.com, Vereinsporträt Paderborn / Wikipedia (engl.), SC Paderborn'],
 ['scp08',2,'Welcher Trainer stieg 2026 mit Paderborn in die Bundesliga auf?','Ralf Kettemann|Lukas Kwasniok|Vincent Wagner|Steffen Baumgart','Es war seine erste Saison als Cheftrainer im Profifußball.','mainz05.de, Paderborn im Porträt / Wikipedia (engl.), SC Paderborn'],
 ['scp09',2,'Welcher Schiedsrichter manipulierte 2004 das Pokalspiel Paderborn gegen den HSV?','Robert Hoyzer|Felix Brych|Markus Merk|Herbert Fandel','Paderborn gewann 4:2. Danach flog der Wettskandal auf.','sport1.de, zehn Jahre nach Hoyzer / Wikipedia (engl.), SC Paderborn'],
 ['scp10',3,'Wer schoss 2026 in der Verlängerung das Siegtor in der Relegation?','Laurin Curda|Filip Bilbija|Felix Götze|Sven Michel','In der 100. Minute gegen Wolfsburg.','mainz05.de, Paderborn im Porträt / zdfheute.de, Relegation 2026'],
 ['scp11',3,'Aus ungefähr welcher Entfernung traf Moritz Stoppelkamp 2014 gegen Hannover?','82 Meter|61 Meter|70 Meter|95 Meter','Die Straße vor dem Stadion heißt seitdem Stoppelkamp-Allee.','bundesliga.com, Vereinsporträt Paderborn / sport1.de, weitestes Tor'],
 ['scp12',3,'In welchem Jahr entstand der heutige Verein durch eine Fusion?','1985|1907|1963|1997','Der TuS Schloss Neuhaus und der FC Paderborn schlossen sich zusammen.','bundesliga.com, Vereinsporträt Paderborn / Wikipedia (engl.), SC Paderborn'],
 ['scp13',3,'Welcher Verein verlor 2017 seine Lizenz und rettete so Paderborn vor der Regionalliga?','TSV 1860 München|Alemannia Aachen|VfR Aalen|Kickers Offenbach','Zwei Jahre später spielte Paderborn in der Bundesliga.','bundesliga.com, Vereinsporträt Paderborn / bundesliga.com, Rückkehr Paderborn'],
 ],
};

/* ---------- Quiz: Ablauf ---------- */
const QTOPICS=[
 {id:'q26',name:'Fußballjahr 2026',sub:'Was 2026 passiert ist',ic:'gold',em:'🎆',acc:'#7a1f8f',sets:['q26']},
 {id:'qcl',name:'Champions League',sub:'Finals, Rekorde, Legenden',ic:'ball',acc:'#1f5fd1',sets:['qcl']},
 {id:'qde',name:'Bundesliga & DFB',sub:'Meister, Rekorde, Pokal',ic:'goal',acc:'#d0202b',sets:['qde']},
 {id:'qwc',name:"WM, EM & Ballon d'Or",sub:'Turniere und Weltfußballer',ic:'gold',acc:'#0f7a5a',sets:['qwc']},
 {id:'qvr',name:'Vereine',sub:'Alle 18 Bundesligisten, Real, Barça',ic:'goal',acc:'#1f7a3f',sets:['qfcb','qbvb','qfca','qsvw','qsve','qsge','qscf','qhsv','qtsg','qkoe','qrbl','qb04','qm05','qbmg','qscp','qs04','qvfb','qfcu','qrma','qbar'],
  clubs:[{id:'qfcb',name:'FC Bayern',ic:'goal',acc:'#dc052d',g:'Bundesliga'},
   {id:'qbvb',name:'Borussia Dortmund',ic:'goal',acc:'#c9a400',g:'Bundesliga'},
   {id:'qfca',name:'FC Augsburg',ic:'goal',acc:'#a8322d',g:'Bundesliga'},
   {id:'qsvw',name:'Werder Bremen',ic:'goal',acc:'#1d8a4e',g:'Bundesliga'},
   {id:'qsve',name:'SV Elversberg',ic:'goal',acc:'#2f3f4a',g:'Bundesliga'},
   {id:'qsge',name:'Eintracht Frankfurt',ic:'goal',acc:'#c8102e',g:'Bundesliga'},
   {id:'qscf',name:'SC Freiburg',ic:'goal',acc:'#8f1d22',g:'Bundesliga'},
   {id:'qhsv',name:'Hamburger SV',ic:'goal',acc:'#0a4f9e',g:'Bundesliga'},
   {id:'qtsg',name:'TSG Hoffenheim',ic:'goal',acc:'#1c63b7',g:'Bundesliga'},
   {id:'qkoe',name:'1. FC Köln',ic:'goal',acc:'#d3202a',g:'Bundesliga'},
   {id:'qrbl',name:'RB Leipzig',ic:'goal',acc:'#c4122f',g:'Bundesliga'},
   {id:'qb04',name:'Bayer Leverkusen',ic:'goal',acc:'#b3151b',g:'Bundesliga'},
   {id:'qm05',name:'Mainz 05',ic:'goal',acc:'#b5123a',g:'Bundesliga'},
   {id:'qbmg',name:'Borussia M’gladbach',ic:'goal',acc:'#23754a',g:'Bundesliga'},
   {id:'qscp',name:'SC Paderborn',ic:'goal',acc:'#0b5fa5',g:'Bundesliga'},
   {id:'qs04',name:'FC Schalke 04',ic:'goal',acc:'#0a4ea2',g:'Bundesliga'},
   {id:'qvfb',name:'VfB Stuttgart',ic:'goal',acc:'#b8292f',g:'Bundesliga'},
   {id:'qfcu',name:'Union Berlin',ic:'goal',acc:'#b01020',g:'Bundesliga'},
   {id:'qrma',name:'Real Madrid',ic:'ball',acc:'#4b4f9a',g:'International'},
   {id:'qbar',name:'FC Barcelona',ic:'ball',acc:'#a50044',g:'International'}]},
 /* Mix: feste Auswahl, sonst bestünde er zu zwei Dritteln aus Fragen zu einzelnen Vereinen */
 {id:'qmix',name:'Mix',sub:'Alles durcheinander',ic:'cup',acc:'#5b3cc4',sets:['qcl','qde','qwc','qfcb','qbvb','qrma','qbar']}];
const QN=10,QTIMES=[0,10,15,20],LVL=['','Leicht','Mittel','Schwer'];
/* Ballwissen: 0–1000 wie beim Boxautomaten. = Anteil der möglichen Punkte (Leicht 1, Mittel 2, Schwer 3) × 1000 */
const TIERS=[[950,'Legende','Der Thron gehört dir.'],[850,'Weltklasse','Da wackelt der Thron schon.'],[700,'Nationalspieler','Du gehörst in den Kader.'],
 [550,'Kapitän','Du führst die Mannschaft an.'],[400,'Stammspieler','Solide – du stehst in der Startelf.'],[250,'Kreisliga-Kicker','Da geht noch was.'],
 [100,'Bankwärmer','Erst mal von der Bank zuschauen.'],[0,'Noob','Du bist noch ein Noob.']];
const bw=r=>r.max?Math.round(1000*r.pts/r.max):0, tier=v=>TIERS.find(t=>v>=t[0]);
if(!document.getElementById('bwcss')){const st=document.createElement('style');st.id='bwcss';st.textContent=`
.bw{margin:14px 0 4px;padding:16px;border-radius:16px;background:linear-gradient(180deg,#0d2a19,#04110a);color:#fff;border:2px solid #f4c40066}
.bw .bwl{font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.75}
.bw .bwn{font-family:Archivo,Impact,sans-serif;font-weight:900;font-size:clamp(56px,16vw,84px);line-height:1;color:#f4ff5f;font-variant-numeric:tabular-nums}
.bw .bwn small{font-size:.32em;color:#fff;opacity:.6}
.bw .bwt{font-family:Archivo,sans-serif;font-weight:900;font-size:22px;margin-top:2px}.bw .bwq{opacity:.8;font-size:15px}
.bw .bwbar{position:relative;height:14px;border-radius:7px;background:#ffffff22;margin:12px 0 4px;overflow:hidden}
.bw .bwbar i{position:absolute;inset:0 auto 0 0;width:0;background:linear-gradient(90deg,#1f9a4f,#f4c400,#ff4d4d);transition:width 1.2s cubic-bezier(.2,.8,.2,1)}
.bw ol{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:3px;font-size:14px}
.bw li{display:flex;justify-content:space-between;gap:10px;padding:3px 8px;border-radius:8px;opacity:.55}
.bw li.on{opacity:1;background:#f4c400;color:#111;font-weight:800}
.bw li b{font-variant-numeric:tabular-nums;font-weight:600}
.qch{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:#f4c40022;border:1px solid #f4c40088;font-weight:600}
@media (prefers-reduced-motion:reduce){.bw .bwbar i{transition:none}}`;document.head.appendChild(st)}
const qCount=sets=>sets.reduce((a,k)=>a+QSETS[k].length,0);
S.qtime=S.qtime??15;S.qs=S.qs||{};S.qseen=S.qseen||[];
/* Lokaler Wissensstand pro Thema: beantwortet, richtig, Punkte, Bestwert (nur auf diesem Gerät) */
const qStat=id=>S.qs[id]||{a:0,c:0,p:0,best:0};
const qStatLine=id=>{const s=qStat(id);return s.a?`${Math.round(100*s.c/s.a)} % richtig · ${s.a} beantwortet`:''};
/* Legenden-Quiz: Belohnung ab 30 Tagen Flamme (Fragen in flamme.js), steht nicht in der Themenauswahl */
if(window.FanthronLegend)QSETS.qleg=window.FanthronLegend;
const QLEG={id:'qleg',name:'Legenden-Quiz',sub:'Besonders schwer',ic:'gold',acc:'#7d8a94',sets:['qleg']};
/* Fehlertrainer (lernen.js): Runde aus falsch beantworteten Fragen, zählt nicht für Themen-Stände */
const QTRAIN={id:'qtrain',name:'Fehlertrainer',ic:'goal',acc:'#b8730a',sets:[]};
const qFind=id=>id==='qleg'?QLEG:id==='qtrain'?QTRAIN:QTOPICS.find(t=>t.id===id);
const qClubName=id=>{for(const t of QTOPICS)for(const c of t.clubs||[])if(c.id===id)return c;return null};
const QCLUBS=QTOPICS.find(t=>t.id==='qvr').clubs;
/* Vereinskacheln, nach Gruppe (Bundesliga, International) */
const QAB={qfcb:'FCB',qbvb:'BVB',qfca:'FCA',qsvw:'SVW',qsve:'SVE',qsge:'SGE',qscf:'SCF',qhsv:'HSV',qtsg:'TSG',qkoe:'KOE',qrbl:'RBL',qb04:'B04',qm05:'M05',qbmg:'BMG',qscp:'SCP',qs04:'S04',qvfb:'VFB',qfcu:'FCU',qrma:'RMA',qbar:'FCB'};
const qClubTiles=(clubs,act,cnt)=>`<input class="find" type="search" placeholder="Verein suchen" aria-label="Verein suchen"><p class="setq" id="nofind" hidden>Diesen Verein gibt es hier noch nicht.</p>`+[...new Set(clubs.map(c=>c.g))].map(g=>`<h2 class="sec">${g}</h2><div class="tiles cls">${clubs.filter(c=>c.g===g).map(c=>tile({...c,sub:'',n:cnt(c.id)?'':QSETS[c.id].length+' Fragen',ab:QAB[c.id]||c.name.slice(0,3).toUpperCase(),act,cnt:cnt(c.id).split(' · ')[0]})).join('')}</div>`).join('');
const qBest=id=>{const s=qStat(id);return s.bs!=null?`Bestwert ${s.bs}`:''};
function renderQ(v){
 if(v==='qk')return `<h1>Kenne deinen Verein</h1><p class="setq">Wähle deinen Verein: zehn Fragen, von leicht bis schwer. Am Ende bekommst du dein Ballwissen von 0 bis 1000.</p>
  ${qClubTiles(QCLUBS,'Qkclub',qBest)}
  <p class="note">Vereinsduell (Fans gegen Fans) kommt später. Bis dahin: nach der Runde einen Freund mit denselben Fragen herausfordern.</p>`;
 if(v==='qtopics')return `<h1>Quiz</h1><p class="setq">Zehn Fragen pro Runde, vier Antworten, von leicht bis schwer. Schwere Fragen bringen mehr Punkte.</p>
  <div class="tiles">${QTOPICS.map(t=>tile({...t,n:qCount(t.sets)+' Fragen',act:'Qtopic',cnt:qStatLine(t.id)})).join('')}</div>`;
 if(v==='qclubs'){const t=qFind(NAV().topic);
  return crumb('Quiz › '+esc(t.name))+`<h1>${esc(t.name)}</h1><p class="setq">Wähle deinen Verein.</p>
  ${qClubTiles(t.clubs,'Qclub',qStatLine)}`}
 if(v==='qsetup'){const t=qFind(NAV().topic),c=NAV().club?qClubName(NAV().club):null,name=c?c.name:t.name;
  const n=Math.min(QN,qCount(c?[c.id]:t.sets)),st=qStat(c?c.id:t.id);
  return crumb((NAV().k?'Kenne deinen Verein':'Quiz › '+esc(t.name))+(c?' › '+esc(c.name):''))+`<h1>${esc(name)}</h1><p class="setq">${n} Fragen. Leicht = 1 Punkt, Mittel = 2, Schwer = 3. Am Ende siehst du dein Ballwissen von 0 bis 1000. Fragen, die du schon hattest, kommen erst wieder, wenn alle durch sind.</p>
  ${st.a?`<p class="setq">Dein Stand hier: ${Math.round(100*st.c/st.a)} % richtig, ${st.a} Fragen beantwortet${st.bs!=null?`, bestes Ballwissen ${st.bs}`:''}.</p>`:''}
  <div class="lbl" id="lblQT">Zeit pro Frage</div><div class="chips" role="group" aria-labelledby="lblQT">${QTIMES.map(x=>`<button class="tab" type="button" data-act="Qtime" data-t="${x}" aria-pressed="${S.qtime===x}">${x?x+' Sek.':'Ohne Zeit'}</button>`).join('')}</div>
  <button class="play" type="button" data-act="Qplay">Quiz starten</button>
  <p class="note">Tasten 1 bis 4 wählen eine Antwort, Enter geht weiter. Dein Stand wird nur auf diesem Gerät gespeichert.</p>`}
 return '';
}
const qHome=()=>NAV().topic==='qleg'?{v:'flame'}:NAV().topic==='qtrain'?{v:'learn'}:NAV().k?{v:'qk'}:NAV().club?{v:'qclubs',topic:NAV().topic}:{v:'qtopics'};
function qBack(){const v=NAV().v;go(v==='qsetup'?qHome():v==='qclubs'?{v:'qtopics'}:{v:'home'})}
function qAct(a,b){
 if(a==='Qtopic'){const t=qFind(b.dataset.id);go(t.clubs?{v:'qclubs',topic:t.id}:{v:'qsetup',topic:t.id})}
 else if(a==='Qclub')go({v:'qsetup',topic:NAV().topic,club:b.dataset.id});
 else if(a==='Qkclub')go({v:'qsetup',topic:'qvr',club:b.dataset.id,k:true});
 else if(a==='Qtime'){S.qtime=+b.dataset.t;save(S);render()}
 else if(a==='Qplay')qStart();
 else if(a==='Qevent')evStart();
}
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* Runde: ungesehene Fragen zuerst, gemischt; danach nach Schwierigkeit sortiert (leicht → schwer) */
let QR=null,qtmr=null;
function stopQ(){clearInterval(qtmr);qtmr=null}
function qStart(ch){
 if(NAV().topic==='qtrain'){LN().train();return}
 if(!(ch&&ch.ids))ch=null;
 const t=qFind(NAV().topic),c=NAV().club?qClubName(NAV().club):null,sets=c?[c.id]:t.sets;
 const pool=sets.flatMap(k=>QSETS[k].map(q=>({q,set:k})));
 if(ch){const pk=ch.ids.map(id=>pool.find(x=>x.q[0]===id)).filter(Boolean);if(pk.length)return qRun(t,c,pk,ch)}
 let fresh=pool.filter(x=>!S.qseen.includes(x.q[0]));
 if(fresh.length<Math.min(QN,pool.length)){const ids=new Set(pool.map(x=>x.q[0]));S.qseen=S.qseen.filter(id=>!ids.has(id));fresh=pool}
 const pick=[...shuf(fresh).slice(0,QN)];
 if(pick.length<Math.min(QN,pool.length))pick.push(...shuf(pool.filter(x=>!pick.includes(x))).slice(0,Math.min(QN,pool.length)-pick.length));
 pick.sort((x,y)=>x.q[1]-y.q[1]);
 qRun(t,c,pick,null)}
function qRun(t,c,pick,ch){
 QR={ch,tr:t.id==='qtrain',lr:[],k:!!NAV().k,id:c?c.id:t.id,topic:t.id,name:c?c.name:t.name,acc:(c||t).acc,ic:(c||t).ic,qs:pick.map(x=>{const o=x.q[3].split('|');return{q:x.q,opts:shuf(o),right:o[0]}}),i:0,res:[],pts:0,max:pick.reduce((a,x)=>a+x.q[1],0),limit:S.qtime};
 $('qcrumb').textContent=t.id==='qleg'?'Zur Flamme':QR.tr?'Zu „Mein Wissen“':NAV().k?'Zur Vereinsauswahl':'Zur Themenauswahl'; $('start').hidden=true;$('game').hidden=true;$('quiz').hidden=false;document.querySelector('.party')?.remove();
 document.documentElement.style.setProperty('--acc',QR.acc);
 $('qbadge').innerHTML=ICON[QR.ic]+esc((QR.k?'Kenne deinen Verein · ':'Quiz · ')+QR.name);$('qback').textContent=t.id==='qleg'?'Zur Flamme':QR.tr?'Mein Wissen':QR.k?'Anderer Verein':'Anderes Thema';
 if(ch){$('qfb').innerHTML='';const b=document.createElement('p');b.className='qch';b.id='qchb';b.textContent=`Herausforderung: Schlag ${ch.n}/${pick.length} (Ballwissen ${ch.s}) mit denselben Fragen!`;document.getElementById('qchb')?.remove();$('qplay').prepend(b)}else document.getElementById('qchb')?.remove();$('qend').classList.remove('on','win');$('qend').classList.toggle('train',QR.tr);$('qplay').hidden=false;
 qShow();scrollTo({top:0});
}
function qShow(){
 const r=QR,x=r.qs[r.i];r.answered=false;
 $('qprog').innerHTML=r.qs.map((_,k)=>`<span class="qd ${k<r.res.length?(r.res[k]?'ok':'no'):k===r.i?'now':''}"></span>`).join('')+`<span class="qn">Frage ${r.i+1} von ${r.qs.length}</span>`;
 $('qlvl').textContent=LVL[x.q[1]]+' · '+x.q[1]+(x.q[1]===1?' Punkt':' Punkte');$('qlvl').dataset.l=x.q[1];
 $('qtext').textContent=x.q[2];
 $('qopts').innerHTML=x.opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}"><span class="ok2">${k+1}</span><span>${esc(o)}</span></button>`).join('');
 $('qfb').innerHTML='';$('qfb').className='qfb';$('qnext').hidden=true;const qr=document.getElementById('qrep');if(qr)qr.hidden=true;
 stopQ();$('qtimer').hidden=!r.limit;
 if(r.limit){r.deadline=Date.now()+r.limit*1000;qTick();qtmr=setInterval(qTick,200)}
 setTimeout(()=>$('qopts').querySelector('.opt')?.focus({preventScroll:true}),30);
}
function qTick(){const left=Math.max(0,Math.ceil((QR.deadline-Date.now())/1000));$('qtimer').textContent=`0:${pad(left)}`;$('qtimer').classList.toggle('low',left<=3&&!QR.answered);if(left<=0&&!QR.answered)qAnswer(-1)}
function qAnswer(k){
 const r=QR;if(!r||r.answered)return;r.answered=true;stopQ();$('qtimer').classList.remove('low');
 const x=r.qs[r.i],ok=k>=0&&x.opts[k]===x.right;r.res.push(ok);if(ok)r.pts+=x.q[1];
 $('qopts').querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(x.opts[j]===x.right)b.classList.add('right');else if(j===k)b.classList.add('wrong')});
 $('qfb').className='qfb '+(ok?'good':'bad');
 const lr=LN()?.answer(x.q[0],ok)||'';r.lr.push(lr);
 $('qfb').innerHTML=`<b>${ok?'Richtig!':k<0?'Zeit abgelaufen.':'Leider falsch.'}</b> ${ok?'':`Richtig ist: ${esc(x.right)}. `}${esc(x.q[4])}<small>Quelle: ${esc(x.q[5])}</small>${LN()?.fact(x.q[0])||''}${LN()?.line(lr)||''}`;
 /* Stand speichern */
 if(!S.qseen.includes(x.q[0]))S.qseen.push(x.q[0]);
 if(!r.tr)[r.id,r.topic].filter((v,i,a)=>a.indexOf(v)===i).forEach(id=>{const s=qStat(id);s.a++;if(ok){s.c++;s.p+=x.q[1]}S.qs[id]=s});
 save(S);
 document.getElementById('qrep').hidden=false;$('qnext').hidden=false;$('qnext').textContent=r.i+1<r.qs.length?'Weiter →':'Ergebnis →';$('qnext').focus({preventScroll:true});
 $('qprog').querySelectorAll('.qd')[r.i].className='qd '+(ok?'ok':'no');
}
function qEnd(){
 const r=QR,n=r.res.filter(Boolean).length,N=r.qs.length,all=n===N;stopQ();
 const sc=bw(r),ti=tier(sc);r.sc=sc;
 if(!r.tr)[r.id,r.topic].filter((v,i,a)=>a.indexOf(v)===i).forEach(id=>{const s=qStat(id);s.best=Math.max(s.best,r.pts);s.bs=Math.max(s.bs??0,sc);S.qs[id]=s});save(S);
 $('qplay').hidden=true;$('qtimer').hidden=true;
 $('qendT').textContent=all?'Perfekt – Thron gesichert!':n>=7?`${n} von ${N} – stark!`:n>=4?`${n} von ${N} – solide.`:`${n} von ${N}`;
 const st=qStat(r.id);
 $('qendS').textContent=`${r.pts} von ${r.max} Punkten.`+(st.a?` Dein Stand in „${r.name}“: ${Math.round(100*st.c/st.a)} % richtig aus ${st.a} Fragen, bestes Ballwissen ${st.bs}.`:'');
 if(r.tr)$('qendS').textContent=LN().endLine(r.lr);
 $('qagain').textContent=r.tr?'Weiter üben':'Neue Runde';$('qagain').hidden=r.tr&&!LN().due().length;{const b=document.getElementById('qfix'),d=LN()?.due().length||0;b.hidden=r.tr||!d;b.textContent=`🎯 ${d} im Fehlertrainer`}
 let m=document.getElementById('bwm');if(!m){m=document.createElement('div');m.id='bwm';$('qendS').after(m)}
 m.className='bw';m.innerHTML=`<div class="bwl">Dein Ballwissen</div><div class="bwn"><span id="bwv">0</span><small> / 1000</small></div>
  <div class="bwt">${esc(ti[1])}</div><div class="bwq">${esc(ti[2])}</div><div class="bwbar"><i></i></div>
  <ol>${TIERS.map((x,k)=>`<li class="${x===ti?'on':''}"><span>${esc(x[1])}</span><b>${x[0]}–${k?TIERS[k-1][0]-1:1000}</b></li>`).join('')}</ol>`+
  (r.ch?`<p class="qch">${n>r.ch.n?`Gewonnen! Du hast ${n}/${N}, dein Herausforderer ${r.ch.n}/${N}.`:n===r.ch.n?`Unentschieden: ${n}/${N} – wie dein Herausforderer.`:`Verloren: ${n}/${N}, dein Herausforderer hatte ${r.ch.n}/${N}.`}</p>`:'');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const i=m.querySelector('.bwbar i');if(i)i.style.width=sc/10+'%'}));
 {const el=document.getElementById('bwv'),t0=performance.now(),D=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1200;
  const step=now=>{const p=D?Math.min(1,(now-t0)/D):1;el.textContent=Math.round(sc*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
 document.getElementById('qchb')?.remove();
 $('qendG').innerHTML=r.res.map(ok=>`<span class="qd ${ok?'ok':'no'}"></span>`).join('');
 $('qend').classList.add('on');$('qend').classList.toggle('win',all);scrollTo({top:0});
 if(all)party(`${N} von ${N} · Quiz ${r.name}`);
}
$('qopts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(b)qAnswer(+b.dataset.k)});
$('qnext').addEventListener('click',()=>{if(!QR)return;if(QR.i+1<QR.qs.length){QR.i++;qShow();/* nach langem Text zurück zur nächsten Frage */const y=$('qplay').getBoundingClientRect().top;if(y<0)scrollBy(0,y)}else qEnd()});
document.addEventListener('keydown',e=>{if($('quiz').hidden||!QR||$('qplay').hidden||document.querySelector('.sheet'))return;
 if(!QR.answered&&/^[1-4]$/.test(e.key)&&+e.key<=QR.qs[QR.i].opts.length){e.preventDefault();qAnswer(+e.key-1)}});
{const b=document.createElement('button');b.className='btn ghost';b.id='qfix';b.type='button';b.hidden=true;$('qagain').before(b);b.addEventListener('click',()=>LN().train())}
$('qagain').addEventListener('click',()=>qStart());
$('qback').addEventListener('click',()=>go(qHome()));
$('qquit').addEventListener('click',()=>{stopQ();go(qHome())});
$('qtopb').addEventListener('click',()=>{stopQ();go(qHome())});
/* Fehler melden: aktuelle Frage mit richtiger Antwort, Erklärung und Quelle */
{const b=document.createElement('button');b.className='repb';b.id='qrep';b.type='button';b.textContent='⚑ Fehler in dieser Frage melden';b.hidden=true;$('qquit').after(b);
 b.addEventListener('click',()=>{if(!QR)return;const x=QR.qs[QR.i];report({kind:(QR.k?'Kenne deinen Verein':'Quiz')+' · '+QR.name,id:x.q[0],title:x.q[2],text:`Richtig laut Fanthron: ${x.right}\nAntworten: ${x.q[3].split('|').join(' / ')}\nErklärung: ${x.q[4]}`,src:x.q[5]})})}
/* Herausforderung: Link mit Thema, Fragen-IDs, Ergebnis. Der Freund bekommt dieselben Fragen. */
const SITE='https://fanthron.de/';
const qLink=()=>{const r=QR;return SITE+'#duell='+encodeURIComponent([r.id,r.qs.map(x=>x.q[0]).join('.'),r.res.filter(Boolean).length,r.sc??bw(r)].join('~'))};
{const b=document.createElement('button');b.className='btn';b.id='qduel';b.type='button';b.textContent='Freund herausfordern';$('qimg').after(b);
 b.addEventListener('click',async()=>{const r=QR,n=r.res.filter(Boolean).length;
  const t=`Ich habe ${n}/${r.qs.length} im Fanthron-Quiz „${r.name}“ (Ballwissen ${r.sc}). Schlag meine ${n}/${r.qs.length} – gleiche Fragen: ${qLink()}`;
  try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(t);b.textContent='Link kopiert!'}catch{b.textContent='Kopieren nicht möglich'}setTimeout(()=>b.textContent='Freund herausfordern',1800)})}
/* ---------- Event: großer Hinweis beim Start und Banner auf der Startseite, nur von–bis. Danach bleibt das Thema normal im Quiz. ---------- */
const EV={id:'q26',from:'2027-01-01',to:'2027-01-10',end:'10. Januar',hash:'#2026'};
const evDay=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const evOn=()=>evDay()>=EV.from&&evDay()<=EV.to;
const evStart=()=>{go({v:'qsetup',topic:EV.id});qStart()};
function evCard(){if(!evOn())return '';const s=qStat(EV.id);
 return `<button class="evb" type="button" data-act="Qevent"><span class="eve" aria-hidden="true">🎆</span><span class="evt"><small>Neujahrs-Quiz · bis ${EV.to.slice(8)}.1.</small><b>Fußballjahr 2026</b><small>${s.bs!=null?`Dein bestes Ballwissen: ${s.bs} von 1000`:'Was weißt du noch?'}</small></span><span class="go">${s.bs!=null?'Nochmal':'Spielen'}</span></button>`}
/* Höchstens einmal am Tag und nur, bis das Quiz einmal zu Ende gespielt ist */
function evPop(){if(!evOn()||S.evd===evDay()||qStat(EV.id).bs!=null)return;S.evd=evDay();save(S);
 const d=document.createElement('div');d.className='sheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','evT');
 d.innerHTML=`<div class="box evp"><div class="evf" aria-hidden="true">🎆</div><p class="evk">Neujahrs-Event bis ${EV.end}</p><h2 id="evT">Das Fußballjahr 2026</h2>
 <p class="evq">Wer schoss das Siegtor im WM-Finale? Wer stieg zum ersten Mal ab? Zehn Fragen zeigen, was du noch weißt.</p>
 <button class="play" type="button" data-p>Jetzt spielen</button><button class="linkb" type="button" data-x>Später</button></div>`;
 const close=()=>{d.remove();document.removeEventListener('keydown',k)};
 function k(e){if(e.key==='Escape')close();else if(e.key==='Tab'){const b=[...d.querySelectorAll('button')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}}
 d.addEventListener('click',e=>{if(e.target.closest('[data-p]')){close();evStart()}else if(e.target===d||e.target.closest('[data-x]'))close()});
 document.addEventListener('keydown',k);document.body.appendChild(d);d.querySelector('[data-p]').focus({preventScroll:true})}
{const st=document.createElement('style');st.textContent=`
.evb{display:flex;align-items:center;gap:12px;width:100%;margin:14px 0 0;padding:14px;border:2px solid #f4c400;border-radius:18px;background:linear-gradient(120deg,#1a0b3d,#5b1670);color:#fff;font:inherit;text-align:left;cursor:pointer}
.evb:hover{filter:brightness(1.12)}.evb:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.evb .eve{flex:none;font-size:34px;line-height:1}.evb .evt{flex:1;min-width:0}.evb small{display:block;font-size:13px;line-height:1.35;color:#ffffffd0}
.evb b{display:block;font-family:Archivo,sans-serif;font-stretch:108%;font-weight:900;font-size:18px;line-height:1.15;margin:1px 0}
.evb .go{flex:none;padding:8px 14px;border-radius:999px;background:#f4c400;color:#111;font-weight:700;font-size:14px}
.sheet .box.evp{padding:26px 20px 14px;border:2px solid #f4c400;background:radial-gradient(90% 50% at 50% 0,#a3369a99,transparent),linear-gradient(180deg,#1a0b3d,#3c0f55);color:#fff}
.evp .evf{font-size:72px;line-height:1}.sheet .box.evp p{color:#ffffffe0}.sheet .box.evp .evk{margin:12px 0 6px;font-size:14px;font-weight:700;color:#ffe680}
.sheet .box.evp h2{margin:0;text-align:center;font-size:clamp(32px,9vw,40px);line-height:1.05;font-weight:900}.sheet .box.evp .evq{margin:12px 0 0;font-size:16px;line-height:1.45;text-wrap:pretty}
.evp .play{margin-top:20px}.evp .play:focus-visible{outline-color:#fff}.evp .linkb{margin-top:4px;padding:10px 20px;font-size:15px}
@media(prefers-reduced-motion:no-preference){.sheet .box.evp{animation:evin .35s cubic-bezier(.2,1.2,.4,1)}@keyframes evin{from{opacity:0;transform:scale(.92)}}}`;document.head.appendChild(st)}
function checkHash(h){
 h=h??location.hash;
 if(!h){evPop();return false}
 if(h===EV.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch{}evStart();return true}
 const m=/^#duell=(.+)$/.exec(h||'');if(!m)return false;
 let p;try{p=decodeURIComponent(m[1]).split('~')}catch{return false}
 const [id,ids,n,sc]=p;if(!id||!ids)return false;
 const club=qClubName(id),t=club?qFind('qvr'):qFind(id);if(!t)return false;
 try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 go(club?{v:'qsetup',topic:'qvr',club:id,k:true}:{v:'qsetup',topic:id});
 qStart({ids:ids.split('.').slice(0,QN),n:Math.max(0,Math.min(QN,+n||0)),s:Math.max(0,Math.min(1000,+sc||0))});return true}
const qText=()=>{const r=QR,n=r.res.filter(Boolean).length,sc=r.sc??bw(r);return `Fanthron ${r.k?'Kenne deinen Verein':'Quiz'} · ${r.name}\n${r.res.map(o=>o?'🟩':'🟥').join('')} ${n}/${r.qs.length}\nBallwissen ${sc}/1000 · ${tier(sc)[1]}${r.limit?' · '+r.limit+' s pro Frage':''}\nSchlag meine ${n}/${r.qs.length} mit denselben Fragen: ${qLink()}`};
$('qcopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(qText());$('qcopy').textContent='Kopiert!'}catch{$('qcopy').textContent='Kopieren nicht möglich'}setTimeout(()=>$('qcopy').textContent='Text kopieren',1800)});
/* Ergebnisbild 1080×1920 – ohne Fragen und Antworten */
async function makeQuizImage(){
 try{await document.fonts.load('900 80px Archivo');await document.fonts.load('600 40px Inter')}catch{}
 const r=QR,W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 const N=r.qs.length,n=r.res.filter(Boolean).length,all=n===N;
 let g=c.createLinearGradient(0,0,0,H);{const k=window.FanthronLook?.g||['#0d2a19','#04110a'];g.addColorStop(0,k[0]);g.addColorStop(1,k[1])}c.fillStyle=g;c.fillRect(0,0,W,H);
 g=c.createRadialGradient(W/2,-200,50,W/2,-200,1300);g.addColorStop(0,'rgba(255,251,224,.35)');g.addColorStop(1,'rgba(255,251,224,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle=r.acc;c.fillRect(0,0,W,18);window.FanthronLook?.crown(c,W);
 c.font='900 64px Archivo, Impact, sans-serif';const a='FAN',b='THRON',wa=c.measureText(a).width,wb=c.measureText(b).width;
 c.textAlign='left';c.fillStyle='#fff';c.fillText(a,W/2-(wa+wb)/2,150);c.fillStyle='#f4ff5f';c.fillText(b,W/2-(wa+wb)/2+wa,150);
 c.textAlign='center';c.fillStyle='rgba(255,255,255,.75)';c.font='600 40px Inter, sans-serif';c.fillText(r.k?'Kenne deinen Verein':'Quiz',W/2,215);
 let bs=54;do{c.font=`800 ${bs}px Archivo, sans-serif`;bs-=2}while(c.measureText(r.name).width>820&&bs>28);const lw=c.measureText(r.name).width+80;rr(c,W/2-lw/2,270,lw,90,45);c.fillStyle=r.acc;c.fill();c.fillStyle='#fff';c.fillText(r.name,W/2,333);
 c.fillStyle='#f4ff5f';c.font='900 260px Archivo, Impact, sans-serif';c.fillText(`${n}/${N}`,W/2,640);
 c.fillStyle='#fff';c.font='900 64px Archivo, Impact, sans-serif';c.fillText(all?'THRON GESICHERT!':n>=7?'STARK!':'NÄCHSTES MAL!',W/2,740);
 const cols=5,sz=150,gap=30,x0=(W-(cols*sz+(cols-1)*gap))/2;
 r.res.forEach((ok,k)=>{const x=x0+(k%cols)*(sz+gap),y=840+Math.floor(k/cols)*(sz+gap);rr(c,x,y,sz,sz,28);c.fillStyle=ok?'#1f7a3f':'#7a1f1f';c.fill();
  c.fillStyle='#fff';c.font='900 64px Archivo, sans-serif';c.fillText(ok?'✓':'✗',x+sz/2,y+sz/2+22)});
 {const sc=r.sc??bw(r),ti=tier(sc),bx=140,bw2=W-280,by=1430;
 c.fillStyle='rgba(255,255,255,.75)';c.font='700 40px Inter, sans-serif';c.fillText('BALLWISSEN',W/2,1250);
 c.fillStyle='#f4ff5f';c.font='900 150px Archivo, Impact, sans-serif';const sw=c.measureText(String(sc)).width;c.fillText(String(sc),W/2-60,1395);
 c.fillStyle='rgba(255,255,255,.6)';c.font='800 52px Archivo, sans-serif';c.textAlign='left';c.fillText('/1000',W/2-60+sw/2+20,1395);c.textAlign='center';
 c.font='900 150px Archivo, Impact, sans-serif';
 rr(c,bx,by,bw2,34,17);c.fillStyle='rgba(255,255,255,.15)';c.fill();
 if(sc>0){const gg=c.createLinearGradient(bx,0,bx+bw2,0);gg.addColorStop(0,'#1f9a4f');gg.addColorStop(.6,'#f4c400');gg.addColorStop(1,'#ff4d4d');rr(c,bx,by,Math.max(34,bw2*sc/1000),34,17);c.fillStyle=gg;c.fill()}
 c.fillStyle='#fff';c.font='900 70px Archivo, Impact, sans-serif';c.fillText(ti[1].toUpperCase(),W/2,1560);
 c.fillStyle='rgba(255,255,255,.8)';c.font='600 40px Inter, sans-serif';c.fillText(ti[2]+(r.limit?` · ${r.limit} s pro Frage`:''),W/2,1625)}
 const ft=`Schlag meine ${n}/${N}! fanthron.de`;let fs=50;do{c.font=`900 ${fs}px Archivo, sans-serif`;fs-=2}while(c.measureText(ft).width>820&&fs>24);const pw=c.measureText(ft).width+100;c.fillStyle='#f4c400';rr(c,W/2-pw/2,1710,pw,110,55);c.fill();c.fillStyle='#111';c.fillText(ft,W/2,1782);
 return cv;}
$('qimg').addEventListener('click',async()=>{const cv=await makeQuizImage();
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const file=blob&&new File([blob],`fanthron-quiz-${QR.id}.png`,{type:'image/png'});
 try{if(file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:`Schlag meine ${QR.res.filter(Boolean).length}/${QR.qs.length} mit denselben Fragen: ${qLink()}`});return}}catch(e){if(e&&e.name==='AbortError')return}
 const url=cv.toDataURL('image/png');const d=document.createElement('div');d.className='sheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Ergebnisbild');
 d.innerHTML=`<div class="box"><img alt="Ergebnisbild: ${QR.res.filter(Boolean).length} von ${QR.qs.length}, Quiz ${esc(QR.name)}" src="${url}"><p>Lange drücken bzw. Rechtsklick, um das Bild zu speichern – dann in TikTok oder Instagram hochladen.</p><div class="acts"><button class="btn ghost" type="button" data-x>Schließen</button></div></div>`;
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.remove()});
 document.addEventListener('keydown',function k(e){if(e.key==='Escape'){d.remove();document.removeEventListener('keydown',k)}});
 document.body.appendChild(d);d.querySelector('[data-x]').focus();});

return {evCard,renderQ,qAct,qBack,stopQ,checkHash,sets:QSETS,clubs:QCLUBS,tier,train:p=>qRun(QTRAIN,null,p,null)};
};
