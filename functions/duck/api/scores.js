// Leaderboard for Duck, Duck, Dodge. Cloudflare Pages Function at /duck/api/scores
// Needs a D1 database bound to this Pages project as DUCK_DB. It creates its own tables.
//
// GET                                          -> { scores: [{name, score, round}] }  top 10
// POST {action:"start"}                        -> { run }   one-time ticket for this game
// POST {action:"submit",run,name,score,round}  -> { scores, rank }
//
// Tickets stop casual cheating: each works once, and the score has to be possible
// in the time since the game started. A determined cheater could still fake one.

const HOUR = 3600_000;
const BLOCKED = new Set("ASS FAG KKK FUK FUC FUQ FCK CUM TIT SEX DIK DIC COK COC CNT NIG NGR JAP KYS SHT VAG PNS POR HOE".split(" "));
const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "no-store" } });

let ready = false;
async function setup(db) {
  if (ready) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS scores (id INTEGER PRIMARY KEY, name TEXT NOT NULL, score INTEGER NOT NULL, round INTEGER NOT NULL, at INTEGER NOT NULL)"),
    db.prepare("CREATE INDEX IF NOT EXISTS scores_by_score ON scores (score DESC, id)"),
    db.prepare("CREATE TABLE IF NOT EXISTS runs (id TEXT PRIMARY KEY, started INTEGER NOT NULL)"),
  ]);
  ready = true;
}
const top = async (db) =>
  (await db.prepare("SELECT name, score, round FROM scores ORDER BY score DESC, id LIMIT 10").all()).results;

export async function onRequestGet({ env }) {
  if (!env.DUCK_DB) return json({ error: "DUCK_DB is not bound" }, 503);
  await setup(env.DUCK_DB);
  return json({ scores: await top(env.DUCK_DB) });
}

export async function onRequestPost({ request, env }) {
  const db = env.DUCK_DB;
  if (!db) return json({ error: "DUCK_DB is not bound" }, 503);
  let body;
  try { body = await request.json(); } catch { body = null; }
  if (!body || typeof body !== "object") return json({ error: "Bad request" }, 400);
  await setup(db);
  const now = Date.now();

  if (body.action === "start") {
    const run = crypto.randomUUID();
    await db.batch([
      db.prepare("DELETE FROM runs WHERE started < ?").bind(now - 6 * HOUR),
      db.prepare("INSERT INTO runs (id, started) VALUES (?, ?)").bind(run, now),
    ]);
    return json({ run });
  }

  if (body.action === "submit") {
    const { run, name, score, round } = body;
    if (typeof run !== "string" || typeof name !== "string" || !/^[A-Z0-9]{3}$/.test(name) ||
        !Number.isSafeInteger(score) || score <= 0 || score % 25 !== 0 ||
        !Number.isSafeInteger(round) || round < 1) return json({ error: "Bad request" }, 400);
    if (BLOCKED.has(name)) return json({ error: "Try other initials!" }, 422);

    // Deleting the ticket is what makes it single-use.
    const ticket = await db.prepare("DELETE FROM runs WHERE id = ? AND started > ? RETURNING started").bind(run, now - 6 * HOUR).first();
    if (!ticket) return json({ error: "Unknown or used game" }, 403);
    const secs = (now - ticket.started) / 1000;
    if (score > 1000 + secs * 200 || round > 1 + secs / 5) return json({ error: "Score not possible" }, 403);

    const row = await db.prepare("INSERT INTO scores (name, score, round, at) VALUES (?, ?, ?, ?) RETURNING id").bind(name, score, round, now).first();
    const { rank } = await db.prepare("SELECT COUNT(*) + 1 AS rank FROM scores WHERE score > ? OR (score = ? AND id < ?)").bind(score, score, row.id).first();
    return json({ scores: await top(db), rank });
  }
  return json({ error: "Bad request" }, 400);
}
