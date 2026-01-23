const express = require("express");
const helmet = require("helmet");
const config = require("./config");
const dataStore = require("./lib/dataStore");
const { computeCausalityState } = require("./engine/causalityEngine");
const { generateProphecy } = require("./engine/prophecyGenerator");
const { resolvePowerActivation } = require("./engine/powerSystem");

const app = express();

app.set("view engine", "ejs");
app.set("views", config.viewsDir);

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(config.staticDir));
app.use((req, res, next) => {
  res.set("X-Root-Law", "Causality is absolute.");
  next();
});

const requireRoot = (req, res, next) => {
  const token = req.header("x-root-token") || req.query.token;
  if (!token || token !== config.rootToken) {
    return res.status(403).json({
      error: "Root access denied.",
      message: "The canon seal refuses your request."
    });
  }
  return next();
};

app.get("/", (req, res) => res.redirect("/brand"));

app.get("/brand", (req, res) => {
  const lore = dataStore.loadLore();
  const chapters = lore.chapters.chapters || [];
  const chapterId = req.query.chapter;
  const chapter = chapterId
    ? chapters.find((chapterEntry) => chapterEntry.id === chapterId) || null
    : chapters[0] || null;
  const state = computeCausalityState(lore);
  const anchor = lore.branded.characters[0] || {};
  const powerState = resolvePowerActivation({
    willpower: anchor.willpower,
    corruption: anchor.corruption,
    sacrifice: chapter ? chapter.sacrificeCounter : 0
  });

  res.render("brand", {
    chapter,
    chapters,
    state,
    powerState,
    rootLaw: lore.causality.root_law || "",
    laws: lore.laws
  });
});

app.get("/abyss", (req, res) => {
  const lore = dataStore.loadLore();
  const state = computeCausalityState(lore);
  res.render("abyss", {
    entities: lore.entities,
    branded: lore.branded,
    laws: lore.laws,
    symbols: lore.symbols,
    state
  });
});

app.get("/causality", (req, res) => {
  const lore = dataStore.loadLore();
  const state = computeCausalityState(lore);
  res.render("causality", {
    causality: lore.causality,
    state,
    overrides: lore.overrides
  });
});

app.get("/root", (req, res) => {
  const lore = dataStore.loadLore();
  const state = computeCausalityState(lore);
  res.render("root", {
    causality: lore.causality,
    entities: lore.entities,
    overrides: lore.overrides,
    state,
    rootTokenHint: config.rootTokenConfigured
      ? "Set via ROOT_TOKEN"
      : "Unset (default token in use)"
  });
});

app.get("/api/lore", (req, res) => {
  const lore = dataStore.loadLore();
  res.json(lore);
});

app.get("/api/chapters", (req, res) => {
  res.json({ chapters: dataStore.listChapters() });
});

app.get("/api/chapters/:id", (req, res) => {
  const chapter = dataStore.getChapterById(req.params.id);
  if (!chapter) {
    return res.status(404).json({ error: "Chapter not found." });
  }
  return res.json(chapter);
});

app.get("/api/causality/state", (req, res) => {
  const lore = dataStore.loadLore();
  const state = computeCausalityState(lore);
  res.json(state);
});

app.post("/api/root/fate-editor", requireRoot, (req, res) => {
  const { targetId, mutation } = req.body;
  if (!targetId || !mutation) {
    return res.status(400).json({ error: "Target and mutation are required." });
  }
  const edits = dataStore.addFateEdit({ targetId, mutation });
  return res.json({ edits });
});

app.post("/api/root/death-locks", requireRoot, (req, res) => {
  const { lockId, locked } = req.body;
  if (!lockId) {
    return res.status(400).json({ error: "lockId is required." });
  }
  const deathLocks = dataStore.setDeathLock(lockId, locked);
  return res.json({ deathLocks });
});

app.post("/api/root/apostles/spawn", requireRoot, (req, res) => {
  const { apostleId, active } = req.body;
  if (!apostleId) {
    return res.status(400).json({ error: "apostleId is required." });
  }
  const apostleSpawns = dataStore.setApostleSpawn(apostleId, active);
  return res.json({ apostleSpawns });
});

app.post("/api/root/prophecy/generate", requireRoot, (req, res) => {
  const prophecy = generateProphecy();
  return res.json({ prophecy });
});

app.post("/api/root/timeline/collapse", requireRoot, (req, res) => {
  const { era, action } = req.body;
  if (!era) {
    return res.status(400).json({ error: "era is required." });
  }
  const timelineEdits = dataStore.addTimelineEdit({
    era,
    action: action || "collapse"
  });
  return res.json({ timelineEdits });
});

app.post("/api/root/canon-seal", requireRoot, (req, res) => {
  const { seal } = req.body;
  const canonSeal = dataStore.setCanonSeal({
    sealed: Boolean(seal),
    timestamp: new Date().toISOString()
  });
  return res.json({ canonSeal });
});

app.use((req, res) => {
  res.status(404).render("brand", {
    chapter: null,
    chapters: dataStore.listChapters(),
    state: computeCausalityState(dataStore.loadLore()),
    powerState: resolvePowerActivation({}),
    rootLaw: "The path is sealed.",
    laws: ""
  });
});

app.listen(config.port, () => {
  console.log(`Cursed system listening on ${config.port}.`);
});
