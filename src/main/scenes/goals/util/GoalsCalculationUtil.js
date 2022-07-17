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

export const propertyPensionEnum = {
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
    console.log('calculating suggestions...'); 
    return getAsyncStorage('currentIncome')
    .then((currentIncomeFromStorage) => {
        return getAsyncStorage('currentSrriStatus')
        .then((currentSrriStatusFromStorage) => {
            return getAsyncStorage('currentOtherStatusAssets')
            .then((currentOtherStatusAssetsFromStorage) => {
                return getAsyncStorage('currentOtherStatusPayments')
                .then((currentOtherStatusPaymentsFromStorage) => {
                    return getAsyncStorage('dateOfBirth')
                    .then((dateOfBirthFromStorage) => {
                        console.log(`dateOfBirthFromStorage: ${dateOfBirthFromStorage}`);
                        return getAsyncStorage('additionalGoals')
                        .then((additionalGoalsFromStorage) => {
                            // 1. Safe
                            const newSrri1_2 = calculateSrri1_2(currentIncomeFromStorage, additionalGoalsFromStorage);
                            const [day, month, year] = dateOfBirthFromStorage.split('/');
                            const today = new Date();
                            const goalDateSafe = calculateGoalDate(today, 2); // goal date for safe is always 2 years from now
                            const daysUntilGoalSafe = calculateDaysUntilGoal(goalDateSafe);
                            const goalAmountSafe = newSrri1_2;
                            // TODO: calculate savings rate safe
                            // TODO: save above to storage like we do for property and pension
                            // 2. Property
                            const dobAsDate = new Date(Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day)));
                            const goalDateProperty = calculateGoalDate(dobAsDate, 45);    
                            const daysUntilGoalProperty = calculateDaysUntilGoal(goalDateProperty);
                            const goalAmountProperty = Number(twoDecimals(currentIncomeFromStorage / 2 * 12 * 100 / 6 * 5 / 4));
                            const pensionProperty = Number(twoDecimals(goalAmountProperty * 0.03 / 12));
                            const requiredCapitalProperty = goalAmountProperty * 0.2;;
                            // 3. Pension
                            const goalDatePension = calculateGoalDate(dobAsDate, 65);
                            const daysUntilGoalPension = calculateDaysUntilGoal(goalDatePension);
                            const pensionPension = Number(twoDecimals(currentIncomeFromStorage * 0.7));
                            const goalAmountPension = Number(twoDecimals(currentIncomeFromStorage * 0.15));
                            const requiredCapitalPension = goalAmountPension * 12 * 100 / 5;
                            // new Srri 3 will be any goal that has a goal date within the next 5 years (planned purchases + additional goals with goal date < 5 years from now)
                            const newSrri3 = calculateSrri3(additionalGoalsFromStorage, goalDateProperty, goalAmountProperty, goalDatePension, goalAmountPension);
                            const newSrri3_7 = calculateSrri3_7(currentSrriStatusFromStorage, newSrri1_2, newSrri3);
                            const savingsRateDailyProperty = Number(twoDecimals(calculateDailySavingsRateProperty(requiredCapitalProperty, newSrri3_7, daysUntilGoalProperty)));
                            const savingsRateMonthlyProperty = Number(twoDecimals(savingsRateDailyProperty * 365 / 12)); 
                            const savingsRateDailyPension = Number(twoDecimals(calculateDailySavingsRatePension(requiredCapitalPension, daysUntilGoalPension)));
                            const savingsRateMonthlyPension = Number(twoDecimals(savingsRateDailyPension * 365 / 12));
                            return setAsyncStorage('srriRecommendations', {
                                [srriEnum.ASSETS_SRRI_1_2]: newSrri1_2,
                                [srriEnum.ASSETS_SRRI_3]: newSrri3,
                                [srriEnum.ASSETS_SRRI_3_7]: newSrri3_7
                            })
                            .then(_ => {
                                return setAsyncStorage('propertyRecommendations', {
                                    [propertyPensionEnum.GOAL_DATE]: goalDateProperty,
                                    [propertyPensionEnum.DAYS_UNTIL_GOAL]: daysUntilGoalProperty,
                                    [propertyPensionEnum.GOAL_AMOUNT]: goalAmountProperty,
                                    [propertyPensionEnum.PENSION_PREDICTION]: pensionProperty,
                                    [propertyPensionEnum.CAPITAL_REQUIRED]: requiredCapitalProperty,
                                    [propertyPensionEnum.SAVINGS_RATE_DAILY]: savingsRateDailyProperty,
                                    [propertyPensionEnum.SAVINGS_RATE_MONTHLY]: savingsRateMonthlyProperty,
                                    [propertyPensionEnum.MAX_DAYS_UNTIL_GOAL]: daysUntilGoalProperty * 2,
                                    [propertyPensionEnum.MAX_GOAL_AMOUNT]: goalAmountProperty * 2,
                                    [propertyPensionEnum.MAX_PENSION_PREDICTION]: pensionProperty * 2,
                                    [propertyPensionEnum.MAX_CAPITAL_REQUIRED]: requiredCapitalProperty * 2,
                                    [propertyPensionEnum.MAX_SAVINGS_RATE_DAILY]: savingsRateDailyProperty * 2,
                                    [propertyPensionEnum.MAX_SAVINGS_RATE_MONTHLY]: savingsRateMonthlyProperty * 2,
                                })
                                .then(_ => {
                                    return setAsyncStorage('pensionRecommendations', {
                                        [propertyPensionEnum.GOAL_DATE]: goalDatePension,
                                        [propertyPensionEnum.DAYS_UNTIL_GOAL]: daysUntilGoalPension,
                                        [propertyPensionEnum.PENSION_PREDICTION]: pensionPension,
                                        [propertyPensionEnum.GOAL_AMOUNT]: goalAmountPension,
                                        [propertyPensionEnum.CAPITAL_REQUIRED]: requiredCapitalPension,
                                        [propertyPensionEnum.SAVINGS_RATE_DAILY]: savingsRateDailyPension,
                                        [propertyPensionEnum.SAVINGS_RATE_MONTHLY]: savingsRateMonthlyPension,
                                        [propertyPensionEnum.MAX_DAYS_UNTIL_GOAL]: daysUntilGoalPension * 2,
                                        [propertyPensionEnum.MAX_GOAL_AMOUNT]: goalAmountPension * 2,
                                        [propertyPensionEnum.MAX_PENSION_PREDICTION]: pensionPension * 2,
                                        [propertyPensionEnum.MAX_CAPITAL_REQUIRED]: requiredCapitalPension * 2,
                                        [propertyPensionEnum.MAX_SAVINGS_RATE_DAILY]: savingsRateDailyPension * 2,
                                        [propertyPensionEnum.MAX_SAVINGS_RATE_MONTHLY]: savingsRateMonthlyPension * 2,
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
  
const calculateSrri1_2 = (income, additionalGoals) => {
    var srri1_2 = income * 3;
    // add all additional goals' amounts for which the goal date is within the next 2 years
    var additionalGoalsInNext2YearsSum = 0;
    const today = new Date();
    const dateIn2Years = new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
    if (additionalGoals != null) {
        console.log('additional goals is non-null');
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
    // if income * 3 >= sum of goals in next 2 years:
    // income * 3 else 
    // else sum of goals in next 2 years
    if (srri1_2 < additionalGoalsInNext2YearsSum) {
        srri1_2 = additionalGoalsInNext2YearsSum;
    }
    return srri1_2;
};
  
const calculateSrri3 = (additionalGoals, goalDateProperty, goalAmountProperty, goalDatePension, goalAmountPension) => {
    const srri3 = 0;
    const today = new Date();
    const dateIn2Years = new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
    const dateIn5Years = new Date(today.getFullYear() + 5, today.getMonth(), today.getDate());
    if (goalDateProperty <= dateIn5Years) srri3 = srri3 + goalAmountProperty;
    if (goalDatePension <= dateIn5Years) srri3 = srri3 + goalAmountPension;
    // add all additional goals' amounts for which the goal date is within the next 5 years
    if (additionalGoals != null) {
        console.log('additional goals is non-null');
        let additionalGoalsParsed = JSON.parse(additionalGoals);
        console.log(additionalGoalsParsed);
        additionalGoalsParsed.filter(it => { // need to call JSON.parse because AsyncStorage only accepts Strings
            const [day, month, year] = it.goalDate.split('/');
            const goalDate = new Date(Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day)));
            return goalDate > dateIn2Years && goalDate <= dateIn5Years;
        }).forEach(elem => {
            console.log('found an additional goal with goal date in the next three to five years, adding it to srri3')
            srri3 = srri3 + elem.goalAmount;
        });
    }
    return srri3;
};
  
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
    return requiredCapital / daysUntilGoal;
}

const addYears = (date, years) => {
    return new Date(date.getFullYear() + years, date.getMonth(), date.getDate());
}

const twoDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2);
}