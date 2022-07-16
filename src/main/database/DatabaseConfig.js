import Realm from 'realm';

export const QUESTIONS_SCHEMA = 'QuestionsSchema';
export const OPTIONS_SCHEMA = 'OptionsSchema';
export const CATEGORIES_SCHEMA = 'CategoriesSchema';
export const PROFILE_ANSWERS_SCHEMA = 'ProfileAnswersSchema';
export const RISK_PROFILE_ANSWERS_SCHEMA = 'RiskProfileAnswersSchema';
export const ESG_PROFILE_SCHEMA = 'EsgProfileSchema';
export const COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA =
  'CompleteRiskProfileAnswersSchema';
export const ESG_PROFILE_ANSWERS_SCHEMA = 'ESGProfileAnswersSchema';
export const EARTH_SCREEN_SCHEMA = 'ESGProfileAnswersSchema';
export const RISK_PROFILE_SCHEMA = 'RiskProfileSchema';
export const REGISTRATION_SCHEMA = 'RegistrationSchema';
export const USER_PROFILE_SCHEMA = 'UserProfileSchema';

class ESGProfileSchema extends Realm.Object {}

const PortfolioSchema = {
  name: 'Portfolio',
  properties: {
    id: 'int',
    amount: 'int',
    name: 'string',
  },
};

ESGProfileSchema = {
  name: ESG_PROFILE_SCHEMA,
  properties: {
    id: 'int',
    esgScore: 'int?',
    esgProfileMeaning: 'string?',
    portfolioList: 'Portfolio[]',
    userId: 'int',
  },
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
    userId: 'int',
  },
};

class RegistrationSchema extends Realm.Object {}
RegistrationSchema = {
  name: REGISTRATION_SCHEMA,
  properties: {
    userId: 'int',
    firstName: 'string?',
    lastName: 'string?',
    email: 'string',
    phoneNumber: 'int?',
    password: 'string',
  },
  primaryKey: 'email',
};

const UserProfileSchema = {
  name: USER_PROFILE_SCHEMA,
  properties: {
    userId: 'int',
    userFirstName: 'string?',
    userLastName: 'string?',
    userEmail: 'string',
    userPhoneNumber: 'int?',
    userToken: 'int',
  },
  primaryKey: 'userId',
};

const RiskProfileSchema = {
  name: RISK_PROFILE_SCHEMA,
  properties: {
    id: 'int',
    investorProfile: 'int?',
    srriProfile: 'int?',
    riskProfilingScore: 'int?',
    userId: 'int',
  },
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
    userId: 'int',
  },
};

class ESGProfileAnswerSchema extends Realm.Object {}
ESGProfileAnswerSchema = {
  name: ESG_PROFILE_ANSWERS_SCHEMA,
  properties: {
    id: 'int',
    questionNumber: 'int?',
    optionId: 'int?',
    optionName: 'string?',
    points: 'int?',
    userId: 'int',
  },
};

class ProfileAnswerSchema extends Realm.Object {}
ProfileAnswerSchema = {
  name: PROFILE_ANSWERS_SCHEMA,
  properties: {
    id: 'int',
    questionNumber: 'int?',
    optionId: 'int?',
    optionName: 'string?',
    points: 'int?',
    userId: 'int',
  },
};

// Create realm
let realm = new Realm({
  schema: [
    RiskProfileAnswerSchema,
    ESGProfileAnswerSchema,
    ProfileAnswerSchema,
    CompleteRiskProfileAnswerSchema,
    ESGProfileSchema,
    PortfolioSchema,
    RiskProfileSchema,
    RegistrationSchema,
    UserProfileSchema,
  ],
  schemaVersion: 7,
});

// Delete all instances of Cat from the realm.
let clearLoginUserData = () => {
  realm.write(() => {
    realm.delete(realm.objects(USER_PROFILE_SCHEMA));
  });
}

// insert login user data for auth
let insertLoginUserData = data => {
  realm.write(() => {
    const res = realm.create(
      USER_PROFILE_SCHEMA,
      {
        userId: data.userId,
        userFirstName: data.userFirstName,
        userLastName: data.userLastName,
        userEmail: data.userEmail,
        userPhoneNumber: data.userPhoneNumber,
        userToken: data.userToken,
      },
      Realm.UpdateMode.Modified,
    );
    return res;
  });
};

// Return login user data
let getUserProfileData = () => {
  return realm.objects(USER_PROFILE_SCHEMA);
};

// insert registration signup data
let insertRegistrationData = data => {
  realm.write(() => {
    const res = realm.create(
      REGISTRATION_SCHEMA,
      {
        userId: parseInt(new Date().getTime()),
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phoneNumber: parseInt(data.phoneNumber),
        password: data.password,
      },
      Realm.UpdateMode.Modified,
    );
    return res;
  });
};

// Return all registration data
let getAllRegistrationData = () => {
  return realm.objects(REGISTRATION_SCHEMA);
};

// insert esg earth profile data
let insertEsgProfile = data => {
  const userId = getUserId();
  realm.write(() => {
    const res = realm.create(
      ESG_PROFILE_SCHEMA,
      {
        id: parseInt(new Date().getTime()),
        esgScore: data.esgScore,
        esgProfileMeaning: data.esgProfileMeaning,
        portfolioList: data.portfolioList,
        userId: userId,
      },
      Realm.UpdateMode.Modified,
    );
    return res;
  });
};

// insert the venus profile data
let insertRiskProfile = data => {
  const userId = getUserId();
  realm.write(() => {
    const res = realm.create(
      RISK_PROFILE_SCHEMA,
      {
        id: 1,
        investorProfile: data.investorProfile,
        srriProfile: data.srriProfile,
        riskProfilingScore: data.riskProfilingScore,
        userId: userId,
      },
      Realm.UpdateMode.Modified,
    );
    return res;
  });
};

// Return all ESG Profile data
let getAllRiskProfileData = () => {
  const userId = getUserId();
  return realm.objects(RISK_PROFILE_SCHEMA).filtered("userId == '" + userId + "'");
};

// Add a Risk Profile Answers using parameters
let insertRiskProfileAnswer = data => {
  const userId = getUserId();
  realm.write(() => {
    const res = realm.create(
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
    return res;
  });
};

// Return all Risk Profile Answers
let getAllRiskProfileAnswer = () => {
  const userId = getUserId();
  return realm.objects(RISK_PROFILE_ANSWERS_SCHEMA).filtered("userId == '" + userId + "'")
};

// Add a ESG Profile Answers using parameters
let insertESGProfileAnswer = data => {
  const userId = getUserId();
  realm.write(() => {
    const res = realm.create(
      ESG_PROFILE_ANSWERS_SCHEMA,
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
    return res;
  });
};

// Return all ESG Profile Answers
let getAllESGProfileAnswer = () => {
  const userId = getUserId();
  return realm.objects(ESG_PROFILE_ANSWERS_SCHEMA).filtered("userId == '" + userId + "'");
};

// Delete ESG Profile Answer
let deleteESGProfileAnswer = (questionNumber, optionId) => {
  realm.write(() => {
    const answers = realm.objects(ESG_PROFILE_ANSWERS_SCHEMA);
    const filteredQuestion = answers.filtered(
      "questionNumber == '" + questionNumber + "'",
    );
    const filteredAnswers = filteredQuestion.filtered(
      " optionId == '" + optionId + "'",
    );
    realm.delete(filteredAnswers);
  });
};

let fetchESGAnswerFromQuestionAndId = (questionNumber, optionId) => {
  const userId = getUserId()
  const answers = realm.objects(ESG_PROFILE_ANSWERS_SCHEMA).filtered("userId == '" + userId + "'")
  const filteredAnswers = answers.filtered(
    "questionNumber == '" +
      questionNumber +
      "' && optionId == '" +
      optionId +
      "'",
  );
  return filteredAnswers;
};

let fetchESGAnswerFromQuestionNumber = questionNumber => {
  const userId = getUserId()
  const answers = realm.objects(ESG_PROFILE_ANSWERS_SCHEMA).filtered("userId == '" + userId + "'")
  const filteredAnswers = answers.filtered(
    "questionNumber = '" + questionNumber + "'",
  );
  return filteredAnswers;
};

// Add a Profile Answers using parameters
let insertProfileAnswer = data => {
  const userId = getUserId();
  realm.write(() => {
    const res = realm.create(
      PROFILE_ANSWERS_SCHEMA,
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
    return res;
  });
};

// Return all Risk Profile Answers
let getAllProfileAnswer = () => {
  const userId = getUserId();
  return realm.objects(PROFILE_ANSWERS_SCHEMA).filtered("userId == '" + userId + "'");
};

// Return all ESG Profile data
let getAllEsgProfileData = () => {
  const userId = getUserId();
  return realm.objects(ESG_PROFILE_SCHEMA).filtered("userId == '" + userId + "'");
};

// Add a complete Risk Profile Answers using parameters
let insertCompleteRiskProfileAnswer = data => {
  const userId = getUserId();
  realm.write(() => {
    const res = realm.create(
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
    return res;
  });
};

// Return all Risk Profile Answers
let getAllCompleteRiskProfileAnswer = () => {
  const userId = getUserId();
  return realm.objects(COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA).filtered("userId == '" + userId + "'");
};

let getUserId = () => {
  const data = getUserProfileData();
  let userId;
  if(data && data[0] && data[0].userId) {
    userId = data[0].userId
  }
  return userId
}

export default realm;

// Export other functions so other files can access it
export {
  getAllRiskProfileAnswer,
  insertRiskProfileAnswer,
  insertESGProfileAnswer,
  getAllESGProfileAnswer,
  deleteESGProfileAnswer,
  fetchESGAnswerFromQuestionAndId,
  fetchESGAnswerFromQuestionNumber,
  insertProfileAnswer,
  getAllProfileAnswer,
  insertCompleteRiskProfileAnswer,
  getAllCompleteRiskProfileAnswer,
  insertEsgProfile,
  getAllEsgProfileData,
  insertRiskProfile,
  getAllRiskProfileData,
  insertRegistrationData,
  getAllRegistrationData,
  insertLoginUserData,
  getUserProfileData,
  getUserId,
  clearLoginUserData,
};
