import Realm from 'realm';

export const QUESTIONS_SCHEMA = 'QuestionsSchema';
export const OPTIONS_SCHEMA = 'OptionsSchema';
export const CATEGORIES_SCHEMA = 'CategoriesSchema';
export const PROFILE_ANSWERS_SCHEMA = 'ProfileAnswersSchema';
export const RISK_PROFILE_ANSWERS_SCHEMA = 'RiskProfileAnswersSchema';
export const COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA =
  'CompleteRiskProfileAnswersSchema';
export const ESG_PROFILE_ANSWERS_SCHEMA = 'ESGProfileAnswersSchema';

class RiskProfileAnswerSchema extends Realm.Object {}
RiskProfileAnswerSchema = {
  name: RISK_PROFILE_ANSWERS_SCHEMA,
  properties: {
    id: 'int',
    questionNumber: 'int?',
    optionId: 'int?',
    optionName: 'string?',
    points: 'int?',
  },
  primaryKey: 'id',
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
  },
  primaryKey: 'id',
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
  },
  primaryKey: 'id',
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
  },
  primaryKey: 'id',
};

// Create realm
let realm = new Realm({
  schema: [
    RiskProfileAnswerSchema,
    ESGProfileAnswerSchema,
    ProfileAnswerSchema,
    CompleteRiskProfileAnswerSchema,
  ],
  schemaVersion: 4,
});

// Add a Risk Profile Answers using parameters
let insertRiskProfileAnswer = data => {
  realm.write(() => {
    const res = realm.create(
      RISK_PROFILE_ANSWERS_SCHEMA,
      {
        id: data.id,
        questionNumber: data.questionNumber,
        optionId: data.optionId,
        optionName: data.optionName,
        points: data.points,
      },
      Realm.UpdateMode.Modified,
    );
    return res;
  });
};

// Return all Risk Profile Answers
let getAllRiskProfileAnswer = () => {
  return realm.objects(RISK_PROFILE_ANSWERS_SCHEMA);
};

// Add a ESG Profile Answers using parameters
let insertESGProfileAnswer = data => {
  realm.write(() => {
    const res = realm.create(
      ESG_PROFILE_ANSWERS_SCHEMA,
      {
        id: data.id,
        questionNumber: data.questionNumber,
        optionId: data.optionId,
        optionName: data.optionName,
        points: data.points,
      },
      Realm.UpdateMode.Modified,
    );
    return res;
  });
};

// Return all ESG Profile Answers
let getAllESGProfileAnswer = () => {
  return realm.objects(ESG_PROFILE_ANSWERS_SCHEMA);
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
  const answers = realm.objects(ESG_PROFILE_ANSWERS_SCHEMA);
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
  const answers = realm.objects(ESG_PROFILE_ANSWERS_SCHEMA);
  const filteredAnswers = answers.filtered(
    "questionNumber = '" + questionNumber + "'",
  );
  return filteredAnswers;
};

// Add a Profile Answers using parameters
let insertProfileAnswer = data => {
  realm.write(() => {
    const res = realm.create(
      PROFILE_ANSWERS_SCHEMA,
      {
        id: data.id,
        questionNumber: data.questionNumber,
        optionId: data.optionId,
        optionName: data.optionName,
        points: data.points,
      },
      Realm.UpdateMode.Modified,
    );
    return res;
  });
};

// Return all Risk Profile Answers
let getAllProfileAnswer = () => {
  return realm.objects(PROFILE_ANSWERS_SCHEMA);
};

// Add a complete Risk Profile Answers using parameters
let insertCompleteRiskProfileAnswer = data => {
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
      },
      Realm.UpdateMode.Modified,
    );
    return res;
  });
};

// Return all Risk Profile Answers
let getAllCompleteRiskProfileAnswer = () => {
  return realm.objects(COMPLETE_RISK_PROFILE_ANSWERS_SCHEMA);
};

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
};
