export const isConservative = (timeHorizonScore, riskToleranceScore) => {
  return (
    riskToleranceScore < 10 ||
    (riskToleranceScore < 12 && timeHorizonScore < 14) ||
    (riskToleranceScore < 13 && timeHorizonScore < 10) ||
    (riskToleranceScore < 16 && timeHorizonScore < 7) ||
    (riskToleranceScore < 19 && timeHorizonScore < 5)
  );
};

export const isModeratelyConservative = (
  timeHorizonScore,
  riskToleranceScore,
) => {
  return (
    riskToleranceScore < 18 ||
    (riskToleranceScore < 19 && timeHorizonScore < 14) ||
    (riskToleranceScore < 21 && timeHorizonScore < 10) ||
    (riskToleranceScore < 25 && timeHorizonScore < 7) ||
    (riskToleranceScore < 32 && timeHorizonScore < 5)
  );
};

export const isModerate = (timeHorizonScore, riskToleranceScore) => {
  return (
    riskToleranceScore < 25 ||
    (riskToleranceScore < 27 && timeHorizonScore < 14) ||
    (riskToleranceScore < 29 && timeHorizonScore < 10) ||
    (riskToleranceScore < 36 && timeHorizonScore < 7) ||
    timeHorizonScore < 5
  );
};

export const isModeratelyAggressive = (
  timeHorizonScore,
  riskToleranceScore,
) => {
  return (
    riskToleranceScore < 32 ||
    (riskToleranceScore < 35 && timeHorizonScore < 14) ||
    (riskToleranceScore < 38 && timeHorizonScore < 10) ||
    timeHorizonScore < 7
  );
};

export const isSrri0 = (timeHorizonScore, riskToleranceScore) => {
  return (
    riskToleranceScore < 11 ||
    (riskToleranceScore < 12 && timeHorizonScore < 14) ||
    (riskToleranceScore < 13 && timeHorizonScore < 10) ||
    (riskToleranceScore < 15 && timeHorizonScore < 7) ||
    (riskToleranceScore < 16 && timeHorizonScore < 5)
  );
};

export const isSrri1 = (timeHorizonScore, riskToleranceScore) => {
  return (
    riskToleranceScore < 14 ||
    (riskToleranceScore < 16 && timeHorizonScore < 14) ||
    (riskToleranceScore < 18 && timeHorizonScore < 10) ||
    (riskToleranceScore < 21 && timeHorizonScore < 7) ||
    (riskToleranceScore < 25 && timeHorizonScore < 5)
  );
};

export const isSrri2 = (timeHorizonScore, riskToleranceScore) => {
  return (
    riskToleranceScore < 18 ||
    (riskToleranceScore < 20 && timeHorizonScore < 14) ||
    (riskToleranceScore < 23 && timeHorizonScore < 10) ||
    (riskToleranceScore < 26 && timeHorizonScore < 7) ||
    (riskToleranceScore < 33 && timeHorizonScore < 5)
  );
};

export const isSrri3 = (timeHorizonScore, riskToleranceScore) => {
  return (
    riskToleranceScore < 24 ||
    (riskToleranceScore < 25 && timeHorizonScore < 14) ||
    (riskToleranceScore < 28 && timeHorizonScore < 10) ||
    (riskToleranceScore < 34 && timeHorizonScore < 7) ||
    timeHorizonScore < 5
  );
};

export const isSrri4 = (timeHorizonScore, riskToleranceScore) => {
  return (
    riskToleranceScore < 28 ||
    (riskToleranceScore < 31 && timeHorizonScore < 14) ||
    (riskToleranceScore < 35 && timeHorizonScore < 10) ||
    (riskToleranceScore < 37 && timeHorizonScore < 7)
  );
};

export const isSrri5 = (timeHorizonScore, riskToleranceScore) => {
  return (
    riskToleranceScore < 34 ||
    (riskToleranceScore < 36 && timeHorizonScore < 14) ||
    (riskToleranceScore < 39 && timeHorizonScore < 10) ||
    timeHorizonScore < 7
  );
};
