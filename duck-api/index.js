// Leaderboards for the arcade games. Each game in BOARDS has its own separate list.
// Scores live in SQLite-backed Durable Objects, set up by wrangler.jsonc.
//
// GET                                          -> { scores: [{name, score, round}] }  top 10
// POST {action:"start"}                        -> { run }   one-time ticket for this game
// POST {action:"submit",run,name,score,round}  -> { scores, rank }
//
// Tickets stop casual cheating: each works once, and the score has to be possible
// in the time since the game started. A determined cheater could still fake one.
import { DurableObject } from "cloudflare:workers";

// Address -> list name, and the step every score is a multiple of. Add a game here and in run_worker_first in wrangler.jsonc.
// Never rename a list: its scores live under that name ("main" is the duck game).
const BOARDS = {
  "/duck/api/scores": { list: "main", step: 25 },
  "/crawfish/api/scores": { list: "crawfish", step: 25 },
  "/pothole-patrol/api/scores": { list: "pothole-patrol", step: 1 },
  "/swish-city/api/scores": { list: "swish-city", step: 25 },
};

const SIX_HOURS = 6 * 3600_000;
// To remove scores, list them here and deploy, e.g. [["ABC", 1234]] (applies to every game)
const REMOVE = [];
const BLOCKED = new Set("ASS FAG KKK FUK FUC FUQ FCK CUM TIT SEX DIK DIC COK COC CNT NIG NGR JAP KYS SHT VAG PNS POR HOE".split(" "));
const fail = (status, error) => ({ status, body: { error } });
const ok = (body) => ({ status: 200, body });

export class DuckScores extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS scores (id INTEGER PRIMARY KEY, name TEXT NOT NULL, score INTEGER NOT NULL, round INTEGER NOT NULL, at INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS scores_by_score ON scores (score DESC, id);
      CREATE TABLE IF NOT EXISTS runs (id TEXT PRIMARY KEY, started INTEGER NOT NULL);`);
    for (const [name, score] of REMOVE) this.sql.exec("DELETE FROM scores WHERE name = ? AND score = ?", name, score);
  }
  top() {
    return this.sql.exec("SELECT name, score, round FROM scores ORDER BY score DESC, id LIMIT 10").toArray();
  }
  list() { return ok({ scores: this.top() }); }

  start() {
    const now = Date.now(), run = crypto.randomUUID();
    this.sql.exec("DELETE FROM runs WHERE started < ?", now - SIX_HOURS);
    this.sql.exec("INSERT INTO runs (id, started) VALUES (?, ?)", run, now);
    return ok({ run });
  }

  submit({ run, name, score, round }, step) {
    if (typeof run !== "string" || typeof name !== "string" || !/^[A-Z0-9]{3}$/.test(name) ||
        !Number.isSafeInteger(score) || score <= 0 || score % step !== 0 ||
        !Number.isSafeInteger(round) || round < 1) return fail(400, "Bad request");
    if (BLOCKED.has(name)) return fail(422, "Try other initials!");

    // Deleting the ticket is what makes it single-use.
    const now = Date.now();
    const [ticket] = this.sql.exec("DELETE FROM runs WHERE id = ? AND started > ? RETURNING started", run, now - SIX_HOURS).toArray();
    if (!ticket) return fail(403, "Unknown or used game");
    const secs = (now - ticket.started) / 1000;
    if (score > 1000 + secs * 200 || round > 1 + secs / 5) return fail(403, "Score not possible");

    const { id } = this.sql.exec("INSERT INTO scores (name, score, round, at) VALUES (?, ?, ?, ?) RETURNING id", name, score, round, now).one();
    const { rank } = this.sql.exec("SELECT COUNT(*) + 1 AS rank FROM scores WHERE score > ? OR (score = ? AND id < ?)", score, score, id).one();
    return ok({ scores: this.top(), rank });
  }
}

async function scoresApi(request, env, board) {
  const db = env.DUCK_SCORES.get(env.DUCK_SCORES.idFromName(board.list));
  if (request.method === "GET") return db.list();
  if (request.method !== "POST") return fail(405, "Method not allowed");
  let body;
  try { body = await request.json(); } catch { body = null; }
  if (body?.action === "start") return db.start();
  if (body?.action === "submit") return db.submit(body, board.step);
  return fail(400, "Bad request");
}

export default {
  async fetch(request, env) {
    const board = BOARDS[new URL(request.url).pathname];
    if (board) {
      const { status, body } = await scoresApi(request, env, board);
      return Response.json(body, { status, headers: { "cache-control": "no-store" } });
    }
    return env.ASSETS.fetch(request); // everything else is a normal page of the site
  },
};
