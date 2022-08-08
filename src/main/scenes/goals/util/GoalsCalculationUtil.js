import { setAsyncStorage, getAsyncStorage } from 'src/util/StorageHelper';
import { useTranslation } from 'react-i18next';

export const srriEnum = {
    MONTHLY_NET_INCOME: 'MONTHLY_NET_INCOME',
	ASSETS_SRRI_1_2: 'ASSETS_SRRI_1_2',
	ASSETS_SRRI_3: 'ASSETS_SRRI_3',
    ASSETS_SRRI_3_7: 'ASSETS_SRRI_3_7'
}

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
    CONSUMPTION_SAVINGS: 'CONSUMPTION_SAVINGS'
}

export const goalEnum = {
    GOAL_DATE: 'GOAL_DATE',
	DAYS_UNTIL_GOAL: 'DAYS_UNTIL_GOAL',
	GOAL_AMOUNT: 'GOAL_AMOUNT',
	PENSION_PREDICTION: 'PENSION_PREDICTION',
    CAPITAL_REQUIRED: 'CAPITAL_REQUIRED',
    SAVINGS_RATE_DAILY: 'SAVINGS_RATE_DAILY',
    SAVINGS_RATE_MONTHLY: 'SAVINGS_RATE_MONTHLY',
    MAX_DAYS_UNTIL_GOAL: 'MAX_DAYS_UNTIL_GOAL',
	MAX_GOAL_AMOUNT: 'MAX_GOAL_AMOUNT',
	MAX_PENSION_PREDICTION: 'MAX_PENSION_PREDICTION',
    MAX_CAPITAL_REQUIRED: 'MAX_CAPITAL_REQUIRED',
    MAX_SAVINGS_RATE_DAILY: 'MAX_SAVINGS_RATE_DAILY',
    MAX_SAVINGS_RATE_MONTHLY: 'MAX_SAVINGS_RATE_MONTHLY'
}

/**
 * Calculates all sugggestions.
 * @param {*} currentSrriData 
 * @param {*} currentOtherStatusAssetsData 
 * @param {*} currentOtherStatusPaymentsData 
 * @returns 
 */
export const calculateGoalSuggestions = () => {
    const { t } = useTranslation();
    console.log('calculating suggestions...'); 
    return getAsyncStorage('currentIncome')
    .then((currentIncomeFromStorage) => {
        return getAsyncStorage('currentSrriStatus')
        .then((currentSrriStatusFromStorage) => {
            return getAsyncStorage('currentOtherStatusAssets')
            .then((currentOtherStatusAssetsFromStorage) => {
                return getAsyncStorage('dateOfBirth')
                .then((dateOfBirthFromStorage) => {
                    console.log(`dateOfBirthFromStorage: ${dateOfBirthFromStorage}`);
                    return getAsyncStorage('additionalGoals')
                    .then((additionalGoalsFromStorage) => {
                        // prepare calculations
                        const dobAsDate = new Date(Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day)));
                        const goalDateProperty = calculateGoalDate(dobAsDate, 45); 
                        const goalDatePension = calculateGoalDate(dobAsDate, 65);
                        const daysUntilGoalProperty = calculateDaysUntilGoal(goalDateProperty);
                        const daysUntilGoalPension = calculateDaysUntilGoal(goalDatePension);
                        const goalAmountProperty = Number(twoDecimals(currentIncomeFromStorage / 2 * 12 * 100 / 6 * 5 / 4));
                        const goalAmountPension = Number(twoDecimals(currentIncomeFromStorage * 0.15));
                        // SRRI 1-2 = short term horizon 
                        // SRRI 3 = medium  term horizon
                        // SRRI 3-7 = long term horizon
                        const newSrri1_2 = calculateSafeRecommendation(currentIncomeFromStorage, additionalGoalsFromStorage, goalDateProperty, goalAmountProperty, goalDatePension, goalAmountPension);
                        const newSrri3 = calculateSrri3(additionalGoalsFromStorage, goalDateProperty, goalAmountProperty, goalDatePension, goalAmountPension);
                        const newSrri3_7 = calculateSrri3_7(currentSrriStatusFromStorage, newSrri1_2, newSrri3);
                        // 1. "Safe Goal" - short term <2 years
                        const [day, month, year] = dateOfBirthFromStorage.split('/');
                        const today = new Date();
                        const goalAmountSafe = newSrri1_2;
                        const goalDateSafe = calculateGoalDate(today, 2); // goal date for safe is always 2 years from now if safe is not full yet
                        const daysUntilGoalSafe = calculateDaysUntilGoal(goalDateSafe);
                        const liquidAssets = currentSrriStatusFromStorage.filter(it => it.type == srriEnum.ASSETS_SRRI_1_2)[0].overallValue;
                        const gapSafe = goalAmountSafe - liquidAssets;
                        const savingsRateDailySafe = gapSafe >= 0 ? (gap / daysUntilGoalSafe) : 0;
                        const savingsRateMonthlySafe = gapSafe >= 0 ? Number(twoDecimals(savingsRateDailySafe * 365 / 12)) : 0; 
                        if (gapSafe < 0) { // override if goal already fulfilled
                            goalDateSafe = null;
                            daysUntilGoalSafe = 0;
                        }
                        // 2. "5 Years Goal" - medium term <5 years
                        const goalDate5Years = calculateGoalDate(today, 5); // goal date for this goal is always 5 years from now
                        const daysUntilGoal5Years = calculateDaysUntilGoal(goalDate5Years);
                        const goalAmount5Years = newSrri3;
                        const plannableAssets = currentSrriStatusFromStorage.filter(it => it.type == srriEnum.ASSETS_SRRI_3)[0].overallValue;
                        const toFill5Years = gapSafe < 0 ? gapSafe * (-1) : 0;
                        const gap5Years = goalAmount5Years - plannableAssets - toFill5Years;
                        const savingsRateDaily5Years = gap5Years >= 0 ? gap5Years / daysUntilGoal5Years : 0;
                        const savingsRateMonthly5Years = gap5Years >= 0 ? Number(twoDecimals(savingsRateDaily5Years * 365 / 12)) : 0; 
                        if (gap5Years < 0) { // override if goal already fulfilled
                            goalAmount5Years = null;
                            daysUntilGoal5Years = 0;
                        }
                        // 3. "Property Goal" - long term (depending on age) > 5 years   
                        const pensionProperty = Number(twoDecimals(goalAmountProperty * 0.03 / 12));
                        const requiredCapitalProperty = goalAmountProperty * 0.2;
                        console.log('filtering plannable assets: ');
                        console.log(plannableAssets);
                        const propertyAssets = plannableAssets.filter(it => it.label == t("Goals.Status.propertySavings")).value;
                        const pensionAssets = plannableAssets.filter(it => it.label == t("Goals.Status.pensionSavings")).value;
                        const additionalGoalsAfterNext5YearsSum = calculateGoalsAfterNext5YearsSum(0, additionalGoalsFromStorage);
                        const toFillProperty = gap5Years < 0 ? gap5Years * (-1) - propertyAssets - pensionAssets - additionalGoalsAfterNext5YearsSum : 0;
                        const gapProperty = requiredCapitalProperty - propertyAssets - toFillProperty;
                        const savingsRateDailyProperty = gapProperty >= 0 ? gapProperty / daysUntilGoalProperty : 0;
                        const savingsRateMonthlyProperty = gapProperty >= 0 ? Number(twoDecimals(savingsRateDailyProperty * 365 / 12)) : 0;
                        // no need to override if goal already fulfilled
                        // 4. "Pension Goal" - long term (depending on age) > 5 years
                        const pensionPension = Number(twoDecimals(currentIncomeFromStorage * 0.7));
                        const requiredCapitalPension = goalAmountPension * 12 * 100 / 5;
                        const toFillPension = gapProperty < 0 ? gapProperty * (-1) - pensionAssets - additionalGoalsAfterNext5YearsSum : 0;
                        const gapPension = requiredCapitalPension - toFillPension;
                        const savingsRateDailyPension = gapPension >= 0 ? gapPension / daysUntilGoalPension : 0;
                        const savingsRateMonthlyPension = gapPension >= 0 ? Number(twoDecimals(savingsRateDailyPension * 365 / 12)) : 0;
                        // no need to override if goal already fulfilled
                        // STORE IN DB
                        return setAsyncStorage('srriRecommendations', {
                            [srriEnum.ASSETS_SRRI_1_2]: newSrri1_2,
                            [srriEnum.ASSETS_SRRI_3]: newSrri3,
                            [srriEnum.ASSETS_SRRI_3_7]: newSrri3_7
                        })
                        .then(_ => {
                            return setAsyncStorage('safeRecommendations', {
                                [goalEnum.GOAL_DATE]: goalDateSafe,
                                [goalEnum.DAYS_UNTIL_GOAL]: daysUntilGoalSafe,
                                [goalEnum.GOAL_AMOUNT]: goalAmountSafe,
                                [goalEnum.SAVINGS_RATE_DAILY]: savingsRateDailySafe,
                                [goalEnum.SAVINGS_RATE_MONTHLY]: savingsRateMonthlySafe,
                                [goalEnum.MAX_DAYS_UNTIL_GOAL]: daysUntilGoalSafe * 2,
                                [goalEnum.MAX_GOAL_AMOUNT]: goalAmountSafe * 2,
                                [goalEnum.MAX_SAVINGS_RATE_DAILY]: savingsRateDailySafe * 2,
                                [goalEnum.MAX_SAVINGS_RATE_MONTHLY]: savingsRateMonthlySafe * 2,
                            })
                            .then(_ => {
                                return setAsyncStorage('propertyRecommendations', {
                                    [goalEnum.GOAL_DATE]: goalDateProperty,
                                    [goalEnum.DAYS_UNTIL_GOAL]: daysUntilGoalProperty,
                                    [goalEnum.GOAL_AMOUNT]: goalAmountProperty,
                                    [goalEnum.PENSION_PREDICTION]: pensionProperty,
                                    [goalEnum.CAPITAL_REQUIRED]: requiredCapitalProperty,
                                    [goalEnum.SAVINGS_RATE_DAILY]: savingsRateDailyProperty,
                                    [goalEnum.SAVINGS_RATE_MONTHLY]: savingsRateMonthlyProperty,
                                    [goalEnum.MAX_DAYS_UNTIL_GOAL]: daysUntilGoalProperty * 2,
                                    [goalEnum.MAX_GOAL_AMOUNT]: goalAmountProperty * 2,
                                    [goalEnum.MAX_PENSION_PREDICTION]: pensionProperty * 2,
                                    [goalEnum.MAX_CAPITAL_REQUIRED]: requiredCapitalProperty * 2,
                                    [goalEnum.MAX_SAVINGS_RATE_DAILY]: savingsRateDailyProperty * 2,
                                    [goalEnum.MAX_SAVINGS_RATE_MONTHLY]: savingsRateMonthlyProperty * 2,
                                })
                                .then(_ => {
                                    return setAsyncStorage('pensionRecommendations', {
                                        [goalEnum.GOAL_DATE]: goalDatePension,
                                        [goalEnum.DAYS_UNTIL_GOAL]: daysUntilGoalPension,
                                        [goalEnum.PENSION_PREDICTION]: pensionPension,
                                        [goalEnum.GOAL_AMOUNT]: goalAmountPension,
                                        [goalEnum.CAPITAL_REQUIRED]: requiredCapitalPension,
                                        [goalEnum.SAVINGS_RATE_DAILY]: savingsRateDailyPension,
                                        [goalEnum.SAVINGS_RATE_MONTHLY]: savingsRateMonthlyPension,
                                        [goalEnum.MAX_DAYS_UNTIL_GOAL]: daysUntilGoalPension * 2,
                                        [goalEnum.MAX_GOAL_AMOUNT]: goalAmountPension * 2,
                                        [goalEnum.MAX_PENSION_PREDICTION]: pensionPension * 2,
                                        [goalEnum.MAX_CAPITAL_REQUIRED]: requiredCapitalPension * 2,
                                        [goalEnum.MAX_SAVINGS_RATE_DAILY]: savingsRateDailyPension * 2,
                                        [goalEnum.MAX_SAVINGS_RATE_MONTHLY]: savingsRateMonthlyPension * 2,
                                    });
                                });
                            });
                        });
                    });
                }); 
            });
        });
    });
};

const calculateGoalsInNext2YearsSum = (startAmount, additionalGoals) => {
    var additionalGoalsInNext2YearsSum = startAmount;
    if (additionalGoals != null) {
        console.log('additional goals is non-null');
        const today = new Date();
        const dateIn2Years = new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
        let additionalGoalsParsed = JSON.parse(additionalGoals);
        console.log(additionalGoalsParsed);
        additionalGoalsParsed.filter(it => { // need to call JSON.parse because AsyncStorage only accepts Strings
            const [day, month, year] = it.goalDate.split('/');
            const goalDate = new Date(Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day)));
            return goalDate <= dateIn2Years;
        }).forEach(elem => {
            console.log('found an additional goal with goal date in the next two years, adding it to additionalGoalsInNext2YearsSum')
            additionalGoalsInNext2YearsSum = additionalGoalsInNext2YearsSum + elem.goalAmount;
        });
    }
    return additionalGoalsInNext2YearsSum;
}

const calculateGoalsInNext5YearsSum = (startAmount, additionalGoals) => {
    var additionalGoalsInNext5YearsSum = startAmount;
    if (additionalGoals != null) {
        console.log('additional goals is non-null');
        const today = new Date();
        const dateIn2Years = new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
        const dateIn5Years = new Date(today.getFullYear() + 5, today.getMonth(), today.getDate());
        let additionalGoalsParsed = JSON.parse(additionalGoals);
        console.log(additionalGoalsParsed);
        additionalGoalsParsed.filter(it => { // need to call JSON.parse because AsyncStorage only accepts Strings
            const [day, month, year] = it.goalDate.split('/');
            const goalDate = new Date(Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day)));
            return goalDate > dateIn2Years && goalDate <= dateIn5Years;
        }).forEach(elem => {
            console.log('found an additional goal with goal date in the next two to five years, adding it to additionalGoalsInNext5YearsSum')
            additionalGoalsInNext5YearsSum = additionalGoalsInNext5YearsSum + elem.goalAmount;
        });
    }
    return additionalGoalsInNext5YearsSum;
}

const calculateGoalsAfterNext5YearsSum = (startAmount, additionalGoals) => {
    var additionalGoalsAfterNext5YearsSum = startAmount;
    if (additionalGoals != null) {
        console.log('additional goals is non-null');
        const today = new Date();
        const dateIn5Years = new Date(today.getFullYear() + 5, today.getMonth(), today.getDate());
        let additionalGoalsParsed = JSON.parse(additionalGoals);
        console.log(additionalGoalsParsed);
        additionalGoalsParsed.filter(it => { // need to call JSON.parse because AsyncStorage only accepts Strings
            const [day, month, year] = it.goalDate.split('/');
            const goalDate = new Date(Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day)));
            return goalDate > dateIn5Years;
        }).forEach(elem => {
            console.log('found an additional goal with goal date in the next two to five years, adding it to additionalGoalsInNext5YearsSum')
            additionalGoalsAfterNext5YearsSum = additionalGoalsAfterNext5YearsSum + elem.goalAmount;
        });
    }
    return additionalGoalsAfterNext5YearsSum;
}
  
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
const calculateSafeRecommendation = (income, additionalGoals, goalDateProperty, goalAmountProperty, goalDatePension, goalAmountPension) => {
    var tripleIncome = income * 3;
    var additionalGoalsInNext2YearsSum = 0;
    const today = new Date();
    const dateIn2Years = new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
    if (goalDateProperty <= dateIn2Years) additionalGoalsInNext2YearsSum = additionalGoalsInNext2YearsSum + goalAmountProperty;
    if (goalDatePension <= dateIn2Years) additionalGoalsInNext2YearsSum = additionalGoalsInNext2YearsSum + goalAmountPension;
    // add all additional goals' amounts for which the goal date is within the next 2 years
    additionalGoalsInNext2YearsSum = calculateGoalsInNext2YearsSum(additionalGoalsInNext2YearsSum, additionalGoals);
    // if income * 3 < sum of goals in next 2 years:
    // sum of goals in next 2 years
    // else 
    // income * 3 
    if (tripleIncome < additionalGoalsInNext2YearsSum) {
        return additionalGoalsInNext2YearsSum;
    } else {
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
const calculateSrri3 = (additionalGoals, goalDateProperty, goalAmountProperty, goalDatePension, goalAmountPension) => {
    const srri3 = 0;
    const today = new Date();
    const dateIn2Years = new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
    const dateIn5Years = new Date(today.getFullYear() + 5, today.getMonth(), today.getDate());
    if (goalDateProperty > dateIn2Years && goalDateProperty <= dateIn5Years) srri3 = srri3 + goalAmountProperty;
    if (goalDatePension > dateIn2Years && goalDatePension <= dateIn5Years) srri3 = srri3 + goalAmountPension;
    // add all additional goals' amounts for which the goal date is within the next 5 years
    srri3 = calculateGoalsInNext5YearsSum(srri3, additionalGoals);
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
    const currentSrri1_2 = currentSrriData.filter(it => it.type == srriEnum.ASSETS_SRRI_1_2)[0].overallValue;
    const currentSrri3 = currentSrriData.filter(it => it.type == srriEnum.ASSETS_SRRI_3)[0].overallValue;
    const currentSrri3_7 = currentSrriData.filter(it => it.type == srriEnum.ASSETS_SRRI_3_7)[0].overallValue;
    return currentSrri1_2 + currentSrri3 + currentSrri3_7 - newSrri1_2 - newSrri3;
}

const calculateGoalDate = (dateFrom, daysToBeAdded) => {
    return addYears(dateFrom, daysToBeAdded);
}

const calculateDaysUntilGoal = (goalDate) => {
    const oneDay = 24 * 60 * 60 * 1000; // hours*minutes*seconds*milliseconds
    return Math.round(Math.abs((goalDate - Date.now()) / oneDay));
}

const calculateDailySavingsRateProperty = (requiredCapital, newSrri3_7, daysUntilGoal) => {
    // TODO: - other amounts ie Bausparvertraege
    return (requiredCapital - newSrri3_7) / daysUntilGoal;
}

const calculateDailySavingsRatePension = (requiredCapital, daysUntilGoal) => {
    // TODO: - other amounts ie Bausparvertraege
    return calculateDailySavingsRate(requiredCapital, daysUntilGoal);
}

const calculateDailySavingsRate = (requiredCapital, daysUntilGoal) => {
    return requiredCapital / daysUntilGoal;
}

const addYears = (date, years) => {
    return new Date(date.getFullYear() + years, date.getMonth(), date.getDate());
}

const twoDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2);
}