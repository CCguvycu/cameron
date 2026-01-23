const fragments = {
  omens: [
    "the choir of rust falls silent",
    "the brand drinks the last starlight",
    "the abyss exhales the names you buried",
    "the Root Law bends its gaze",
    "the watcher loses its shadow"
  ],
  subjects: [
    "the marked pilgrim",
    "the apostle of ash",
    "the traitor-saint",
    "the last human vow",
    "the boundary of memory"
  ],
  outcomes: [
    "will be unmade by mercy",
    "will barter identity for a breath",
    "will die twice and still be bound",
    "will return bearing a false dawn",
    "will fracture the chain and bleed for it"
  ],
  seals: [
    "under the sigil of iron dusk",
    "at the threshold of the void ledger",
    "beneath the red strike-through",
    "inside the hollow script",
    "before the canon seal closes"
  ]
};

const pick = (list) => list[Math.floor(Math.random() * list.length)];

const generateProphecy = () =>
  `When ${pick(fragments.omens)}, ${pick(fragments.subjects)} ${pick(
    fragments.outcomes
  )} ${pick(fragments.seals)}.`;

module.exports = {
  generateProphecy
};
