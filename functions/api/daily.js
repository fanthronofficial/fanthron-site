// Tagesvergleich „Besser als X % heute“ (Datenschutz 4b).
// Gespeichert wird nur eine Strichliste: Tag, Anzahl richtiger Namen, wie viele Spieler das hatten.
// KEINE IP-Adresse, keine Nummer, keine Header, keine einzelnen Spiele.
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const MAX_N = 6; // Listen mit geteiltem Platz haben 6 Namen

const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

// Der Tag kommt vom Gerät (Ortszeit); erlaubt ist heute ±1 Tag nach UTC
const okDay = (d) => DAY.test(d) && Math.abs(Date.parse(d + 'T12:00:00Z') - Date.now()) < 36 * 3600e3;

async function counts(env, day) {
  const { results } = await env.STATS_DB.prepare('SELECT n, c FROM daily_counts WHERE day = ?1').bind(day).all();
  const c = Array(MAX_N + 1).fill(0);
  for (const r of results) if (r.n >= 0 && r.n <= MAX_N) c[r.n] = r.c;
  return c;
}

export async function onRequestGet({ request, env }) {
  const day = String(new URL(request.url).searchParams.get('day') || '');
  if (!okDay(day)) return json({ error: 'day' }, 400);
  try {
    return json({ c: await counts(env, day) });
  } catch {
    return json({ error: 'db' }, 503);
  }
}

export async function onRequestPost({ request, env }) {
  // nur von der eigenen Seite
  const origin = request.headers.get('Origin');
  if (!origin || origin !== new URL(request.url).origin) return json({ error: 'origin' }, 403);
  let day, n;
  try {
    const raw = await request.text();
    if (raw.length > 200) return json({ error: 'size' }, 413);
    ({ day, n } = JSON.parse(raw));
  } catch {
    return json({ error: 'json' }, 400);
  }
  if (typeof day !== 'string' || !okDay(day) || !Number.isInteger(n) || n < 0 || n > MAX_N) return json({ error: 'data' }, 400);
  try {
    await env.STATS_DB.prepare('INSERT INTO daily_counts (day, n, c) VALUES (?1, ?2, 1) ON CONFLICT(day, n) DO UPDATE SET c = c + 1')
      .bind(day, n).run();
    // Löschfrist 60 Tage
    if (Math.random() < 0.02) await env.STATS_DB.prepare("DELETE FROM daily_counts WHERE day < date('now','-60 days')").run();
    return json({ c: await counts(env, day) });
  } catch {
    return json({ error: 'db' }, 503);
  }
}
