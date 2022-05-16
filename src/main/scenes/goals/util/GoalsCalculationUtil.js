import { setAsyncStorage } from 'src/util/StorageHelper';
import { useTranslation } from 'react-i18next';
const { t } = useTranslation();

export const srriEnum = {
    MONTHLY_NET_INCOME: t("Goals.Status.monthlyNetIncome"),
	ASSETS_SRRI_1_2: t("Goals.Status.liquidAssets"),
	ASSETS_SRRI_3: t("Goals.Status.plannableAssets"),
    ASSETS_SRRI_3_7: t("Goals.Status.individualAssets")
}

export const otherStatusEnum = {
	REAL_ESTATE_ASSETS: t("Goals.Status.realEstateAssets"),
	OTHER_ASSETS: t("Goals.Status.otherAssets"),
	REAL_ESTATE_FINANCING: t("Goals.Status.realEstateFinancing"),
    OTHER_LIABILITIES: t("Goals.Status.otherLiabilities")
}

export const propertyPensionEnum = {
    GOAL_DATE: t("Goals.Status.goalDate"),
	DAYS_UNTIL_GOAL: t("Goals.Status.daysUntilGoal"),
	GOAL_AMOUNT: t("Goals.Status.goalAmount"),
	PENSION_PREDICTION: t("Goals.Status.pensionPredictionMonthly"),
    CAPITAL_REQUIRED: t("Goals.Status.requiredCapital"),
    SAVINGS_RATE_DAILY: t("Goals.Status.dailySavingsRate"),
    SAVINGS_RATE_MONTHLY: t("Goals.Status.monthlySavingsRate"),
    MAX_DAYS_UNTIL_GOAL: t("Goals.Status.maxDaysUntilGoal"),
	MAX_GOAL_AMOUNT: t("Goals.Status.maxGoalAmount"),
	MAX_PENSION_PREDICTION: t("Goals.Status.maxPensionPredictionMonthly"),
    MAX_CAPITAL_REQUIRED: t("Goals.Status.maxRequiredCapital"),
    MAX_SAVINGS_RATE_DAILY: t("Goals.Status.maxDailySavingsRate"),
    MAX_SAVINGS_RATE_MONTHLY: t("Goals.Status.maxMonthlySavingsRate")
}

export const calculateGoalSuggestions = (netIncome, currentSrriData, currentOtherStatusData) => {
    console.log('calculating suggestions...'); 
    console.log(netIncome);
    console.log(currentSrriData);
    console.log(currentOtherStatusData);
    // 1. Safe
    const newSrri1_2 = calculateSrri1_2(netIncome);
    // 2. Property
    const dateOfBirth = new Date(1992, 8, 21); // TODO: get this from initial profile setup questions
    const goalDateProperty = calculateGoalDate(dateOfBirth, 45);    
    const daysUntilGoalProperty = calculateDaysUntilGoal(goalDateProperty);
    const goalAmountProperty = Number(twoDecimals(netIncome / 2 * 12 * 100 / 6 * 5 / 4));
    const pensionProperty = Number(twoDecimals(goalAmountProperty * 0.03 / 12));
    const requiredCapitalProperty = goalAmountProperty * 0.2;;
    // 3. Pension
    const goalDatePension = calculateGoalDate(dateOfBirth, 65);
    const daysUntilGoalPension = calculateDaysUntilGoal(goalDatePension);
    const pensionPension = Number(twoDecimals(netIncome * 0.7));
    const goalAmountPension = Number(twoDecimals(netIncome * 0.15));
    const requiredCapitalPension = goalAmountPension * 12 * 100 / 5;
    // new Srri 3 will be any goal that has a goal date within the next 5 years
    // TODO: add any additional goals the user has added (if within next 5 years)
    const newSrri3 = calculateSrri3(goalDateProperty, goalDatePension);
    const newSrri3_7 = calculateSrri3_7(currentSrriData, newSrri1_2, newSrri3);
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
        setAsyncStorage('propertyRecommendations', {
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
        });
    })
    .then(_ => {
        setAsyncStorage('pensionRecommendations', {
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
};
  
const calculateSrri1_2 = (income) => {
    return income * 3;
};
  
const calculateSrri3 = (goalDateProperty, goalDatePension) => {
    const srri3 = 0;
    const today = new Date();
    const dateIn5Years = new Date(today.getFullYear() + 5, today.getMonth(), today.getDate());
    if (goalDateProperty <= dateIn5Years) srri3 = srri3 + goalDateProperty;
    if (goalDatePension <= dateIn5Years) srri3 = srri3 + goalDatePension;
    return srri3;
};
  
const calculateSrri3_7 = (currentSrriData, newSrri1_2, newSrri3) => {
    const currentSrri1_2 = currentSrriData.filter(it => it.title == srriEnum.ASSETS_SRRI_1_2)[0].overallValue;
    const currentSrri3 = currentSrriData.filter(it => it.title == srriEnum.ASSETS_SRRI_3)[0].overallValue;
    const currentSrri3_7 = currentSrriData.filter(it => it.title == srriEnum.ASSETS_SRRI_3_7)[0].overallValue;
    return currentSrri1_2 + currentSrri3 + currentSrri3_7 - newSrri1_2 - newSrri3;
}

const calculateGoalDate = (dateOfBirth, daysToBeAdded) => {
    return addYears(dateOfBirth, daysToBeAdded);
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