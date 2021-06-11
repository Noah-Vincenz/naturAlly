import React from 'react';

export const isConservative = (timeHorizonScore, riskToleranceScore) => {
    return riskToleranceScore < 10 || 
    (riskToleranceScore < 12 && timeHorizonScore < 14) ||
    (riskToleranceScore < 13 && timeHorizonScore < 10) || 
    (riskToleranceScore < 16 && timeHorizonScore < 7) || 
    (riskToleranceScore < 19 && timeHorizonScore < 5);
}

export const isModeratelyConservative = (timeHorizonScore, riskToleranceScore) => {
    return riskToleranceScore < 18 || 
    (riskToleranceScore < 19 && timeHorizonScore < 14) ||
    (riskToleranceScore < 21 && timeHorizonScore < 10) || 
    (riskToleranceScore < 25 && timeHorizonScore < 7) || 
    (riskToleranceScore < 32 && timeHorizonScore < 5);
}

export const isModerate = (timeHorizonScore, riskToleranceScore) => {
    return riskToleranceScore < 25 || 
    (riskToleranceScore < 27 && timeHorizonScore < 14) ||
    (riskToleranceScore < 29 && timeHorizonScore < 10) || 
    (riskToleranceScore < 36 && timeHorizonScore < 7) || 
    (timeHorizonScore < 5);
}

export const isModeratelyAggressive = (timeHorizonScore, riskToleranceScore) => {
    return riskToleranceScore < 32 || 
    (riskToleranceScore < 35 && timeHorizonScore < 14) ||
    (riskToleranceScore < 38 && timeHorizonScore < 10) || 
    (timeHorizonScore < 7);
}
