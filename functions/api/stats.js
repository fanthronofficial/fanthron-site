// Anonyme Opt-in-Statistik (Datenschutz 4a). Nimmt nur Ereignisse von Leuten an,
// die "Ja, gern" gewählt haben (das prüft die Seite). Speichert KEINE IP-Adresse,
// keine Cookies, keine Header – nur Zufallsnummer, Tag und Spielangaben.
// Löschen nach 14 Monaten passiert automatisch (siehe unten).
const EVENTS = new Set(['consent', 'visit', 'game_end', 'share']);
const MAX = 2048;

export async function onRequestPost({ request, env }) {
  try {
    const raw = await request.text();
    if (raw.length > MAX) return new Response(null, { status: 413 });
    const b = JSON.parse(raw);
    const rid = String(b.id || '').slice(0, 64);
    const e = String(b.e || '');
    const day = String(b.day || '');
    if (!rid || !EVENTS.has(e) || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return new Response(null, { status: 400 });
    const first = /^\d{4}-\d{2}-\d{2}$/.test(String(b.first || '')) ? b.first : null;
    const { id, e: _e, day: _d, first: _f, ...rest } = b;
    const data = Object.keys(rest).length ? JSON.stringify(rest).slice(0, 1024) : null;
    await env.STATS_DB.prepare('INSERT INTO events (ts, day, rid, first, e, data) VALUES (?1, ?2, ?3, ?4, ?5, ?6)')
      .bind(Date.now(), day, rid, first, e, data).run();
    // Löschfrist 14 Monate: bei etwa jedem 200. Ereignis alte Einträge entfernen
    if (Math.random() < 0.005) await env.STATS_DB.prepare("DELETE FROM events WHERE day < date('now','-14 months')").run();
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  }
}

export function onRequest() {
  return new Response(null, { status: 405, headers: { Allow: 'POST' } });
}
