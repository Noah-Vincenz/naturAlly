import {setAsyncStorage, getAsyncStorage} from 'src/util/StorageHelper';
import {
  insertPensionRecommendationData,
  insertPropertyRecommendationData,
  insertSafeRecommendationData,
} from '../../../database/DatabaseConfig';

export const srriEnum = {
  MONTHLY_NET_INCOME: 'MONTHLY_NET_INCOME',
  ASSETS_SRRI_1_2: 'ASSETS_SRRI_1_2',
  ASSETS_SRRI_3: 'ASSETS_SRRI_3',
  ASSETS_SRRI_3_7: 'ASSETS_SRRI_3_7',
};

export const otherStatusEnum = {
  REAL_ESTATE_ASSETS: 'REAL_ESTATE_ASSETS',
  OTHER_ASSETS: 'OTHER_ASSETS',
  REAL_ESTATE_FINANCING: 'REAL_ESTATE_FINANCING',
  OTHER_LIABILITIES: 'OTHER_LIABILITIES',
  MONTHLY_RATE_PROPERTY: 'MONTHLY_RATE_PROPERTY',
  PROPERTY_SAVINGS: 'PROPERTY_SAVINGS',
  PENSION_SAVINGS: 'PENSION_SAVINGS',
  EDUCATION_SAVINGS: 'EDUCATION_SAVINGS',
  CONSUMPTION_LOAN: 'CONSUMPTION_LOAN',
  CONSUMPTION_SAVINGS: 'CONSUMPTION_SAVINGS',
};

export const goalEnum = {
  GOAL_DATE: 'GOAL_DATE',
  DAYS_UNTIL_GOAL: 'DAYS_UNTIL_GOAL',
  GOAL_AMOUNT: 'GOAL_AMOUNT',
  BALANCE: 'BALANCE',
  PENSION_PREDICTION: 'PENSION_PREDICTION',
  CAPITAL_REQUIRED: 'CAPITAL_REQUIRED',
  SAVINGS_RATE_DAILY: 'SAVINGS_RATE_DAILY',
  SAVINGS_RATE_MONTHLY: 'SAVINGS_RATE_MONTHLY',
  MAX_DAYS_UNTIL_GOAL: 'MAX_DAYS_UNTIL_GOAL',
  MAX_GOAL_AMOUNT: 'MAX_GOAL_AMOUNT',
  MAX_PENSION_PREDICTION: 'MAX_PENSION_PREDICTION',
  MAX_CAPITAL_REQUIRED: 'MAX_CAPITAL_REQUIRED',
  MAX_SAVINGS_RATE_DAILY: 'MAX_SAVINGS_RATE_DAILY',
  MAX_SAVINGS_RATE_MONTHLY: 'MAX_SAVINGS_RATE_MONTHLY',
};

const doCalculation = (t, propertyAssets, pensionAssets) => {
  return getAsyncStorage('currentIncome').then(currentIncomeFromStorage => {
    return getAsyncStorage('currentSrriStatus').then(
      currentSrriStatusFromStorage => {
        return getAsyncStorage('currentOtherStatusAssets').then(
          currentOtherStatusAssetsFromStorage => {
            return getAsyncStorage('User_data').then(data => {
              console.debug(`dateOfBirthFromStorage: ${data.dob}`);
              return getAsyncStorage('additionalGoals').then(
                additionalGoalsFromStorage => {
                  if (data.dob) {
                    // prepare calculations
                    console.debug(`Preparing calculations`);
                    const [day, month, year] = data.dob.split('/');
                    const dobAsDate = new Date(
                      Date.UTC(
                        parseInt(year, 10),
                        parseInt(month, 10) - 1,
                        parseInt(day, 10),
                      ),
                    );
                    console.debug(`Transformed user DOB ${dobAsDate}`);
                    const goalDateProperty = calculateGoalDate(dobAsDate, 45);
                    const goalDatePension = calculateGoalDate(dobAsDate, 65);
                    const daysUntilGoalProperty =
                      calculateDaysUntilGoal(goalDateProperty);
                    const daysUntilGoalPension =
                      calculateDaysUntilGoal(goalDatePension);
                    const goalAmountProperty = Number(
                      twoDecimals(
                        ((((currentIncomeFromStorage / 2) * 12 * 100) / 6) *
                          5) /
                          4,
                      ),
                    );
                    const goalAmountPension = Number(
                      twoDecimals(currentIncomeFromStorage * 0.15),
                    );
                    // SRRI 1-2 = short term horizon
                    // SRRI 3 = medium  term horizon
                    // SRRI 3-7 = long term horizon
                    console.debug(`Calculating horizons`);
                    const newSrri1_2 = calculateSafeRecommendation(
                      currentIncomeFromStorage,
                      additionalGoalsFromStorage,
                      goalDateProperty,
                      goalAmountProperty,
                      goalDatePension,
                      goalAmountPension,
                    );
                    const newSrri3 = calculateSrri3(
                      additionalGoalsFromStorage,
                      goalDateProperty,
                      goalAmountProperty,
                      goalDatePension,
                      goalAmountPension,
                    );
                    const newSrri3_7 = calculateSrri3_7(
                      currentSrriStatusFromStorage,
                      newSrri1_2,
                      newSrri3,
                    );
                    // 1. "Safe Goal" - short term <2 years
                    console.debug(`Calculating safe goal details`);
                    const today = new Date();
                    const goalAmountSafe = newSrri1_2;
                    console.debug('today', today);
                    let goalDateSafe = calculateGoalDate(today, 2); // goal date for safe is always 2 years from now if safe is not full yet
                    let daysUntilGoalSafe =
                      calculateDaysUntilGoal(goalDateSafe);
                    const liquidAssets = currentSrriStatusFromStorage.filter(
                      it => it.type === srriEnum.ASSETS_SRRI_1_2,
                    )[0].overallValue;
                    const gapSafe = goalAmountSafe - liquidAssets;
                    const savingsRateDailySafe =
                      gapSafe >= 0 ? gapSafe / daysUntilGoalSafe : 0;
                    const savingsRateMonthlySafe =
                      gapSafe >= 0
                        ? Number(twoDecimals((savingsRateDailySafe * 365) / 12))
                        : 0;
                    if (gapSafe < 0) {
                      // override if goal already fulfilled
                      console.debug(
                        'gapSafe < 0, so goal has already been fulfilled, setting goalDateSafe to be today',
                      );
                      goalDateSafe = today;
                      daysUntilGoalSafe = 0;
                    }
                    // 2. "5 Years Goal" - medium term <5 years
                    console.debug('Calculating 5 years goal details');
                    const goalDate5Years = calculateGoalDate(today, 5); // goal date for this goal is always 5 years from now
                    let daysUntilGoal5Years =
                      calculateDaysUntilGoal(goalDate5Years);
                    let goalAmount5Years = newSrri3;
                    const plannableAssets = currentSrriStatusFromStorage.filter(
                      it => it.type === srriEnum.ASSETS_SRRI_3,
                    )[0];
                    const toFill5Years = gapSafe < 0 ? gapSafe * -1 : 0;
                    const gap5Years =
                      goalAmount5Years -
                      plannableAssets.overallValue -
                      toFill5Years;
                    const savingsRateDaily5Years =
                      gap5Years >= 0 ? gap5Years / daysUntilGoal5Years : 0;
                    const savingsRateMonthly5Years =
                      gap5Years >= 0
                        ? Number(
                            twoDecimals((savingsRateDaily5Years * 365) / 12),
                          )
                        : 0;
                    if (gap5Years < 0) {
                      // override if goal already fulfilled
                      goalAmount5Years = null;
                      daysUntilGoal5Years = 0;
                    }
                    // 3. "Property Goal" - long term (depending on age) > 5 years
                    console.debug(`Calculating property goal details`);
                    const pensionProperty = Number(
                      twoDecimals((goalAmountProperty * 0.03) / 12),
                    );
                    const requiredCapitalProperty = goalAmountProperty * 0.2;
                    console.debug('filtering plannable assets: ');
                    console.debug(plannableAssets);
                    var propertyAssetsSum = 0;
                    if (propertyAssets == null) {
                      console.debug('Adding up property savings', plannableAssets);
                      plannableAssets.content
                        .filter(
                          it =>
                            it.label === t('Goals.Status.propertySavings'),
                        )
                        .forEach(
                          it =>
                            (propertyAssetsSum = propertyAssetsSum + it.value),
                        );
                    } else {
                      console.debug(
                        'Not adding up property savings because existing property savings have been identified which are not being moved into naturAlly solution',
                      );
                    }
                    console.debug('propertyAssetsSum', propertyAssetsSum);
                    var pensionAssetsSum = 0;
                    if (pensionAssets == null) {
                      console.debug('Adding up pension savings', plannableAssets);
                      plannableAssets.content
                        .filter(
                          it =>
                            it.label === t('Goals.Status.pensionSavings'),
                        )
                        .forEach(
                          it =>
                            (pensionAssetsSum = pensionAssetsSum + it.value),
                        );
                    } else {
                      console.debug(
                        'Not adding up pension savings because existing pension savings have been identified which are not being moved into naturAlly solution',
                      );
                    }
                    console.debug('pensionAssetsSum', pensionAssetsSum);
                    const additionalGoalsAfterNext5YearsSum =
                      calculateGoalsAfterNext5YearsSum(
                        0,
                        additionalGoalsFromStorage,
                      );
                    const toFillProperty =
                      gap5Years < 0
                        ? gap5Years * -1 -
                          propertyAssetsSum -
                          pensionAssetsSum -
                          additionalGoalsAfterNext5YearsSum
                        : 0;
                    const gapProperty =
                      (requiredCapitalProperty * 0.2) -
                      propertyAssetsSum -
                      toFillProperty;
                    const savingsRateDailyProperty =
                      gapProperty >= 0
                        ? Number(
                            twoDecimals(gapProperty / daysUntilGoalProperty),
                          )
                        : 0;
                    const savingsRateMonthlyProperty =
                      gapProperty >= 0
                        ? Number(
                            twoDecimals((savingsRateDailyProperty * 365) / 12),
                          )
                        : 0;
                    // no need to override if goal already fulfilled
                    // 4. "Pension Goal" - long term (depending on age) > 5 years
                    console.debug(`Calculating pension goal details`);
                    const pensionPension = Number(
                      twoDecimals(currentIncomeFromStorage * 0.7),
                    );
                    const requiredCapitalPension =
                      (goalAmountPension * 12 * 100) / 5;
                    const toFillPension =
                      gapProperty < 0
                        ? gapProperty * -1 -
                          pensionAssetsSum -
                          additionalGoalsAfterNext5YearsSum
                        : 0;
                    const gapPension = requiredCapitalPension - toFillPension;
                    const savingsRateDailyPension =
                      gapPension >= 0
                        ? Number(twoDecimals(gapPension / daysUntilGoalPension))
                        : 0;
                    const savingsRateMonthlyPension =
                      gapPension >= 0
                        ? Number(
                            twoDecimals((savingsRateDailyPension * 365) / 12),
                          )
                        : 0;
                    // no need to override if goal already fulfilled
                    // STORE IN DB
                    return setAsyncStorage('srriRecommendations', {
                      [srriEnum.ASSETS_SRRI_1_2]: newSrri1_2,
                      [srriEnum.ASSETS_SRRI_3]: newSrri3,
                      [srriEnum.ASSETS_SRRI_3_7]: newSrri3_7,
                    }).then(_ => {
                      const safeData = {
                        [goalEnum.GOAL_DATE]: goalDateSafe,
                        [goalEnum.DAYS_UNTIL_GOAL]: daysUntilGoalSafe,
                        [goalEnum.GOAL_AMOUNT]: currentIncomeFromStorage * 3,
                        [goalEnum.BALANCE]:
                          liquidAssets < currentIncomeFromStorage * 3
                            ? liquidAssets
                            : currentIncomeFromStorage * 3, // TODO: we should fill up safe first, ie also take srri_3 and srri_3_7 current status and not just srri_1 (liquid assets); so in this case will also have to remove from new_srri_3 and new_srri_3_7
                        [goalEnum.SAVINGS_RATE_DAILY]: savingsRateDailySafe,
                        [goalEnum.SAVINGS_RATE_MONTHLY]: savingsRateMonthlySafe,
                        [goalEnum.MAX_DAYS_UNTIL_GOAL]: daysUntilGoalSafe * 2,
                        [goalEnum.MAX_GOAL_AMOUNT]: goalAmountSafe * 2,
                        [goalEnum.MAX_SAVINGS_RATE_DAILY]:
                          savingsRateDailySafe * 2,
                        [goalEnum.MAX_SAVINGS_RATE_MONTHLY]:
                          savingsRateMonthlySafe * 2,
                      };
                      insertSafeRecommendationData(safeData);

                      const propertyData = {
                        [goalEnum.GOAL_DATE]: goalDateProperty,
                        [goalEnum.DAYS_UNTIL_GOAL]: daysUntilGoalProperty,
                        [goalEnum.GOAL_AMOUNT]: goalAmountProperty,
                        [goalEnum.BALANCE]: propertyAssetsSum,
                        [goalEnum.PENSION_PREDICTION]: pensionProperty,
                        [goalEnum.CAPITAL_REQUIRED]: requiredCapitalProperty,
                        [goalEnum.SAVINGS_RATE_DAILY]: savingsRateDailyProperty,
                        [goalEnum.SAVINGS_RATE_MONTHLY]:
                          savingsRateMonthlyProperty,
                        [goalEnum.MAX_DAYS_UNTIL_GOAL]:
                          daysUntilGoalProperty * 2,
                        [goalEnum.MAX_GOAL_AMOUNT]: goalAmountProperty * 2,
                        [goalEnum.MAX_PENSION_PREDICTION]: pensionProperty * 2,
                        [goalEnum.MAX_CAPITAL_REQUIRED]:
                          requiredCapitalProperty * 2,
                        [goalEnum.MAX_SAVINGS_RATE_DAILY]:
                          savingsRateDailyProperty * 2,
                        [goalEnum.MAX_SAVINGS_RATE_MONTHLY]:
                          savingsRateMonthlyProperty * 2,
                      };
                      insertPropertyRecommendationData(propertyData);

                      const pensionData = {
                        [goalEnum.GOAL_DATE]: goalDatePension,
                        [goalEnum.DAYS_UNTIL_GOAL]: daysUntilGoalPension,
                        [goalEnum.PENSION_PREDICTION]: pensionPension,
                        [goalEnum.GOAL_AMOUNT]: goalAmountPension,
                        [goalEnum.BALANCE]: pensionAssetsSum,
                        [goalEnum.CAPITAL_REQUIRED]: requiredCapitalPension,
                        [goalEnum.SAVINGS_RATE_DAILY]: savingsRateDailyPension,
                        [goalEnum.SAVINGS_RATE_MONTHLY]:
                          savingsRateMonthlyPension,
                        [goalEnum.MAX_DAYS_UNTIL_GOAL]:
                          daysUntilGoalPension * 2,
                        [goalEnum.MAX_GOAL_AMOUNT]: goalAmountPension * 2,
                        [goalEnum.MAX_PENSION_PREDICTION]: pensionPension * 2,
                        [goalEnum.MAX_CAPITAL_REQUIRED]:
                          requiredCapitalPension * 2,
                        [goalEnum.MAX_SAVINGS_RATE_DAILY]:
                          savingsRateDailyPension * 2,
                        [goalEnum.MAX_SAVINGS_RATE_MONTHLY]:
                          savingsRateMonthlyPension * 2,
                      };
                      insertPensionRecommendationData(pensionData);
                    });
                  }
                },
              );
            });
          },
        );
      },
    );
  });
};

/**
 * Calculates all sugggestions.
 * @returns
 */
export const calculateGoalSuggestions = t => {
  console.debug('calculating suggestions...');
  return doCalculation(t, null, null);
};

/**
 * Recalculates all sugggestions.
 * @returns
 */
export const reCalculateGoalSuggestions = (
  t,
  propertyAssets,
  pensionAssets,
) => {
  console.debug('Re-calculating suggestions...');
  return doCalculation(t, propertyAssets, pensionAssets);
};

const calculateGoalsInNext2YearsSum = (startAmount, additionalGoals) => {
  console.debug(
    `calculateGoalsInNext2YearsSum with start amount [${startAmount}]`,
  );
  console.debug(additionalGoals);
  var additionalGoalsInNext2YearsSum = startAmount;
  if (additionalGoals != null) {
    console.debug('additional goals is non-null');
    const today = new Date();
    const dateIn2Years = new Date(
      today.getFullYear() + 2,
      today.getMonth(),
      today.getDate(),
    );
    let additionalGoalsParsed = JSON.parse(additionalGoals);
    console.debug(additionalGoalsParsed);
    additionalGoalsParsed
      .filter(it => {
        // need to call JSON.parse because AsyncStorage only accepts Strings
        const [day, month, year] = it.goalDate.split('/');
        const goalDate = new Date(
          Date.UTC(
            parseInt(year, 10),
            parseInt(month, 10) - 1,
            parseInt(day, 10),
          ),
        );
        return goalDate <= dateIn2Years;
      })
      .forEach(elem => {
        console.debug(
          'found an additional goal with goal date in the next two years, adding it to additionalGoalsInNext2YearsSum',
        );
        additionalGoalsInNext2YearsSum =
          additionalGoalsInNext2YearsSum +
          Number(elem.goalAmount.replace(/,/g, ''));
      });
  }
  console.debug(`returning ${additionalGoalsInNext2YearsSum}`);
  return additionalGoalsInNext2YearsSum;
};

const calculateGoalsInNext5YearsSum = (startAmount, additionalGoals) => {
  console.debug(
    `calculateGoalsInNext5YearsSum with start armount [${startAmount}]`,
  );
  var additionalGoalsInNext5YearsSum = startAmount;
  if (additionalGoals != null) {
    console.debug('additional goals is non-null');
    const today = new Date();
    const dateIn2Years = new Date(
      today.getFullYear() + 2,
      today.getMonth(),
      today.getDate(),
    );
    const dateIn5Years = new Date(
      today.getFullYear() + 5,
      today.getMonth(),
      today.getDate(),
    );
    let additionalGoalsParsed = JSON.parse(additionalGoals);
    console.debug(additionalGoalsParsed);
    additionalGoalsParsed
      .filter(it => {
        // need to call JSON.parse because AsyncStorage only accepts Strings
        const [day, month, year] = it.goalDate.split('/');
        const goalDate = new Date(
          Date.UTC(
            parseInt(year, 10),
            parseInt(month, 10) - 1,
            parseInt(day, 10),
          ),
        );
        return goalDate > dateIn2Years && goalDate <= dateIn5Years;
      })
      .forEach(elem => {
        console.debug(
          'found an additional goal with goal date in the next two to five years, adding it to additionalGoalsInNext5YearsSum',
        );
        additionalGoalsInNext5YearsSum =
          additionalGoalsInNext5YearsSum +
          Number(elem.goalAmount.replace(/,/g, ''));
      });
  }
  console.debug(`returning ${additionalGoalsInNext5YearsSum}`);
  return additionalGoalsInNext5YearsSum;
};

const calculateGoalsAfterNext5YearsSum = (startAmount, additionalGoals) => {
  console.debug(
    `calculateGoalsAfterNext5YearsSum with start armount [${startAmount}]`,
  );
  var additionalGoalsAfterNext5YearsSum = startAmount;
  if (additionalGoals != null) {
    console.debug('additional goals is non-null');
    const today = new Date();
    const dateIn5Years = new Date(
      today.getFullYear() + 5,
      today.getMonth(),
      today.getDate(),
    );
    let additionalGoalsParsed = JSON.parse(additionalGoals);
    console.debug(additionalGoalsParsed);
    additionalGoalsParsed
      .filter(it => {
        // need to call JSON.parse because AsyncStorage only accepts Strings
        const [day, month, year] = it.goalDate.split('/');
        const goalDate = new Date(
          Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day)),
        );
        return goalDate > dateIn5Years;
      })
      .forEach(elem => {
        console.debug(
          'found an additional goal with goal date in the next two to five years, adding it to additionalGoalsInNext5YearsSum',
        );
        additionalGoalsAfterNext5YearsSum =
          additionalGoalsAfterNext5YearsSum +
          Number(elem.goalAmount.replace(/,/g, ''));
      });
  }
  console.debug(`returning ${additionalGoalsAfterNext5YearsSum}`);
  return additionalGoalsAfterNext5YearsSum;
};

/**
 * Calculate the Safe / SRRI 1-2 recommendation. This accumulates the sum of all goals that have a goal date within the next two years (including property, pension, and additional goals).
 * If the individual's income x3 is greater than or equal to the resulting sum, the safe recommendation will be the triple income.
 * Otherwise the safe is yet to be filled and the safe recommendation will be the accumulated sum.
 * @param {*} income
 * @param {*} additionalGoals
 * @param {*} goalDateProperty
 * @param {*} goalAmountProperty
 * @param {*} goalDatePension
 * @param {*} goalAmountPension
 * @returns
 */
const calculateSafeRecommendation = (
  income,
  additionalGoals,
  goalDateProperty,
  goalAmountProperty,
  goalDatePension,
  goalAmountPension,
) => {
  console.debug(`calculating safe recommendation`);
  var tripleIncome = income * 3;
  var additionalGoalsInNext2YearsSum = 0;
  const today = new Date();
  const dateIn2Years = new Date(
    today.getFullYear() + 2,
    today.getMonth(),
    today.getDate(),
  );
  if (goalDateProperty <= dateIn2Years)
    additionalGoalsInNext2YearsSum =
      additionalGoalsInNext2YearsSum + goalAmountProperty;
  if (goalDatePension <= dateIn2Years)
    additionalGoalsInNext2YearsSum =
      additionalGoalsInNext2YearsSum + goalAmountPension;
  // add all additional goals' amounts for which the goal date is within the next 2 years
  additionalGoalsInNext2YearsSum = calculateGoalsInNext2YearsSum(
    additionalGoalsInNext2YearsSum,
    additionalGoals,
  );
  // if income * 3 < sum of goals in next 2 years:
  // sum of goals in next 2 years
  // else
  // income * 3
  console.debug(
    `comparing tripleIncome [${tripleIncome}] with additionalGoalsInNext2YearsSum [${additionalGoalsInNext2YearsSum}]`,
  );
  if (tripleIncome < additionalGoalsInNext2YearsSum) {
    console.debug(`tripleIncome < additionalGoalsInNext2YearsSum`);
    return additionalGoalsInNext2YearsSum;
  } else {
    console.debug(`tripleIncome >= additionalGoalsInNext2YearsSum`);
    return tripleIncome;
  }
};

/**
 * Calculate the SRRI 3 recommendation. This accumulates the sum of all goals that have a goal date between the next two years and the next five years (including property, pension, and additional goals).
 * @param {*} additionalGoals
 * @param {*} goalDateProperty
 * @param {*} goalAmountProperty
 * @param {*} goalDatePension
 * @param {*} goalAmountPension
 * @returns
 */
const calculateSrri3 = (
  additionalGoals,
  goalDateProperty,
  goalAmountProperty,
  goalDatePension,
  goalAmountPension,
) => {
  var srri3 = 0;
  const today = new Date();
  const dateIn2Years = new Date(
    today.getFullYear() + 2,
    today.getMonth(),
    today.getDate(),
  );
  const dateIn5Years = new Date(
    today.getFullYear() + 5,
    today.getMonth(),
    today.getDate(),
  );
  console.debug(
    `checking if goalDateProperty > dateIn2Years && goalDateProperty <= dateIn5Years`,
  );
  if (goalDateProperty > dateIn2Years && goalDateProperty <= dateIn5Years) {
    srri3 = srri3 + goalAmountProperty;
  }
  console.debug(
    `checking if goalDatePension > dateIn2Years && goalDatePension <= dateIn5Years`,
  );
  if (goalDatePension > dateIn2Years && goalDatePension <= dateIn5Years) {
    srri3 = srri3 + goalAmountPension;
  }
  // add all additional goals' amounts for which the goal date is within the next 2-5 years
  console.debug(
    `add all additional goals' amounts for which the goal date is within the next 2-5 years`,
    additionalGoals,
  );
  srri3 = calculateGoalsInNext5YearsSum(srri3, additionalGoals);
  console.debug(`successfully calculated srri3 as [${srri3}]`);
  return srri3;
};

/**
 * Calculate the SRRI 3-7 recommendation. This accumulates the sum of the individual's current SRRI 1-2, current SRRI 3, and current SRRI 3-7 and subtracts the individual's calculated SRRI 1-2 and SRRI 3 recommendations.
 * @param {*} currentSrriData
 * @param {*} newSrri1_2
 * @param {*} newSrri3
 * @returns
 */
const calculateSrri3_7 = (currentSrriData, newSrri1_2, newSrri3) => {
  const currentSrri1_2 = currentSrriData.filter(
    it => it.type === srriEnum.ASSETS_SRRI_1_2,
  )[0].overallValue;
  const currentSrri3 = currentSrriData.filter(
    it => it.type === srriEnum.ASSETS_SRRI_3,
  )[0].overallValue;
  const currentSrri3_7 = currentSrriData.filter(
    it => it.type === srriEnum.ASSETS_SRRI_3_7,
  )[0].overallValue;
  return currentSrri1_2 + currentSrri3 + currentSrri3_7 - newSrri1_2 - newSrri3;
};

const calculateGoalDate = (dateFrom, yearsToBeAdded) => {
  console.debug(addYears(dateFrom, yearsToBeAdded));
  return addYears(dateFrom, yearsToBeAdded);
};

const calculateDaysUntilGoal = goalDate => {
  const oneDay = 24 * 60 * 60 * 1000; // hours*minutes*seconds*milliseconds
  return Math.round(Math.abs((goalDate - Date.now()) / oneDay));
};

const calculateDailySavingsRateProperty = (
  requiredCapital,
  newSrri3_7,
  daysUntilGoal,
) => {
  // TODO: - other amounts ie Bausparvertraege
  return (requiredCapital - newSrri3_7) / daysUntilGoal;
};

const calculateDailySavingsRatePension = (requiredCapital, daysUntilGoal) => {
  // TODO: - other amounts ie Bausparvertraege
  return calculateDailySavingsRate(requiredCapital, daysUntilGoal);
};

const calculateDailySavingsRate = (requiredCapital, daysUntilGoal) => {
  return requiredCapital / daysUntilGoal;
};

const addYears = (date, years) => {
  console.debug(date.getFullYear() + years);
  console.debug(date.getMonth());
  console.debug(date.getDate());
  return new Date(date.getFullYear() + years, date.getMonth(), date.getDate());
};

const twoDecimals = num => {
  return (Math.round(num * 100) / 100).toFixed(2);
};
