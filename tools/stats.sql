-- Fanthron Statistik (D1-Datenbank fanthron-stats). Abfragen im Cloudflare-Dashboard:
-- Storage & Databases → D1 → fanthron-stats → Console

-- Tabelle (schon angelegt)
CREATE TABLE IF NOT EXISTS events (ts INTEGER NOT NULL, day TEXT NOT NULL, rid TEXT NOT NULL, first TEXT, e TEXT NOT NULL, data TEXT);

-- Spiele pro Tag
SELECT day, COUNT(*) AS spiele FROM events WHERE e='game_end' GROUP BY day ORDER BY day DESC;

-- Spiele pro Besuch
SELECT day, ROUND(1.0*SUM(e='game_end')/MAX(SUM(e='visit'),1),2) AS spiele_pro_besuch FROM events GROUP BY day ORDER BY day DESC;

-- Teilen-Quote
SELECT ROUND(100.0*SUM(e='share')/MAX(SUM(e='game_end'),1),1) AS teilen_prozent FROM events;

-- D1 / D7 (Anteil der Nummern, die 1 bzw. 7 Tage nach dem ersten Tag wiederkommen)
WITH f AS (SELECT DISTINCT rid, first FROM events WHERE first IS NOT NULL)
SELECT COUNT(*) AS neue,
  ROUND(100.0*SUM(EXISTS(SELECT 1 FROM events v WHERE v.rid=f.rid AND v.e='visit' AND v.day=date(f.first,'+1 day')))/COUNT(*),1) AS d1_prozent,
  ROUND(100.0*SUM(EXISTS(SELECT 1 FROM events v WHERE v.rid=f.rid AND v.e='visit' AND v.day=date(f.first,'+7 day')))/COUNT(*),1) AS d7_prozent
FROM f;

-- Löschfrist laut Datenschutz (14 Monate): monatlich ausführen
DELETE FROM events WHERE day < date('now','-14 months');
