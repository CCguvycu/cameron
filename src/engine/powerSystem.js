const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const resolvePowerActivation = ({ willpower = 50, corruption = 0, sacrifice = 0 }) => {
  const will = clamp(Number(willpower), 0, 100);
  const rot = clamp(Number(corruption), 0, 100);
  const cost = clamp(10 + Math.round(rot / 4) + Math.round(sacrifice / 2), 0, 100);
  const gain = clamp(Math.round(will / 8), 0, 100);

  return {
    will,
    corruption: rot,
    cost,
    gain,
    identityDrain: clamp(cost - gain, 0, 100),
    verdict: cost > gain ? "The cost eclipses the gain." : "The gain is still a debt."
  };
};

module.exports = {
  resolvePowerActivation
};
