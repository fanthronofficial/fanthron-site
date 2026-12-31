-- Tagesvergleich (functions/api/daily.js): nur Strichliste pro Tag, keine Personen.
CREATE TABLE IF NOT EXISTS daily_counts (day TEXT NOT NULL, n INTEGER NOT NULL, c INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, n));
