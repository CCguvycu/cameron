const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const computeFatePressure = (characters = []) => {
  if (!characters.length) {
    return 0;
  }
  const scores = characters.map((character) => {
    const willpower = Number(character.willpower || 0);
    const corruption = Number(character.corruption || 0);
    return ((100 - willpower) + corruption) / 2;
  });
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  return Math.round(clamp(average, 0, 100));
};

const computeCausalityIndex = (lockedDeaths = [], chains = []) => {
  const lockedCount = lockedDeaths.filter((lock) => lock.locked).length;
  const chainPressure = chains.reduce((sum, chain) => sum + (chain.inevitable ? 1 : 0), 0);
  const denominator = Math.max(1, lockedDeaths.length + chains.length);
  return Number(((lockedCount + chainPressure) / denominator).toFixed(2));
};

const mergeDeathLocks = (lockedDeaths = [], overrides = {}) => {
  return lockedDeaths.map((lock) => ({
    ...lock,
    locked:
      overrides[lock.id] !== undefined
        ? Boolean(overrides[lock.id])
        : Boolean(lock.locked)
  }));
};

const mergeApostleSpawns = (apostles = [], overrides = {}) => {
  return apostles.map((apostle) => ({
    ...apostle,
    active:
      overrides[apostle.id] !== undefined
        ? Boolean(overrides[apostle.id])
        : Boolean(apostle.active)
  }));
};

const computeCausalityState = ({ branded, entities, causality, overrides }) => {
  const characters = branded.characters || [];
  const marked = characters.filter((character) => character.marked);
  const hunted = characters.filter((character) => (character.huntedBy || []).length > 0);

  const lockedDeaths = mergeDeathLocks(causality.locked_deaths || [], overrides.deathLocks || {});
  const chains = causality.prophecy_chains || [];
  const mutableThreads = causality.mutable_threads || [];
  const falseChoices = causality.false_choices || [];
  const destinyLocks = causality.destiny_locks || [];
  const apostles = mergeApostleSpawns(entities.apostles || [], overrides.apostleSpawns || {});

  return {
    marked,
    hunted,
    lockedDeaths,
    mutableThreads,
    falseChoices,
    destinyLocks,
    apostles,
    fatePressure: computeFatePressure(characters),
    causalityIndex: computeCausalityIndex(lockedDeaths, chains),
    chains
  };
};

module.exports = {
  computeCausalityState
};
