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
 cl16:['Mourinho war selbst nie ein bekannter Spieler. In den großen Fußball kam er als Dolmetscher des englischen Trainers Bobby Robson.','UEFA.com, Porträt José Mourinho; Wikipedia „José Mourinho“'],
 de01:['Vom allerersten Bundesliga-Tor gibt es kein Foto. Timo Konietzka traf für Dortmund schon in der ersten Minute, und die Fotografen saßen hinter dem anderen Tor.','dfb.de, Saison 1963/64; bundesliga.com; Wikipedia „Timo Konietzka“'],
 de03:['Der FC Bayern durfte 1963 nicht mitmachen. Aus München bekam der TSV 1860 den Platz, Bayern stieg erst 1965 auf.','fcbayern.com, Vereinsgeschichte; dfb.de, Saison 1963/64'],
 de09:['Zum Heimspiel gegen Gladbach kamen im Januar 1966 nur 827 Zuschauer ins Berliner Olympiastadion.','ESPN, Tasmania Berlin; Wikipedia „1965–66 SC Tasmania 1900 Berlin season“'],
 de20:['Bei seiner ersten WM 2002 schoss Klose fünf Tore, und zwar alle mit dem Kopf.','Guinness World Records; Wikipedia „Miroslav Klose“'],
 wc02:['Franz Beckenbauer gewann 1974 als Spieler und 1990 als Trainer. Das schafften sonst nur Mário Zagallo (Brasilien) und Didier Deschamps (Frankreich).','Sports Illustrated; Wikipedia „List of FIFA World Cup winning managers“'],
 wc05:['Vier der sieben deutschen Tore fielen in weniger als sieben Minuten.','Opta Analyst; Wikipedia „Mineirazo“'],
 wc06:['In der Gruppenphase hatte Deutschland gegen dieselben Ungarn noch 3:8 verloren.','dfb.de, WM 1954; Wikipedia „1954 FIFA World Cup“'],
 wc07:['Nach acht Minuten stand es schon 0:2. Deutschland drehte das Finale trotzdem noch.','dfb.de, WM 1954; Wikipedia „1954 FIFA World Cup final“'],
 wc11:['Trotz der Roten Karte wurde Zidane als bester Spieler der WM 2006 ausgezeichnet.','Al Jazeera, 12. Juli 2006; Wikipedia „2006 FIFA World Cup final“'],
 wc12:['Dabei verlor Argentinien das erste Spiel 1:2 gegen Saudi-Arabien. Vorher war das Team 36 Spiele lang ungeschlagen.','Sports Illustrated; GOAL; Wikipedia „2022 FIFA World Cup final“'],
 wc13:['Zwischen seinen ersten beiden Toren im Finale lagen nur 97 Sekunden.','Fox Sports; Wikipedia „2022 FIFA World Cup final“'],
 wc17:['Griechenland schlug Gastgeber Portugal gleich zweimal: im Eröffnungsspiel 2:1 und im Finale 1:0.','UEFA.com, EM 2004; Wikipedia „UEFA Euro 2004“'],
 wc18:['Im Halbfinale gegen die Niederlande entschied das Elfmeterschießen: Peter Schmeichel hielt gegen Marco van Basten.','UEFA.com, Halbfinale 1992; Wikipedia „UEFA Euro 1992“'],
 wc19:['Im Finale 1930 wurde mit zwei Bällen gespielt. Mit dem argentinischen führte Argentinien zur Pause 2:1, mit dem aus Uruguay gewann Uruguay noch 4:2.','FIFA.com, WM 1930; Wikipedia „1930 FIFA World Cup final“'],
 wc21:['Bisher gewann nur ein Afrikaner den Ballon d’Or: George Weah aus Liberia im Jahr 1995.','BeSoccer; Wikipedia „1995 Ballon d’Or“'],
 fcb01:['Elf Männer trennten sich damals vom Turnverein MTV und gründeten den FC Bayern im Café Gisela in Schwabing.','fcbayern.com, Vereinsgeschichte; Wikipedia „FC Bayern Munich“'],
 fcb09:['Präsident war damals Kurt Landauer. Weil er Jude war, sperrten ihn die Nazis 1938 ins KZ Dachau. Er floh in die Schweiz, kam 1947 zurück und wurde wieder Präsident.','fcbayern.com, Vereinsgeschichte; Wikipedia „Kurt Landauer“'],
 fcb10:['1982 überlebte Hoeneß als Einziger den Absturz eines kleinen Flugzeugs. Er war auf dem Weg zu einem Länderspiel in Hannover.','flughafen-muenchen-riem.de; Wikipedia „Uli Hoeneß“'],
 fcb12:['Auch die beiden Tore vor dem Elfmeterschießen fielen durch Elfmeter: erst Mendieta für Valencia, dann Effenberg für Bayern.','UEFA.com, Finale 2001; Wikipedia „2001 UEFA Champions League final“'],
 bvb01:['Ein Kaplan wollte die Gründung verhindern. Die jungen Männer ließen ihn an dem Abend einfach nicht in den Raum.','bvb.de, Gründerjahre; Wikipedia „Borussia Dortmund“'],
 bvb02:['Auf der Tribüne stehen rund 25.000 Fans.','bvb.de, Stadion; bundesliga.com, „Yellow Wall“'],
 bvb05:['Das Siegtor in der Verlängerung schoss „Stan“ Libuda aus über 30 Metern. Der Ball prallte vom Pfosten an einen Liverpooler und von dort ins Tor.','dfb.de, „Als der BVB den Pokalsiegercup gewann“; Wikipedia „1966 European Cup Winners’ Cup final“'],
 bvb12:['Das Wort „Borussia“ kommt von einer Brauerei, die in der Nähe stand.','bvb.de, Gründerjahre; Wikipedia „Borussia Dortmund“'],
 bvb13:['Schwarz-Gelb war der BVB nicht von Anfang an. Zuerst spielte er in Blau-Weiß mit roter Schärpe.','bvb.de, „Von Blau-Weiß zu Schwarz-Gelb“; Wikipedia „Borussia Dortmund“'],
 bvb16:['Norbert Dickel traf im Pokalfinale 1989. Seit 1992 ist er Stadionsprecher des BVB.','dfb.de, Interview Norbert Dickel; Wikipedia „Norbert Dickel“'],
 rm01:['Santiago Bernabéu war bei Real erst Spieler, dann Trainer und ab 1943 bis zu seinem Tod 1978 Präsident.','realmadrid.com; Wikipedia „Santiago Bernabéu (footballer)“'],
 rm08:['Vor seiner Wahl im Jahr 2000 versprach Pérez den Mitgliedern, Luís Figo vom Erzrivalen Barcelona zu holen. Er gewann und hielt Wort.','ESPN; Wikipedia „Florentino Pérez“'],
 rm14:['In der Champions League 2021/22 schoss Benzema 15 Tore, darunter je drei gegen Paris und gegen Chelsea.','UEFA.com, Spieler der Saison 2021/22; Wikipedia „Karim Benzema“'],
 rm15:['Villalonga war 1956 erst 36 Jahre alt und ist bis heute der jüngste Trainer, der diesen Titel gewann. 1964 wurde er mit Spanien Europameister.','UEFA.com, jüngste Trainer; Wikipedia „José Villalonga“'],
 rm17:['Trainer war der Deutsche Jupp Heynckes. Trotz des Titels musste er danach gehen.','UEFA.com, Reals Trainer; Wikipedia „Jupp Heynckes“'],
 fb03:['Den Satz prägte Narcís de Carreras, als er im Januar 1968 Präsident des Vereins wurde.','fcbarcelona.com, „50 years of more than a club“; Wikipedia „Narcís de Carreras“'],
 fb04:['Messis erste Zusage von Barça stand auf einer Papierserviette. Sportdirektor Carles Rexach schrieb sie im Dezember 2000.','FIFA.com; ESPN'],
 fb05:['Pedro traf in diesem Jahr in allen sechs Wettbewerben. Das war vor ihm keinem Spieler gelungen.','fcbarcelona.com, „Stat of the day“; Wikipedia „Pedro (footballer, born 1987)“'],
 fb06:['Barça spielte dieses Finale nicht in Blau-Rot, sondern in Orange.','fcbarcelona.com, „Orange is back“; Vintage Football Shirts'],
 fb08:['Beim Ballon d’Or 2010 kamen alle drei Erstplatzierten aus La Masia: Messi, Iniesta und Xavi.','fcbarcelona.com; Wikipedia „2010 FIFA Ballon d’Or“'],
 fb17:['Im November 2005 schoss er beim 3:0 in Madrid zwei Tore. Danach standen sogar Fans von Real auf und klatschten.','fcbarcelona.com; Wikipedia „Ronaldinho“'],
 fb18:['2001 schoss Rivaldo gegen Valencia drei Tore, das letzte kurz vor Schluss per Fallrückzieher. Damit kam Barça noch in die Champions League.','FourFourTwo; Wikipedia „Rivaldo“'],
 cl01:['Nur drei Endspiele hat Real je verloren, das letzte 1981 gegen Liverpool.','UEFA.com, Reals Endspiele; GOAL'],
 cl14:['Ronaldo hält auch den Rekord für eine einzelne Saison: 17 Tore 2013/14 mit Real Madrid.','UEFA.com, Ronaldos Rekorde; Olympics.com'],
 de07:['Müller wurde siebenmal Torschützenkönig der Bundesliga. Das schaffte außer ihm nur Robert Lewandowski.','bundesliga.com, alle Torschützenkönige; fcbayern.com'],
 de16:['Die 20 Vereine gab es wegen der deutschen Einheit: Hansa Rostock und Dynamo Dresden kamen aus dem Osten dazu.','dfb.de, Saison 1991/92; Wikipedia „1991–92 Bundesliga“'],
 de18:['Noch mehr Tore schoss Torwart Hans-Jörg Butt: 26 in der Bundesliga, alle per Elfmeter.','bundesliga.com, Hans-Jörg Butt; Wikipedia „Hans-Jörg Butt“'],
 wc01:['Das Siegtor schoss Ferran Torres in der Verlängerung.','ESPN, Finale 2026; Sky Sports'],
 wc03:['Brasilien ist auch das einzige Land, das bei allen 23 Weltmeisterschaften dabei war.','beIN Sports; Wikipedia „Brazil at the FIFA World Cup“'],
 wc08:['Die meisten Tore bei einer einzigen WM schoss Just Fontaine: 13 im Jahr 1958, und das in geliehenen Schuhen.','FIFA.com, Just Fontaine; The Daily Star'],
 wc15:['Beim Titel 2024 war Lamine Yamal einen Tag vor dem Finale erst 17 geworden.','UEFA.com, EM 2024; ESPN'],
 wc20:['Kane ist der erste Engländer seit 25 Jahren, der den Ballon d’Or gewann.','ITV News; Sports Illustrated'],
 wc22:['Es war denkbar knapp: Sammer bekam 144 Punkte, der Brasilianer Ronaldo 143.','RSSSF, Ballon d’Or 1996; Wikipedia „1996 Ballon d’Or“'],
 fcb03:['Dass Pep Guardiola im Sommer übernimmt, stand schon im Januar 2013 fest. Danach holte Heynckes noch alle drei Titel.','UEFA.com, Januar 2013; Wikipedia „Jupp Heynckes“'],
 fcb06:['Sein erstes Bundesliga-Spiel machte Müller im August 2008 gegen den HSV. Er kam für Miroslav Klose ins Spiel.','bundesliga.com, Thomas Müller; Wikipedia „Thomas Müller“'],
 fcb07:['Sein erster Bayern-Trainer Čajkovski nannte ihn „kleines dickes Müller“.','FIFA.com, Gerd Müller wird 75; fcbayern.com, Spitznamen'],
 fcb08:['Den elften Titel rettete Jamal Musiala am letzten Spieltag mit seinem Tor in der 89. Minute. Dortmund hätte nur gegen Mainz gewinnen müssen und spielte 2:2.','fcbayern.com, Spielbericht Köln; Dawn, Mai 2023'],
 fcb11:['Auf seinen ersten Titel als Profi musste Kane bis 2025 warten: Da wurde er mit Bayern Meister.','bundesliga.com; CBS Sports'],
 bvb03:['Hitzfeld ist ausgebildeter Lehrer für Mathematik und Sport.','bvb.de, Hitzfeld wird 75; Wikipedia „Ottmar Hitzfeld“'],
 bvb09:['Schon 2013 hatte der BVB ein Champions-League-Finale in Wembley verloren: 1:2 gegen Bayern.','UEFA.com, Dortmunds Endspiele; Wikipedia „2024 UEFA Champions League final“'],
 bvb10:['Zum Abschied gab Reus bei seinem letzten Heimspiel allen Dortmunder Fans im Stadion ein Bier aus.','ESPN; CBS Sports'],
 bvb11:['Das Stadion Rote Erde wurde 1926 eröffnet und ist bis heute in Betrieb: Dort spielt zum Beispiel die zweite Mannschaft des BVB.','bvb.de, Stadion Rote Erde; Wikipedia „Stadion Rote Erde“'],
 bvb15:['Eigentlich sollte Köln bei der WM 1974 Spielort sein. Als Köln ausfiel, kam Dortmund zum Zug, mit einem günstigen Bau aus Fertigteilen.','bvb.de, Geschichte des Stadions; Wikipedia „Westfalenstadion“'],
 bvb19:['Klopp wurde 2001 in Mainz fast über Nacht vom Spieler zum Trainer.','bundesliga.com, Klopps Weg; Wikipedia „Jürgen Klopp“'],
 rm03:['Ronaldo schoss für Real mehr Tore, als er Spiele machte. Es waren 438 Spiele.','realmadrid.com, Cristiano Ronaldo; Wikipedia „List of Real Madrid CF records and statistics“'],
 rm05:['Es war das erste Finale zwischen zwei Vereinen aus derselben Stadt.','UEFA.com, Finale 2014; Wikipedia „2014 UEFA Champions League final“'],
 rm07:['Kroos beendete seine Karriere bei der EM 2024 in Deutschland. Sein letztes Spiel war das Aus gegen Spanien.','TNT Sports; Yahoo Sports'],
 rm09:['Alfredo Di Stéfano traf in allen fünf dieser Endspiele.','Guinness World Records; UEFA.com'],
 rm10:['Schon mit knapp 14 besuchte Mbappé Real. Er traf Zidane, und es gab ein Foto mit seinem Idol Cristiano Ronaldo.','theScore; Deccan Herald'],
 rm11:['1943 gewann Real im Pokal sogar 11:1 gegen Barça, nachdem Barça das Hinspiel 3:0 gewonnen hatte.','ESPN Deportes; Wikipedia „Real Madrid v FC Barcelona (1943)“'],
 rm12:['Vier Spieler gewannen 2024 ihren sechsten Titel: Carvajal, Kroos, Modrić und Nacho. Bis dahin hatte das nur Reals Francisco Gento geschafft.','realmadrid.com, 1. Juni 2024; UEFA.com'],
 rm16:['Für Leverkusen war es ganz bitter: Auch in der Bundesliga wurde Bayer 2002 Zweiter, und das Pokalfinale ging ebenfalls verloren.','bundesliga.com; FourFourTwo'],
 rm18:['Reals Torwart Thibaut Courtois hielt in diesem Finale neun Schüsse.','CBS Sports; Wikipedia „2022 UEFA Champions League final“'],
 rm19:['Juanfran traf für Atlético nur den Pfosten. Den letzten Elfmeter verwandelte danach Cristiano Ronaldo.','UEFA.com, Finale 2016; Wikipedia „2016 UEFA Champions League final“'],
 fb07:['Cruyff nannte seinen Sohn Jordi. Dieser katalanische Name war in Spanien unter Diktator Franco verboten.','ESPN, Jordi Cruyff; Wikipedia „Johan Cruyff“'],
 fb09:['2020 war Flick noch Trainer des FC Bayern und gewann in der Champions League 8:2 gegen Barcelona.','beIN Sports; Wikipedia „FC Barcelona 2–8 FC Bayern Munich“'],
 fb10:['In seiner ersten Saison spielte ter Stegen kein einziges Mal in der Liga. In der Champions League stand er im Tor und gewann sie.','UEFA.com, ter Stegen; Wikipedia „Marc-André ter Stegen“'],
 fb14:['2011 durfte Éric Abidal den Pokal hochheben. Nur Monate vorher war bei ihm Krebs festgestellt worden.','Sky Sports; Irish Times'],
 fb15:['Messi, Suárez und Neymar schossen in dieser Saison zusammen 122 Tore.','UEFA.com; Wikipedia „2014–15 FC Barcelona season“'],
 fb16:['In seiner ersten Saison bei Barça trat Stoichkov einem Schiedsrichter auf den Fuß und wurde monatelang gesperrt.','Fútbol Retro; Wikipedia „Hristo Stoichkov“'],
 fb20:['1974 wurde Barça mit Johan Cruyff nach 14 Jahren wieder Meister und gewann dabei 5:0 bei Real Madrid.','fcbarcelona.com, „50 years since the 5-0“; Wikipedia „Johan Cruyff“'],
 s0402:['Im Stadion fließt das Bier durch eine eigene Leitung. Sie ist mehr als fünf Kilometer lang.','veltins-arena.de, Zahlen und Fakten; Wikipedia „Arena AufSchalke“'],
 s0406:['Schalke feierte damals 4 Minuten und 38 Sekunden lang einen Titel, den es gar nicht gab.','dfb.de, Saison 2000/01; sport1.de, Die vier Minuten im Mai'],
 s0409:['Huub Stevens gilt auf Schalke als Jahrhunderttrainer. Die Fans wählten ihn 1999.','sport1.de, Huub Stevens; Wikipedia „Huub Stevens“'],
 s0413:['Auch auf Schalke schoss Raúl weiter Tore in der Champions League. 2010 war er mit 68 Toren Rekordtorschütze des Wettbewerbs.','UEFA.com, Raúl auf Schalke; FourFourTwo'],
 s0414:['Sein Fallrückzieher für Deutschland gegen die Schweiz 1977 wurde zum Tor des Jahrhunderts gewählt.','dfb.de, Tor des Jahrhunderts; Wikipedia „Klaus Fischer“'],
 sge09:['Ein Jahr später stand die Eintracht im Finale der Champions League. Vor rund 127.000 Zuschauern verlor sie 3:7 gegen Real Madrid.','UEFA.com, Finale 1960; Wikipedia „1960 European Cup final“'],
 sge13:['Rund 30.000 Frankfurter Fans waren damals im Camp Nou, obwohl der Verein nur etwa 5000 Karten bekommen hatte.','Sky Sport, April 2022; bolavip.com'],
 koe02:['Den ersten Geißbock bekam der FC 1950 bei einer Karnevalssitzung vom Circus Williams geschenkt.','fc.de, Hennes I.; koeln.mitvergnuegen.com'],
 koe14:['Beim ersten Wurf blieb die Münze senkrecht im Matsch stecken.','liverpoolfc.com, 60 Jahre danach; sport1.de, Münzwurf'],
 koe15:['Von diesen sechs Toren gibt es keine Fernsehbilder, nur Fotos.','bundesliga.com, Dieter Müller; dfb.de, Interview mit Dieter Müller'],
 hsv01:['Gleich neben dem Stadion gibt es einen eigenen Friedhof für HSV-Fans. Er ist selbst wie ein Stadion angelegt.','hsv.de, HSV-Friedhof; Wikipedia „Altona Cemetery“'],
 hsv02:['Eine Uhr im Stadion zählte, wie lange der HSV schon in der Bundesliga war. Ein Jahr nach dem Abstieg wurde sie abgebaut.','sport1.de, Juni 2019; t-online.de, HSV-Stadionuhr'],
 hsv03:['1961 bot Inter Mailand Seeler ein Vermögen. Er sagte ab und blieb beim HSV.','dfb.de, Uwe Seeler; bpb.de, Gespräch mit Uwe Seeler'],
 hsv11:['Keegan war auch Sänger: Sein Lied „Head over Heels in Love“ kam 1979 in die Hitparaden.','Official Charts; Wikipedia „Head over Heels in Love (song)“'],
 hsv18:['Das erste Endspiel dauerte 189 Minuten. Dann wurde es zu dunkel, und der Schiedsrichter brach ab.','hsv.de, Endspiel 1922; web.de, Deutscher Meister 1922'],
 vfb10:['Im Herbst 1992 wechselte Daum gegen Leeds einen Ausländer zu viel ein. Das Spiel wurde gegen den VfB gewertet, und im Entscheidungsspiel schied er aus.','nordkurier.de, Wechselfehler; FourFourTwo'],
 vfb13:['Löw hatte gewettet, dass er sich bei einem Pokalsieg die Haare abrasieren lässt. Die Spieler griffen danach zur Maschine.','dfb.de, Löws Haarschnitt; Stuttgarter Zeitung, Pokalsieg 1997'],
 vfb18:['Im Halbfinale davor machte Maradona in München sein berühmtes Aufwärmen zum Lied „Live Is Life“.','football-italia.net; HuffPost UK'],
 bmg05:['Netzer brauchte dafür nur Minuten: Schon sein zweiter Ballkontakt war das Siegtor.','sport1.de, Netzer 1973; Wikipedia „1973 DFB-Pokal final“'],
 bmg10:['Die Dose von damals steht heute im Museum von Borussia Mönchengladbach.','taz.de, Büchsenwurf; zdfheute.de'],
 bmg11:['Dortmunds Trainer hieß Otto Rehhagel. Er wurde am Tag danach entlassen. 2004 wurde er mit Griechenland Europameister.','bundesliga.com, das 12:0 von 1978; Wikipedia „Borussia Mönchengladbach 12–0 Borussia Dortmund“'],
 bmg15:['Simonsen traf in den Endspielen aller drei großen Europapokale. Das hat außer ihm niemand geschafft.','Wikipedia „Allan Simonsen“; thefootballfaithful.com'],
 bmg16:['Der Gladbacher Herbert Laumen flog ins Netz, und der Holzpfosten brach. Später wurden Tore aus Aluminium Pflicht.','dfb.de, Pfostenbruch; sport1.de, Pfostenbruch'],
 b0405:['Leverkusen war der erste Verein, der in der Bundesliga eine ganze Saison lang kein Spiel verlor.','bundesliga.com, Saison 2023/24; flashscore.de'],
 b0416:['Die „Hertha-Bubis“ spielten nur in der dritten Liga. Bis heute stand keine andere zweite Mannschaft im Pokalfinale.','dfb.de, Hertha-Bubis; Wikipedia „1993 DFB-Pokal final“'],
 b0418:['Cha gewann den UEFA-Pokal mit zwei deutschen Vereinen: 1980 mit Frankfurt und 1988 mit Leverkusen.','bayer04.de, Cha wird 70; Wikipedia „Cha Bum-kun“'],
 svw05:['2004 wurde Ailton auch Deutschlands Fußballer des Jahres. Vor ihm hatte das kein ausländischer Spieler geschafft.','Wikipedia „Aílton (footballer, born 1973)“; These Football Times'],
 svw12:['Pizarro ist auch der älteste Torschütze der Bundesliga. 2019 traf er mit 40 Jahren in der Nachspielzeit bei Hertha BSC.','bundesliga.com, älteste Torschützen; Sky Sport'],
 svw13:['Werders Torwart Frank Rost verwandelte erst selbst einen Elfmeter und hielt dann den von Lothar Matthäus.','volkswagen.de, DFB-Pokal Walk of Fame; Wikipedia „Frank Rost“'],
 svw14:['Im Halbfinale gegen den HSV half eine Papierkugel: Sie lenkte den Ball ab, es gab Ecke, und daraus fiel Werders drittes Tor. Die Kugel kam ins Werder-Museum.','sport1.de, Die Papierkugel; 24ur.com'],
 svw15:['Alle Elfmeter davor hatte Kutzop für Werder verwandelt. Ausgerechnet dieser ging an den Pfosten.','sport1.de, Kutzops Fehlschuss; Wikipedia „Michael Kutzop“'],
 scf05:['Das Spielfeld dort war eigentlich zu kurz. Freiburg brauchte für die Bundesliga eine Sondergenehmigung.','bundesliga.com, Abschied vom Dreisamstadion; Wikipedia „Dreisamstadion“'],
 scf08:['Petersen hält noch einen Rekord: Er schoss 34 Bundesliga-Tore nach einer Einwechslung, mehr als jeder andere.','bundesliga.com, Nils Petersen; ran.de'],
 m0505:['Schon ein Jahr später durfte Mainz im UEFA-Pokal spielen, und zwar als Belohnung für besonders faires Spiel.','bundesliga.com, Vereinsporträt Mainz; Wikipedia „2004–05 1. FSV Mainz 05 season“'],
 fca09:['Nach dem WM-Finale 1966 nahm Haller den Spielball mit nach Hause. Erst 30 Jahre später kam er nach England zurück.','University of Manchester; National Football Museum'],
 fcu01:['Die Vereinshymne „Eisern Union“ singt Nina Hagen. Es gibt sie seit 1998.','fc-union-berlin.de, Vereinslied; Berliner Zeitung'],
 fcu02:['2003 schlichen sich 89 Fans ins Stadion, um Weihnachtslieder zu singen. Heute kommen dazu jedes Jahr 28.500 Menschen.','fc-union-berlin.de, Weihnachtssingen; Wikipedia „Stadion An der Alten Försterei“'],
 fcu07:['2004 fehlte Union das Geld für die Lizenz. Die Fans spendeten deshalb Blut und gaben das Geld dafür dem Verein.','Irish Examiner; tip-berlin.de'],
 fcu08:['Trotz der Niederlage durfte Union danach im UEFA-Pokal spielen, 18 Jahre vor dem ersten Bundesliga-Spiel.','bundesliga.com, Union im UEFA-Pokal; RSSSF, UEFA-Pokal 2001/02'],
 tsg05:['Nagelsmann musste schon mit 20 wegen einer Verletzung als Spieler aufhören. Sein Trainer Thomas Tuchel ließ ihn dann in Augsburg Gegner beobachten.','goal.com, Tuchel und Nagelsmann; bundesliga.com'],
 tsg10:['Hoffenheim legte Einspruch ein, aber das Spiel wurde nicht wiederholt. Es blieb beim 1:2.','FourFourTwo; Sky Sport'],
 rbl06:['Leipzig verlor in seinen ersten 13 Bundesliga-Spielen kein einziges. Das ist Rekord für einen Aufsteiger.','Guinness World Records; Wikipedia „2016–17 RB Leipzig season“'],
 rbl07:['Das heutige Stadion steht mitten im alten. In das Zentralstadion von 1956 passten 100.000 Zuschauer.','stadiumdb.com; Wikipedia „Red Bull Arena (Leipzig)“'],
 rbl11:['Ins Halbfinale schoss Leipzig der US-Amerikaner Tyler Adams, mit dem 2:1 gegen Atlético in der 88. Minute.','FourFourTwo; Sports Illustrated'],
 sve01:['In Spiesen-Elversberg hält kein Zug. Der Ort hat keinen eigenen Bahnhof.','bundesliga.com, Zehn Dinge über Elversberg; ran.de'],
 scp05:['Durch diesen Sieg war Aufsteiger Paderborn nach vier Spieltagen Tabellenführer der Bundesliga.','bundesliga.com, Vereinsporträt Paderborn; Wikipedia „SC Paderborn 07“'],
 scp09:['Hoyzer gab Paderborn zwei fragwürdige Elfmeter und stellte den Hamburger Émile Mpenza vom Platz.','sport1.de, Zehn Jahre nach Hoyzer; blick.ch'],
 /* Top-5-Listen */
 'l:clt':['Am längsten hielt Francisco Gento den Rekord allein. Erst 2024 zogen vier Spieler von Real mit ihm gleich.','realmadrid.com, 1. Juni 2024; UEFA.com'],
 'l:clv':['Nottingham Forest gewann diesen Titel zweimal, die englische Meisterschaft aber nur einmal. Das gibt es bei keinem anderen Verein.','FourFourTwo; Wikipedia „Nottingham Forest F.C.“'],
 'l:clc':['Carlo Ancelotti wurde außerdem als erster Trainer in allen fünf großen Ligen Europas Meister.','ESPN; Fox Sports'],
 'l:bl':['Robert Lewandowski schoss 2015 gegen Wolfsburg fünf Tore in neun Minuten.','Guinness World Records; UEFA.com'],
 'l:bl63':['Der 1. FC Nürnberg wurde 1968 Meister und stieg ein Jahr später ab.','dfb.de, Saison 1968/69; Wikipedia „1968–69 Bundesliga“'],
 'l:dfbt':['Gerd Müller schoss für Deutschland mehr Tore, als er Spiele machte: 68 in 62.','dfb.de, Rekordtorschützen; Wikipedia „Gerd Müller“'],
 'l:wm':['Die meisten Tore bei einer einzigen WM schoss Just Fontaine: 13 im Jahr 1958, und das in geliehenen Schuhen.','FIFA.com, Just Fontaine; The Daily Star'],
 'l:wmf':['Die Niederlande standen dreimal im Finale und verloren jedes Mal: 1974, 1978 und 2010.','beIN Sports; Wikipedia „Netherlands at the FIFA World Cup“'],
 'l:bra':['Pelé war erst 17, als er 1958 im WM-Finale traf. Jünger war bis heute kein Torschütze in einem WM-Finale.','Guinness World Records; Opta Analyst'],
 'l:esm':['Nur Real Madrid, Barcelona und Athletic Bilbao haben jede Saison in La Liga gespielt.','GOAL; Wikipedia „List of La Liga clubs“'],
 'l:pl92':['Als Leicester 2016 Meister wurde, hatten Wettanbieter vor der Saison eine Quote von 5000 zu 1 angeboten.','Sky Sports; ESPN'],
 'l:plt':['Alan Shearer hätte zu Manchester United gehen können. Er sagte ab und spielte lieber für Newcastle.','TNT Sports; Football365'],
 'l:llt':['Im Jahr 2012 schoss Lionel Messi insgesamt 91 Tore. Das ist Weltrekord für ein Kalenderjahr.','Guinness World Records; fcbarcelona.com'],
 'l:rm':['Cristiano Ronaldo schoss für Real mehr Tore, als er Spiele machte. Es waren 438 Spiele.','realmadrid.com; Wikipedia „List of Real Madrid CF records and statistics“'],
 'l:bayb':['Gerd Müller wurde siebenmal Torschützenkönig der Bundesliga, genauso oft wie Robert Lewandowski.','bundesliga.com; fcbayern.com'],
 'l:bays':['Sepp Maier machte 442 Bundesliga-Spiele hintereinander, von 1966 bis 1979. Einmal jagte er mitten im Spiel einer Ente hinterher.','bundesliga.com, Sepp Maier; Wikipedia „Sepp Maier“'],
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
const AREAS=[{id:'qcl',name:'Champions League',acc:'#1f5fd1'},{id:'qde',name:'Bundesliga & DFB',acc:'#d0202b'},{id:'qwc',name:"WM, EM & Ballon d'Or",acc:'#0f7a5a'},{id:'q26',name:'Fußballjahr 2026',acc:'#7a1f8f'}];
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
.qfb.qfb .wd b{color:var(--ink)}.wd p{margin:4px 0 0;font-size:16px;line-height:1.45;text-wrap:pretty}.wd small{display:block;margin-top:6px;font-size:12px;color:var(--soft)}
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
