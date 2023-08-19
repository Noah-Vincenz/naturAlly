import Realm from 'realm';

export const QUESTIONS_SCHEMA = 'QuestionsSchema';
export const OPTIONS_SCHEMA = 'OptionsSchema';
export const CATEGORIES_SCHEMA = 'CategoriesSchema';
export const COMPLETE_PROFILE_ANSWERS_SCHEMA = 'CompleteProfileAnswersSchema';
export const RISK_PROFILE_ANSWERS_SCHEMA = 'RiskProfileAnswersSchema';
export const COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA =
  'CompleteRiskProfileAnswersSchema';
export const ESG_PROFILE_ANSWERS_SUB_SCHEMA = 'ESGProfileAnswersSubSchema';
export const ESG_PROFILE_ANSWERS_SCHEMA = 'ESGProfileAnswersSchema';
export const USER_PROFILE_SCHEMA = 'UserProfileSchema';
export const REGISTRATION_SCHEMA = 'RegistrationSchema';
export const SAFE_RECOMMENDATION_SCHEMA = 'SafeRecommendationSchema';
export const PROPERTY_RECOMMENDATION_SCHEMA = 'PropertyRecommendationSchema';
export const PENSION_RECOMMENDATION_SCHEMA = 'PensionRecommendationSchema';
const goalEnum = {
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
  MAX_SAVINGS_RATE_MONTHLY: 'MAX_SAVINGS_RATE_MONTHLY',
};

class RegistrationSchema extends Realm.Object {}
RegistrationSchema = {
  name: REGISTRATION_SCHEMA,
  properties: {
    userId: 'string',
    firstName: 'string?',
    lastName: 'string?',
    userEmail: 'string',
    phoneNumber: 'string?',
  },
  primaryKey: 'userEmail',
};

const UserProfileSchema = {
  name: USER_PROFILE_SCHEMA,
  properties: {
    userId: 'string',
    userFirstName: 'string?',
    userLastName: 'string?',
    userEmail: 'string',
    userPhoneNumber: 'string?',
  },
  primaryKey: 'userId',
};

class RiskProfileAnswerSchema extends Realm.Object {}
RiskProfileAnswerSchema = {
  name: RISK_PROFILE_ANSWERS_SCHEMA,
  properties: {
    id: 'int',
    questionNumber: 'int?',
    optionId: 'int?',
    optionName: 'string?',
    points: 'int?',
    userId: 'string',
  },
  primaryKey: 'id',
};

class SafeRecommendationSchema extends Realm.Object {}
SafeRecommendationSchema = {
  name: SAFE_RECOMMENDATION_SCHEMA,
  properties: {
    userId: 'string',
    [goalEnum.GOAL_DATE]: 'date',
    [goalEnum.DAYS_UNTIL_GOAL]: 'int',
    [goalEnum.GOAL_AMOUNT]: 'int',
    [goalEnum.SAVINGS_RATE_DAILY]: 'float',
    [goalEnum.SAVINGS_RATE_MONTHLY]: 'int',
    [goalEnum.MAX_DAYS_UNTIL_GOAL]: 'int',
    [goalEnum.MAX_GOAL_AMOUNT]: 'int',
    [goalEnum.MAX_SAVINGS_RATE_DAILY]: 'float',
    [goalEnum.MAX_SAVINGS_RATE_MONTHLY]: 'int',
  },
  primaryKey: 'userId',
};

class PropertyRecommendationSchema extends Realm.Object {}
PropertyRecommendationSchema = {
  name: PROPERTY_RECOMMENDATION_SCHEMA,
  properties: {
    userId: 'string',
    [goalEnum.GOAL_DATE]: 'date',
    [goalEnum.DAYS_UNTIL_GOAL]: 'int',
    [goalEnum.GOAL_AMOUNT]: 'int',
    [goalEnum.PENSION_PREDICTION]: 'int',
    [goalEnum.CAPITAL_REQUIRED]: 'int',
    [goalEnum.SAVINGS_RATE_DAILY]: 'float',
    [goalEnum.SAVINGS_RATE_MONTHLY]: 'float',
    [goalEnum.MAX_DAYS_UNTIL_GOAL]: 'int',
    [goalEnum.MAX_GOAL_AMOUNT]: 'int',
    [goalEnum.MAX_PENSION_PREDICTION]: 'int',
    [goalEnum.MAX_CAPITAL_REQUIRED]: 'int',
    [goalEnum.MAX_SAVINGS_RATE_DAILY]: 'float',
    [goalEnum.MAX_SAVINGS_RATE_MONTHLY]: 'float',
  },
  primaryKey: 'userId',
};

class PensionRecommendationSchema extends Realm.Object {}
PensionRecommendationSchema = {
  name: PENSION_RECOMMENDATION_SCHEMA,
  properties: {
    userId: 'string',
    [goalEnum.GOAL_DATE]: 'date',
    [goalEnum.DAYS_UNTIL_GOAL]: 'int',
    [goalEnum.PENSION_PREDICTION]: 'int',
    [goalEnum.GOAL_AMOUNT]: 'int',
    [goalEnum.CAPITAL_REQUIRED]: 'int',
    [goalEnum.SAVINGS_RATE_DAILY]: 'float',
    [goalEnum.SAVINGS_RATE_MONTHLY]: 'float',
    [goalEnum.MAX_DAYS_UNTIL_GOAL]: 'int',
    [goalEnum.MAX_GOAL_AMOUNT]: 'int',
    [goalEnum.MAX_PENSION_PREDICTION]: 'int',
    [goalEnum.MAX_CAPITAL_REQUIRED]: 'int',
    [goalEnum.MAX_SAVINGS_RATE_DAILY]: 'float',
    [goalEnum.MAX_SAVINGS_RATE_MONTHLY]: 'float',
  },
  primaryKey: 'userId',
};

class CompleteRiskProfileAnswerSchema extends Realm.Object {}
CompleteRiskProfileAnswerSchema = {
  name: COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA,
  properties: {
    id: 'int',
    questionNumber: 'int?',
    optionId: 'int?',
    optionName: 'string?',
    type: 'string?',
    value: 'int?',
    points: 'int?',
    userId: 'string',
  },
  primaryKey: 'id',
};

class ESGProfileAnswerSubSchema extends Realm.Object {}
ESGProfileAnswerSubSchema = {
  name: ESG_PROFILE_ANSWERS_SUB_SCHEMA,
  properties: {
    id: 'int',
    questionNumber: 'int?',
    optionId: 'int?',
    optionName: 'string?',
    points: 'int?',
    userId: 'string',
  },
  primaryKey: 'id',
};

class ESGProfileAnswerSchema extends Realm.Object {}
ESGProfileAnswerSchema = {
  name: ESG_PROFILE_ANSWERS_SCHEMA,
  properties: {
    esgProfileAnswerSchema: {
      type: 'list',
      objectType: ESG_PROFILE_ANSWERS_SUB_SCHEMA,
    },
    userId: 'string',
  },
  primaryKey: 'userId',
};

class CompleteProfileAnswerSchema extends Realm.Object {}
CompleteProfileAnswerSchema = {
  name: COMPLETE_PROFILE_ANSWERS_SCHEMA,
  properties: {
    id: 'int',
    questionNumber: 'int?',
    optionId: 'int?',
    optionName: 'string?',
    points: 'int?',
    userId: 'string',
  },
  primaryKey: 'id',
};

// Create realm
let realm = new Realm({
  schema: [
    RiskProfileAnswerSchema,
    ESGProfileAnswerSubSchema,
    ESGProfileAnswerSchema,
    CompleteProfileAnswerSchema,
    CompleteRiskProfileAnswerSchema,
    UserProfileSchema,
    RegistrationSchema,
    SafeRecommendationSchema,
    PropertyRecommendationSchema,
    PensionRecommendationSchema,
  ],
  schemaVersion: 8,
});

let insertRiskProfileAnswerFromDb = data => {
  const userId = getUserId();
  realm.write(() => {
    return realm.create(
      RISK_PROFILE_ANSWERS_SCHEMA,
      {
        id: data.id,
        questionNumber: data.questionNumber,
        optionId: data.optionId,
        optionName: data.optionName,
        points: data.points,
        userId: userId,
      },
      Realm.UpdateMode.Modified,
    );
  });
};

// Add a Risk Profile Answers using parameters
let insertRiskProfileAnswer = data => {
  const userId = getUserId();
  realm.write(() => {
    let dataToBeInserted = {
      id: data.id,
      questionNumber: data.questionNumber,
      optionId: data.optionId,
      optionName: data.optionName,
      points: data.points,
      userId: userId,
    };
    const existingData = realm
      .objects(RISK_PROFILE_ANSWERS_SCHEMA)
      .filtered("userId == '" + userId + "'");
    if (existingData.length === 0) {
      return realm.create(
        RISK_PROFILE_ANSWERS_SCHEMA,
        dataToBeInserted,
        Realm.UpdateMode.Modified,
      );
    } else {
      // delete sub schema items first and then insert parent schema so that we only have single option selected and do not keep old options
      const existingOptions = realm
        .objects(RISK_PROFILE_ANSWERS_SCHEMA)
        .filtered("userId == '" + userId + "'")
        .filtered("questionNumber == '" + data.questionNumber + "'");
      realm.delete(existingOptions);
      return realm.create(
        RISK_PROFILE_ANSWERS_SCHEMA,
        dataToBeInserted,
        Realm.UpdateMode.Modified,
      );
    }
  });
};

// Return all Risk Profile Answers
let getAllRiskProfileAnswer = () => {
  const userId = getUserId();
  return realm
    .objects(RISK_PROFILE_ANSWERS_SCHEMA)
    .filtered("userId == '" + userId + "'");
};
// Add a safe recommendation using parameters
let insertSafeRecommendationData = data => {
  const userId = getUserId();
  realm.write(() => {
    return realm.create(
      SAFE_RECOMMENDATION_SCHEMA,
      {
        userId: userId,
        [goalEnum.GOAL_DATE]: data[goalEnum.GOAL_DATE],
        [goalEnum.DAYS_UNTIL_GOAL]: data[goalEnum.DAYS_UNTIL_GOAL],
        [goalEnum.GOAL_AMOUNT]: data[goalEnum.GOAL_AMOUNT],
        [goalEnum.SAVINGS_RATE_DAILY]: data[goalEnum.SAVINGS_RATE_DAILY],
        [goalEnum.SAVINGS_RATE_MONTHLY]: data[goalEnum.SAVINGS_RATE_MONTHLY],
        [goalEnum.MAX_DAYS_UNTIL_GOAL]: data[goalEnum.MAX_DAYS_UNTIL_GOAL],
        [goalEnum.MAX_GOAL_AMOUNT]: data[goalEnum.MAX_GOAL_AMOUNT],
        [goalEnum.MAX_SAVINGS_RATE_DAILY]:
          data[goalEnum.MAX_SAVINGS_RATE_DAILY],
        [goalEnum.MAX_SAVINGS_RATE_MONTHLY]:
          data[goalEnum.MAX_SAVINGS_RATE_MONTHLY],
      },
      Realm.UpdateMode.Modified,
    );
  });
};

// Return all safe recommendation data
let getAllSafeRecommendationData = () => {
  const userId = getUserId();
  return realm
    .objects(SAFE_RECOMMENDATION_SCHEMA)
    .filtered("userId == '" + userId + "'");
};

let updateSafeRecommendationData = (key, value) => {
  realm.write(() => {
    const safeData = realm.objects(SAFE_RECOMMENDATION_SCHEMA)[0];
    safeData[key] = value;
  });
};

// Add a property recommendation using parameters
let insertPropertyRecommendationData = data => {
  const userId = getUserId();
  realm.write(() => {
    return realm.create(
      PROPERTY_RECOMMENDATION_SCHEMA,
      {
        userId: userId,
        [goalEnum.GOAL_DATE]: data[goalEnum.GOAL_DATE],
        [goalEnum.DAYS_UNTIL_GOAL]: data[goalEnum.DAYS_UNTIL_GOAL],
        [goalEnum.GOAL_AMOUNT]: data[goalEnum.GOAL_AMOUNT],
        [goalEnum.PENSION_PREDICTION]: data[goalEnum.PENSION_PREDICTION],
        [goalEnum.CAPITAL_REQUIRED]: data[goalEnum.CAPITAL_REQUIRED],
        [goalEnum.SAVINGS_RATE_DAILY]: data[goalEnum.SAVINGS_RATE_DAILY],
        [goalEnum.SAVINGS_RATE_MONTHLY]: data[goalEnum.SAVINGS_RATE_MONTHLY],
        [goalEnum.MAX_DAYS_UNTIL_GOAL]: data[goalEnum.MAX_DAYS_UNTIL_GOAL],
        [goalEnum.MAX_GOAL_AMOUNT]: data[goalEnum.MAX_GOAL_AMOUNT],
        [goalEnum.MAX_PENSION_PREDICTION]:
          data[goalEnum.MAX_PENSION_PREDICTION],
        [goalEnum.MAX_CAPITAL_REQUIRED]: data[goalEnum.MAX_CAPITAL_REQUIRED],
        [goalEnum.MAX_SAVINGS_RATE_DAILY]:
          data[goalEnum.MAX_SAVINGS_RATE_DAILY],
        [goalEnum.MAX_SAVINGS_RATE_MONTHLY]:
          data[goalEnum.MAX_SAVINGS_RATE_MONTHLY],
      },
      Realm.UpdateMode.Modified,
    );
  });
};

// Return all property recommendation data
let getAllPropertyRecommendationData = () => {
  const userId = getUserId();
  return realm
    .objects(PROPERTY_RECOMMENDATION_SCHEMA)
    .filtered("userId == '" + userId + "'");
};

// update property in property object schema
let updatePropertyRecommendationData = (key, value) => {
  realm.write(() => {
    const propertyData = realm.objects(PROPERTY_RECOMMENDATION_SCHEMA)[0];
    propertyData[key] = value;
  });
};

// Add a pension recommendation using parameters
let insertPensionRecommendationData = data => {
  const userId = getUserId();

  realm.write(() => {
    return realm.create(
      PENSION_RECOMMENDATION_SCHEMA,
      {
        userId: userId,
        [goalEnum.GOAL_DATE]: data[goalEnum.GOAL_DATE],
        [goalEnum.DAYS_UNTIL_GOAL]: data[goalEnum.DAYS_UNTIL_GOAL],
        [goalEnum.GOAL_AMOUNT]: data[goalEnum.GOAL_AMOUNT],
        [goalEnum.PENSION_PREDICTION]: data[goalEnum.PENSION_PREDICTION],
        [goalEnum.CAPITAL_REQUIRED]: data[goalEnum.CAPITAL_REQUIRED],
        [goalEnum.SAVINGS_RATE_DAILY]: data[goalEnum.SAVINGS_RATE_DAILY],
        [goalEnum.SAVINGS_RATE_MONTHLY]: data[goalEnum.SAVINGS_RATE_MONTHLY],
        [goalEnum.MAX_DAYS_UNTIL_GOAL]: data[goalEnum.MAX_DAYS_UNTIL_GOAL],
        [goalEnum.MAX_GOAL_AMOUNT]: data[goalEnum.MAX_GOAL_AMOUNT],
        [goalEnum.MAX_PENSION_PREDICTION]:
          data[goalEnum.MAX_PENSION_PREDICTION],
        [goalEnum.MAX_CAPITAL_REQUIRED]: data[goalEnum.MAX_CAPITAL_REQUIRED],
        [goalEnum.MAX_SAVINGS_RATE_DAILY]:
          data[goalEnum.MAX_SAVINGS_RATE_DAILY],
        [goalEnum.MAX_SAVINGS_RATE_MONTHLY]:
          data[goalEnum.MAX_SAVINGS_RATE_MONTHLY],
      },
      Realm.UpdateMode.Modified,
    );
  });
};

// delete pension recommendation data based on user id
let getAllPensionRecommendationData = () => {
  const userId = getUserId();
  return realm
    .objects(PENSION_RECOMMENDATION_SCHEMA)
    .filtered("userId == '" + userId + "'");
};

// update property in property object schema
let updatePensionRecommendationData = (key, value) => {
  realm.write(() => {
    const pensionData = realm.objects(PENSION_RECOMMENDATION_SCHEMA)[0];
    pensionData[key] = value;
  });
};

let deletePensionData = userId => {
  realm.write(() => {
    const pensionData = realm.objects(PENSION_RECOMMENDATION_SCHEMA);
    const filteredData = pensionData.filtered("userId == '" + userId + "'");
    realm.delete(filteredData);
  });
};

let deletePropertyData = userId => {
  realm.write(() => {
    const propertyData = realm.objects(PROPERTY_RECOMMENDATION_SCHEMA);
    const filteredData = propertyData.filtered("userId == '" + userId + "'");
    realm.delete(filteredData);
  });
};

let deleteSafeData = userId => {
  realm.write(() => {
    const safeData = realm.objects(SAFE_RECOMMENDATION_SCHEMA);
    const filteredData = safeData.filtered("userId == '" + userId + "'");
    realm.delete(filteredData);
  });
};

let insertESGProfileAnswerFromDb = data => {
  const userId = getUserId();
  realm.write(() => {
    return realm.create(
      ESG_PROFILE_ANSWERS_SUB_SCHEMA,
      {
        id: data.id,
        questionNumber: data.questionNumber,
        optionId: data.optionId,
        optionName: data.optionName,
        points: data.points,
        userId: userId,
      },
      Realm.UpdateMode.Modified,
    );
  });
};

// Add a ESG Profile Answers using parameters
let insertESGProfileAnswer = data => {
  const userId = getUserId();
  realm.write(() => {
    let dataToBeInserted = {
      id: data.id,
      questionNumber: data.questionNumber,
      optionId: data.optionId,
      optionName: data.optionName,
      points: data.points,
      userId: userId,
    };
    console.debug('data to be inserted', dataToBeInserted);
    let nestedDataToBeInserted = {
      esgProfileAnswerSchema: [dataToBeInserted],
      userId: userId,
    };
    const existingData = realm
      .objects(ESG_PROFILE_ANSWERS_SUB_SCHEMA)
      .filtered("userId == '" + userId + "'");
    if (existingData.length === 0) {
      console.debug('no corresponding data found in realm');
      return realm.create(
        ESG_PROFILE_ANSWERS_SCHEMA,
        nestedDataToBeInserted,
        Realm.UpdateMode.Modified,
      );
    } else {
      // we already have data stored
      console.debug('corresponding data found in realm');
      const filteredUserQuestionData = existingData.filtered(
        "questionNumber == '" + data.questionNumber + "'",
      );
      if (
        filteredUserQuestionData.length > 0 &&
        (data.questionNumber === 1 || data.questionNumber === 3)
      ) {
        // if we have multi select radio buttons we want to allow multiple options instead of replacing current selection
        let filteredDataCopy = [...filteredUserQuestionData];
        filteredDataCopy.push(dataToBeInserted);
        return realm.create(
          ESG_PROFILE_ANSWERS_SCHEMA,
          {
            esgProfileAnswerSchema: filteredDataCopy,
            userId: userId,
          },
          Realm.UpdateMode.Modified,
        );
      } else {
        // delete sub schema items first and then insert parent schema so that we only have single option selected and do not keep old options
        console.debug('single selection item');
        const existingOptions = realm
          .objects(ESG_PROFILE_ANSWERS_SUB_SCHEMA)
          .filtered("userId == '" + userId + "'")
          .filtered("questionNumber == '" + data.questionNumber + "'");
        realm.delete(existingOptions);
        return realm.create(
          ESG_PROFILE_ANSWERS_SCHEMA,
          nestedDataToBeInserted,
          Realm.UpdateMode.Modified,
        );
      }
    }
  });
};

// Return all ESG Profile Answers
let getAllESGProfileAnswer = () => {
  const userId = getUserId();
  return realm
    .objects(ESG_PROFILE_ANSWERS_SUB_SCHEMA)
    .filtered("userId == '" + userId + "'");
};

// Delete ESG Profile Answer
let deleteESGProfileAnswer = (questionNumber, optionId) => {
  const userId = getUserId();
  realm.write(() => {
    const answers = realm.objects(ESG_PROFILE_ANSWERS_SUB_SCHEMA);
    const filteredQuestion = answers
      .filtered("userId == '" + userId + "'")
      .filtered("questionNumber == '" + questionNumber + "'");
    const filteredAnswers = filteredQuestion.filtered(
      "optionId == '" + optionId + "'",
    );
    realm.delete(filteredAnswers);
  });
};

// Delete Risk Profile Answer
let deleteRiskProfileAnswer = (questionNumber, optionId) => {
  const userId = getUserId();
  realm.write(() => {
    const answers = realm.objects(RISK_PROFILE_ANSWERS_SCHEMA);
    const filteredQuestion = answers
      .filtered("userId == '" + userId + "'")
      .filtered("questionNumber == '" + questionNumber + "'");
    const filteredAnswers = filteredQuestion.filtered(
      "optionId == '" + optionId + "'",
    );
    realm.delete(filteredAnswers);
  });
};

// Delete Complete Risk Profile Answer
let deleteCompleteRiskProfileAnswer = (questionNumber, optionId) => {
  const userId = getUserId();
  realm.write(() => {
    const answers = realm.objects(COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA);
    console.debug('deleting for questionNumber', questionNumber);
    console.debug('and userId', userId);
    console.debug(answers);
    const filteredQuestion = answers
      .filtered("userId == '" + userId + "'")
      .filtered("questionNumber == '" + questionNumber + "'");
    console.debug(filteredQuestion);
    const filteredAnswers = filteredQuestion.filtered(
      "optionId == '" + optionId + "'",
    );
    console.debug(filteredAnswers);
    realm.delete(filteredAnswers);
  });
};

// Delete a Profile Answers using parameters
let deleteCompleteProfileAnswer = (questionNumber, optionId) => {
  const userId = getUserId();
  realm.write(() => {
    const answers = realm.objects(COMPLETE_PROFILE_ANSWERS_SCHEMA);
    console.debug('deleting for questionNumber', questionNumber);
    console.debug('and userId', userId);
    console.debug(answers);
    const filteredQuestion = answers
      .filtered("userId == '" + userId + "'")
      .filtered("questionNumber == '" + questionNumber + "'");
    console.debug(filteredQuestion);
    const filteredAnswers = filteredQuestion.filtered(
      "optionId == '" + optionId + "'",
    );
    console.debug('filteredAnswers');
    console.debug(filteredAnswers);
    realm.delete(filteredAnswers);
  });
};

// Add a Profile Answers using parameters
let insertCompleteProfileAnswer = data => {
  const userId = getUserId();
  realm.write(() => {
    let dataToBeInserted = {
      id: data.id,
      questionNumber: data.questionNumber,
      optionId: data.optionId,
      optionName: data.optionName,
      points: data.points,
      userId: userId,
    };
    const existingData = realm
      .objects(COMPLETE_PROFILE_ANSWERS_SCHEMA)
      .filtered("userId == '" + userId + "'");
    if (existingData.length === 0) {
      return realm.create(
        COMPLETE_PROFILE_ANSWERS_SCHEMA,
        dataToBeInserted,
        Realm.UpdateMode.Modified,
      );
    } else {
      // we already have data stored
      // delete sub schema items first and then insert parent schema so that we only have single option selected and do not keep old options
      const existingOptions = realm
        .objects(COMPLETE_PROFILE_ANSWERS_SCHEMA)
        .filtered("userId == '" + userId + "'")
        .filtered("questionNumber == '" + data.questionNumber + "'");
      realm.delete(existingOptions);
      return realm.create(
        COMPLETE_PROFILE_ANSWERS_SCHEMA,
        dataToBeInserted,
        Realm.UpdateMode.Modified,
      );
    }
  });
};

// Return all Risk Profile Answers
let getAllCompleteProfileAnswer = () => {
  const userId = getUserId();
  return realm
    .objects(COMPLETE_PROFILE_ANSWERS_SCHEMA)
    .filtered("userId == '" + userId + "'");
};

let insertCompleteRiskProfileAnswerFromDb = data => {
  const userId = getUserId();
  realm.write(() => {
    return realm.create(
      COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA,
      {
        id: data.id,
        questionNumber: data.questionNumber,
        optionId: data.optionId,
        optionName: data.optionName,
        points: data.points,
        type: data.type,
        value: data.value,
        userId: userId,
      },
      Realm.UpdateMode.Modified,
    );
  });
};

let insertCompleteProfileAnswerFromDb = data => {
  const userId = getUserId();
  realm.write(() => {
    return realm.create(
      COMPLETE_PROFILE_ANSWERS_SCHEMA,
      {
        id: data.id,
        questionNumber: data.questionNumber,
        optionId: data.optionId,
        optionName: data.optionName,
        points: data.points,
        userId: userId,
      },
      Realm.UpdateMode.Modified,
    );
  });
};

// Add a complete Risk Profile Answers using parameters
let insertCompleteRiskProfileAnswer = data => {
  const userId = getUserId();
  realm.write(() => {
    let dataToBeInserted = {
      id: data.id,
      questionNumber: data.questionNumber,
      optionId: data.optionId,
      optionName: data.optionName,
      points: data.points,
      type: data.type,
      value: data.value,
      userId: userId,
    };
    const existingData = realm
      .objects(COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA)
      .filtered("userId == '" + userId + "'");
    if (existingData.length === 0) {
      return realm.create(
        COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA,
        dataToBeInserted,
        Realm.UpdateMode.Modified,
      );
    } else {
      // we already have data stored
      // delete sub schema items first and then insert parent schema so that we only have single option selected and do not keep old options
      const existingOptions = realm
        .objects(COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA)
        .filtered("userId == '" + userId + "'")
        .filtered("questionNumber == '" + data.questionNumber + "'");
      realm.delete(existingOptions);
      return realm.create(
        COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA,
        dataToBeInserted,
        Realm.UpdateMode.Modified,
      );
    }
  });
};

// insert registration signup data
let insertRegistrationData = data => {
  realm.write(() => {
    return realm.create(
      REGISTRATION_SCHEMA,
      {
        userId: parseInt(new Date().getTime(), 10),
        firstName: data.firstName,
        lastName: data.lastName,
        userEmail: data.userEmail,
        phoneNumber: data.phoneNumber,
      },
      Realm.UpdateMode.Modified,
    );
  });
};

// Return all registration data
let getAllRegistrationData = () => {
  return realm.objects(REGISTRATION_SCHEMA);
};

// Return all Risk Profile Answers
let getAllCompleteRiskProfileAnswer = () => {
  const userId = getUserId();
  return realm
    .objects(COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA)
    .filtered("userId == '" + userId + "'");
};

// Return login user data
let getUserProfileData = () => {
  return realm.objects(USER_PROFILE_SCHEMA);
};

// Delete all instances of user login data from the realm.
let clearLoginUserData = () => {
  realm.write(() => {
    realm.delete(realm.objects(USER_PROFILE_SCHEMA));
  });
};

// insert login user data for auth
let insertLoginUserData = data => {
  realm.write(() => {
    return realm.create(
      USER_PROFILE_SCHEMA,
      {
        userId: data.userId,
        userFirstName: data.userFirstName,
        userLastName: data.userLastName,
        userEmail: data.userEmail,
        userPhoneNumber: data.userPhoneNumber,
      },
      Realm.UpdateMode.Modified,
    );
  });
};

const getUserId = () => {
  const data = getUserProfileData();
  let userId;
  if (data && data[0] && data[0].userId) {
    userId = data[0].userId;
  }
  return userId;
};

export default realm;

// Export other functions so other files can access it
export {
  getAllRiskProfileAnswer,
  insertRiskProfileAnswerFromDb,
  insertRiskProfileAnswer,
  insertESGProfileAnswerFromDb,
  deleteRiskProfileAnswer,
  deleteCompleteRiskProfileAnswer,
  insertESGProfileAnswer,
  getAllESGProfileAnswer,
  deleteESGProfileAnswer,
  deleteCompleteProfileAnswer,
  insertCompleteProfileAnswer,
  insertCompleteProfileAnswerFromDb,
  getAllCompleteProfileAnswer,
  insertCompleteRiskProfileAnswer,
  insertCompleteRiskProfileAnswerFromDb,
  getAllCompleteRiskProfileAnswer,
  getUserProfileData,
  insertLoginUserData,
  clearLoginUserData,
  insertRegistrationData,
  getAllRegistrationData,
  insertSafeRecommendationData,
  getAllSafeRecommendationData,
  updateSafeRecommendationData,
  insertPropertyRecommendationData,
  getAllPropertyRecommendationData,
  updatePropertyRecommendationData,
  insertPensionRecommendationData,
  getAllPensionRecommendationData,
  updatePensionRecommendationData,
  getUserId,
  deletePensionData,
  deletePropertyData,
  deleteSafeData,
};
