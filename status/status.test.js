// Run: node --test status/status.test.js
const test = require("node:test");
const assert = require("node:assert");
const { build, COPY } = require("./status.js");

const now = new Date(2026, 0, 14, 12);
const morning = (day) => new Date(2026, 0, day, 7, 4).toISOString();

function page({ lang = "en", day = 14, checks = {}, reviews = {}, tv = {}, all = "ok" } = {}) {
  const keys = ["films", "subtitles", "titles", "anime", "animeEpisodes", "webSite", "webFilms", "agenda", "updates"];
  return build({
    checkedAt: morning(day),
    version: "2.3.0",
    checks: { ...Object.fromEntries(keys.map((k) => [k, all])), ...checks },
    reviews: ["One", "Two", "Three"].map((name) => ({ name, state: reviews[name] ?? all })),
    liveTv: { state: all, channels: 63, notPlaying: [], guide: all, noGuide: [], ...tv },
  }, lang, now);
}
const group = (p, id) => p.groups.find((g) => g.id === id);

test("everything fine", () => {
  const p = page();
  assert.equal(p.headline, "Everything important works");
  assert.equal(p.checked, "Checked today at 7:04");
  assert.ok(p.groups.every((g) => g.look === "ok" && g.items.every((i) => i.note)));
});

test("dead channels stay out of the headline", () => {
  const p = page({ tv: { notPlaying: ["A", "B"], noGuide: ["C"] } });
  assert.equal(p.look, "ok");
  assert.equal(p.summary, "Two TV channels don't play. They're listed under Live TV.");
  assert.equal(group(p, "tv").says, "61 of 63 channels play");
  assert.deepEqual(group(p, "tv").items.map((i) => i.note),
    ["It doesn't play right now", "It doesn't play right now", "C has no programmes listed"]);
  assert.equal(page({ tv: { state: "bad", channels: null } }).look, "ok");
});

test("one service of the reviews missing", () => {
  const p = page({ reviews: { One: "bad" } });
  assert.equal(p.headline, "One thing isn't working");
  assert.equal(p.summary, "One's reviews don't show. Everything else you need is fine.");
  assert.equal(group(p, "reviews").says, "One is missing");
  assert.equal(p.open, "reviews");
});

test("only the web version checked, and its films don't play", () => {
  const p = page({ all: "unknown", checks: { webSite: "ok", webFilms: "bad" } });
  assert.equal(p.headline, "Films don't play on the web");
  assert.equal(p.summary, "You can still watch them in the app, on your phone, TV or computer.");
  assert.equal(group(p, "films").says, "Not checked today");
  assert.equal(group(p, "tv").look, "unknown");
  assert.equal(p.open, "web");
});

test("films that play nowhere count once", () => {
  const p = page({ checks: { films: "bad", webFilms: "bad", subtitles: "unknown" } });
  assert.equal(p.headline, "Films and series don't play");
});

test("several things", () => {
  const p = page({ checks: { webFilms: "bad", agenda: "bad" }, reviews: { One: "bad", Two: "bad" } });
  assert.equal(p.headline, "Three things aren't working");
  assert.equal(p.summary, "Films don't play on the web. The agenda may be missing new dates. " +
    "One's and Two's reviews don't show. Everything else you need is fine.");
});

test("nothing bad, but not all checked", () => {
  assert.equal(page({ checks: { updates: "unknown" } }).headline, "Not everything was checked today");
});

test("before the morning's check, yesterday's still counts", () => {
  const p = build({ ...file(), checkedAt: morning(13) }, "en", new Date(2026, 0, 14, 6));
  assert.equal(p.checked, "Checked yesterday at 7:04");
  assert.equal(p.look, "ok");
});

test("an old check shows no ticks", () => {
  const p = page({ day: 11, tv: { notPlaying: ["A"] }, reviews: { One: "bad" } });
  assert.equal(p.headline, "Not checked for 3 days");
  assert.match(p.summary, /Sunday 11 January/);
  assert.ok(p.groups.every((g) => g.look === "unknown" && g.items.every((i) => i.look === "unknown")));
  assert.equal(group(p, "films").says, "Worked then");
  assert.equal(group(p, "tv").says, "62 of 63 channels played");
  const afternoon = build({ ...file(), checkedAt: morning(13) }, "en", new Date(2026, 0, 14, 15));
  assert.equal(afternoon.headline, "Not checked today");
});

test("both languages have the same words, and Italian ones make sense", () => {
  assert.deepEqual(Object.keys(COPY.it), Object.keys(COPY.en));
  const p = page({ lang: "it", reviews: { One: "bad", Two: "bad" }, tv: { notPlaying: ["A"], noGuide: ["B", "C"] } });
  assert.equal(p.headline, "Una cosa non funziona");
  assert.equal(p.summary, "Le recensioni di One e Two non si vedono. Tutto il resto che ti serve va bene.");
  assert.equal(group(p, "tv").says, "Si vedono 62 canali su 63");
  assert.equal(group(p, "tv").items[1].note, "B e C non hanno programmi in elenco");
  assert.equal(p.checked, "Controllato oggi alle 7:04");
});

function file() {
  return {
    version: null,
    checks: { films: "ok", subtitles: "ok", titles: "ok", anime: "ok", animeEpisodes: "ok", webSite: "ok", webFilms: "ok", agenda: "ok", updates: "ok" },
    reviews: [],
    liveTv: { state: "ok", channels: 63, notPlaying: [], guide: "ok", noGuide: [] },
  };
}
