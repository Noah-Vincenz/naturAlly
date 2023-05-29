export const isSrri1 = (timeHorizonScore, riskToleranceScore) => {
  // conservative
  return (
    riskToleranceScore < 11 ||
    (riskToleranceScore < 12 && timeHorizonScore < 14) ||
    (riskToleranceScore < 13 && timeHorizonScore < 10) ||
    (riskToleranceScore < 15 && timeHorizonScore < 7) ||
    (riskToleranceScore < 19 && timeHorizonScore < 5)
  );
};

export const isSrri2 = (timeHorizonScore, riskToleranceScore) => {
  // moderately conservative
  return (
    !isSrri1(timeHorizonScore, riskToleranceScore) &&
    (riskToleranceScore < 18 ||
      (riskToleranceScore < 19 && timeHorizonScore < 14) ||
      (riskToleranceScore < 21 && timeHorizonScore < 10) ||
      (riskToleranceScore < 25 && timeHorizonScore < 7) ||
      (riskToleranceScore < 32 && timeHorizonScore < 5))
  );
};

export const isSrri3 = (timeHorizonScore, riskToleranceScore) => {
  // moderate
  return (
    !isSrri2(timeHorizonScore, riskToleranceScore) &&
    (riskToleranceScore < 25 ||
      (riskToleranceScore < 27 && timeHorizonScore < 14) ||
      (riskToleranceScore < 29 && timeHorizonScore < 10) ||
      (riskToleranceScore < 36 && timeHorizonScore < 7) ||
      timeHorizonScore < 5)
  );
};

export const isSrri4 = (timeHorizonScore, riskToleranceScore) => {
  // moderately aggressive
  return (
    !isSrri3(timeHorizonScore, riskToleranceScore) &&
    (riskToleranceScore < 32 ||
      (riskToleranceScore < 35 && timeHorizonScore < 14) ||
      (riskToleranceScore < 38 && timeHorizonScore < 10) ||
      timeHorizonScore < 7)
  );
};

export const isSrri5 = (timeHorizonScore, riskToleranceScore) => {
  // aggressive
  return (
    !isSrri4(timeHorizonScore, riskToleranceScore) &&
    riskToleranceScore >= 32 &&
    timeHorizonScore >= 5
  );
};
