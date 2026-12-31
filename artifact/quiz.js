/* Fanthron – Quiz-Modus. Fragen oben in QSETS, Ablauf darunter.
   Wird von index.html mit FanthronQuiz({...}) gestartet. */
window.FanthronQuiz=function(X){
const {S,save,esc,go,crumb,tile,ICON,pad,rr,party,$,render}=X;const report=X.report||(()=>{});const NAV=X.nav;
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
 ['fb20',3,'Wie oft ist der FC Barcelona spanischer Meister? (Stand 2026)','29|26|27|33','Zuletzt 2025 und 2026.','Wikipedia „List of Spanish football champions“']]
};

/* ---------- Quiz: Ablauf ---------- */
const QTOPICS=[
 {id:'qcl',name:'Champions League',sub:'Finals, Rekorde, Legenden',ic:'ball',acc:'#1f5fd1',sets:['qcl']},
 {id:'qde',name:'Bundesliga & DFB',sub:'Meister, Rekorde, Pokal',ic:'goal',acc:'#d0202b',sets:['qde']},
 {id:'qwc',name:"WM, EM & Ballon d'Or",sub:'Turniere und Weltfußballer',ic:'gold',acc:'#0f7a5a',sets:['qwc']},
 {id:'qvr',name:'Vereine',sub:'Bayern, BVB, Real, Barça',ic:'goal',acc:'#1f7a3f',sets:['qfcb','qbvb','qrma','qbar'],
  clubs:[{id:'qfcb',name:'FC Bayern',ic:'goal',acc:'#dc052d'},{id:'qbvb',name:'Borussia Dortmund',ic:'goal',acc:'#c9a400'},
   {id:'qrma',name:'Real Madrid',ic:'ball',acc:'#4b4f9a'},{id:'qbar',name:'FC Barcelona',ic:'ball',acc:'#a50044'}]},
 {id:'qmix',name:'Mix',sub:'Alles durcheinander',ic:'cup',acc:'#5b3cc4',sets:Object.keys(QSETS)}];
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
const qFind=id=>id==='qleg'?QLEG:QTOPICS.find(t=>t.id===id);
const qClubName=id=>{for(const t of QTOPICS)for(const c of t.clubs||[])if(c.id===id)return c;return null};
const QCLUBS=QTOPICS.find(t=>t.id==='qvr').clubs;
const qBest=id=>{const s=qStat(id);return s.bs!=null?`Bestes Ballwissen: ${s.bs}`:''};
function renderQ(v){
 if(v==='qk')return `<h1>Kenne deinen Verein</h1><p class="setq">Wähle deinen Verein: zehn Fragen, von leicht bis schwer. Am Ende bekommst du dein Ballwissen von 0 bis 1000.</p>
  <div class="tiles">${QCLUBS.map(c=>tile({...c,sub:QSETS[c.id].length+' Fragen',big:true,act:'Qkclub',cnt:qBest(c.id)})).join('')}</div>
  <p class="note">Vereinsduell (Fans gegen Fans) kommt später. Bis dahin: nach der Runde einen Freund mit denselben Fragen herausfordern.</p>`;
 if(v==='qtopics')return `<h1>Quiz</h1><p class="setq">Zehn Fragen pro Runde, vier Antworten, von leicht bis schwer. Schwere Fragen bringen mehr Punkte.</p>
  <div class="tiles">${QTOPICS.map(t=>tile({...t,sub:t.sub+' · '+qCount(t.sets)+' Fragen',big:true,act:'Qtopic',cnt:qStatLine(t.id)})).join('')}</div>`;
 if(v==='qclubs'){const t=qFind(NAV().topic);
  return crumb('Quiz › '+esc(t.name))+`<h1>${esc(t.name)}</h1><p class="setq">Wähle deinen Verein.</p>
  <div class="tiles">${t.clubs.map(c=>tile({...c,sub:QSETS[c.id].length+' Fragen',big:true,act:'Qclub',cnt:qStatLine(c.id)})).join('')}</div>`}
 if(v==='qsetup'){const t=qFind(NAV().topic),c=NAV().club?qClubName(NAV().club):null,name=c?c.name:t.name;
  const n=Math.min(QN,qCount(c?[c.id]:t.sets)),st=qStat(c?c.id:t.id);
  return crumb((NAV().k?'Kenne deinen Verein':'Quiz › '+esc(t.name))+(c?' › '+esc(c.name):''))+`<h1>${esc(name)}</h1><p class="setq">${n} Fragen. Leicht = 1 Punkt, Mittel = 2, Schwer = 3. Am Ende siehst du dein Ballwissen von 0 bis 1000. Fragen, die du schon hattest, kommen erst wieder, wenn alle durch sind.</p>
  ${st.a?`<p class="setq">Dein Stand hier: ${Math.round(100*st.c/st.a)} % richtig, ${st.a} Fragen beantwortet${st.bs!=null?`, bestes Ballwissen ${st.bs}`:''}.</p>`:''}
  <div class="lbl" id="lblQT">Zeit pro Frage</div><div class="chips" role="group" aria-labelledby="lblQT">${QTIMES.map(x=>`<button class="tab" type="button" data-act="Qtime" data-t="${x}" aria-pressed="${S.qtime===x}">${x?x+' Sek.':'Ohne Zeit'}</button>`).join('')}</div>
  <button class="play" type="button" data-act="Qplay">Quiz starten</button>
  <p class="note">Tasten 1 bis 4 wählen eine Antwort, Enter geht weiter. Dein Stand wird nur auf diesem Gerät gespeichert.</p>`}
 return '';
}
const qHome=()=>NAV().topic==='qleg'?{v:'flame'}:NAV().k?{v:'qk'}:NAV().club?{v:'qclubs',topic:NAV().topic}:{v:'qtopics'};
function qBack(){const v=NAV().v;go(v==='qsetup'?qHome():v==='qclubs'?{v:'qtopics'}:{v:'home'})}
function qAct(a,b){
 if(a==='Qtopic'){const t=qFind(b.dataset.id);go(t.clubs?{v:'qclubs',topic:t.id}:{v:'qsetup',topic:t.id})}
 else if(a==='Qclub')go({v:'qsetup',topic:NAV().topic,club:b.dataset.id});
 else if(a==='Qkclub')go({v:'qsetup',topic:'qvr',club:b.dataset.id,k:true});
 else if(a==='Qtime'){S.qtime=+b.dataset.t;save(S);render()}
 else if(a==='Qplay')qStart();
}
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* Runde: ungesehene Fragen zuerst, gemischt; danach nach Schwierigkeit sortiert (leicht → schwer) */
let QR=null,qtmr=null;
function stopQ(){clearInterval(qtmr);qtmr=null}
function qStart(ch){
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
 QR={ch,k:!!NAV().k,id:c?c.id:t.id,topic:t.id,name:c?c.name:t.name,acc:(c||t).acc,ic:(c||t).ic,qs:pick.map(x=>{const o=x.q[3].split('|');return{q:x.q,opts:shuf(o),right:o[0]}}),i:0,res:[],pts:0,max:pick.reduce((a,x)=>a+x.q[1],0),limit:S.qtime};
 $('qcrumb').textContent=t.id==='qleg'?'Zur Flamme':NAV().k?'Zur Vereinsauswahl':'Zur Themenauswahl'; $('start').hidden=true;$('game').hidden=true;$('quiz').hidden=false;document.querySelector('.party')?.remove();
 document.documentElement.style.setProperty('--acc',QR.acc);
 $('qbadge').innerHTML=ICON[QR.ic]+esc((QR.k?'Kenne deinen Verein · ':'Quiz · ')+QR.name);$('qback').textContent=t.id==='qleg'?'Zur Flamme':QR.k?'Anderer Verein':'Anderes Thema';
 if(ch){$('qfb').innerHTML='';const b=document.createElement('p');b.className='qch';b.id='qchb';b.textContent=`Herausforderung: Schlag ${ch.n}/${pick.length} (Ballwissen ${ch.s}) mit denselben Fragen!`;document.getElementById('qchb')?.remove();$('qplay').prepend(b)}else document.getElementById('qchb')?.remove();$('qend').classList.remove('on','win');$('qplay').hidden=false;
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
 $('qfb').innerHTML=`<b>${ok?'Richtig!':k<0?'Zeit abgelaufen.':'Leider falsch.'}</b> ${ok?'':`Richtig ist: ${esc(x.right)}. `}${esc(x.q[4])}<small>Quelle: ${esc(x.q[5])}</small>`;
 /* Stand speichern */
 if(!S.qseen.includes(x.q[0]))S.qseen.push(x.q[0]);
 [r.id,r.topic].filter((v,i,a)=>a.indexOf(v)===i).forEach(id=>{const s=qStat(id);s.a++;if(ok){s.c++;s.p+=x.q[1]}S.qs[id]=s});
 save(S);
 document.getElementById('qrep').hidden=false;$('qnext').hidden=false;$('qnext').textContent=r.i+1<r.qs.length?'Weiter':'Ergebnis ansehen';$('qnext').focus({preventScroll:true});
 $('qprog').querySelectorAll('.qd')[r.i].className='qd '+(ok?'ok':'no');
}
function qEnd(){
 const r=QR,n=r.res.filter(Boolean).length,N=r.qs.length,all=n===N;stopQ();
 const sc=bw(r),ti=tier(sc);r.sc=sc;
 [r.id,r.topic].filter((v,i,a)=>a.indexOf(v)===i).forEach(id=>{const s=qStat(id);s.best=Math.max(s.best,r.pts);s.bs=Math.max(s.bs??0,sc);S.qs[id]=s});save(S);
 $('qplay').hidden=true;$('qtimer').hidden=true;
 $('qendT').textContent=all?'Perfekt – Thron gesichert!':n>=7?`${n} von ${N} – stark!`:n>=4?`${n} von ${N} – solide.`:`${n} von ${N}`;
 const st=qStat(r.id);
 $('qendS').textContent=`${r.pts} von ${r.max} Punkten.`+(st.a?` Dein Stand in „${r.name}“: ${Math.round(100*st.c/st.a)} % richtig aus ${st.a} Fragen, bestes Ballwissen ${st.bs}.`:'');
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
$('qnext').addEventListener('click',()=>{if(!QR)return;if(QR.i+1<QR.qs.length){QR.i++;qShow()}else qEnd()});
document.addEventListener('keydown',e=>{if($('quiz').hidden||!QR||$('qplay').hidden||document.querySelector('.sheet'))return;
 if(!QR.answered&&/^[1-4]$/.test(e.key)&&+e.key<=QR.qs[QR.i].opts.length){e.preventDefault();qAnswer(+e.key-1)}});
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
function checkHash(h){
 h=h??location.hash;const m=/^#duell=(.+)$/.exec(h||'');if(!m)return false;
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

return {renderQ,qAct,qBack,stopQ,checkHash,sets:QSETS};
};
