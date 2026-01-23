const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const config = require("../config");

const overridesPath = path.join(config.dataDir, "overrides.json");

const DEFAULT_OVERRIDES = {
  deathLocks: {},
  apostleSpawns: {},
  fateEdits: [],
  timelineEdits: [],
  canonSeal: null
};

const readFile = (filePath) => {
  if (!fs.existsSync(filePath)) {
    return null;
  }
  return fs.readFileSync(filePath, "utf8");
};

const readJson = (fileName, fallback = {}) => {
  const filePath = path.join(config.dataDir, fileName);
  const raw = readFile(filePath);
  if (!raw) {
    return fallback;
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
};

const readYaml = (fileName, fallback = {}) => {
  const filePath = path.join(config.dataDir, fileName);
  const raw = readFile(filePath);
  if (!raw) {
    return fallback;
  }
  try {
    return yaml.load(raw) || fallback;
  } catch (error) {
    return fallback;
  }
};

const readText = (fileName) => {
  const filePath = path.join(config.dataDir, fileName);
  return readFile(filePath) || "";
};

const loadOverrides = () => {
  const overrides = readJson("overrides.json", DEFAULT_OVERRIDES);
  return {
    ...DEFAULT_OVERRIDES,
    ...overrides,
    deathLocks: { ...DEFAULT_OVERRIDES.deathLocks, ...(overrides.deathLocks || {}) },
    apostleSpawns: {
      ...DEFAULT_OVERRIDES.apostleSpawns,
      ...(overrides.apostleSpawns || {})
    },
    fateEdits: Array.isArray(overrides.fateEdits) ? overrides.fateEdits : [],
    timelineEdits: Array.isArray(overrides.timelineEdits) ? overrides.timelineEdits : [],
    canonSeal: overrides.canonSeal ?? null
  };
};

const writeOverrides = (nextOverrides) => {
  const payload = JSON.stringify(nextOverrides, null, 2);
  fs.writeFileSync(overridesPath, payload);
};

const loadLore = () => {
  const branded = readJson("branded.json", { characters: [], meta: {} });
  const entities = readJson("entities.json", {
    apostles: [],
    watchers: [],
    voidBeings: []
  });
  const causality = readYaml("causality.yaml", {});
  const laws = readText("laws_of_sacrifice.md");
  const symbols = readText("symbols.md");
  const chapters = readJson("chapters.json", { chapters: [] });
  const overrides = loadOverrides();

  return {
    branded,
    entities,
    causality,
    laws,
    symbols,
    chapters,
    overrides
  };
};

const listChapters = () => {
  const { chapters } = loadLore();
  return chapters.chapters || [];
};

const getChapterById = (chapterId) => {
  const chapters = listChapters();
  if (!chapters.length) {
    return null;
  }
  return chapters.find((chapter) => chapter.id === chapterId) || chapters[0];
};

const setDeathLock = (lockId, locked) => {
  const overrides = loadOverrides();
  overrides.deathLocks[lockId] = Boolean(locked);
  writeOverrides(overrides);
  return overrides.deathLocks;
};

const setApostleSpawn = (apostleId, active) => {
  const overrides = loadOverrides();
  overrides.apostleSpawns[apostleId] = Boolean(active);
  writeOverrides(overrides);
  return overrides.apostleSpawns;
};

const addFateEdit = (edit) => {
  const overrides = loadOverrides();
  overrides.fateEdits.unshift({
    ...edit,
    timestamp: new Date().toISOString()
  });
  overrides.fateEdits = overrides.fateEdits.slice(0, 25);
  writeOverrides(overrides);
  return overrides.fateEdits;
};

const addTimelineEdit = (edit) => {
  const overrides = loadOverrides();
  overrides.timelineEdits.unshift({
    ...edit,
    timestamp: new Date().toISOString()
  });
  overrides.timelineEdits = overrides.timelineEdits.slice(0, 25);
  writeOverrides(overrides);
  return overrides.timelineEdits;
};

const setCanonSeal = (seal) => {
  const overrides = loadOverrides();
  overrides.canonSeal = seal;
  writeOverrides(overrides);
  return overrides.canonSeal;
};

module.exports = {
  loadLore,
  listChapters,
  getChapterById,
  setDeathLock,
  setApostleSpawn,
  addFateEdit,
  addTimelineEdit,
  setCanonSeal
};
