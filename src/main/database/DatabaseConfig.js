import Realm from 'realm';

export const QUESTIONS_SCHEMA = 'QuestionsSchema';
export const OPTIONS_SCHEMA = 'OptionsSchema';
export const CATEGORIES_SCHEMA = 'CategoriesSchema';
export const RISK_PROFILE_ANSWERS_SCHEMA = 'RiskProfileAnswersSchema';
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

// Create realm
let realm = new Realm({
  schema: [RiskProfileAnswerSchema, ESGProfileAnswerSchema],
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
  console.log('INSIDE DELETE');
  realm.write(() => {
    // let result = realm.delete(esgAnswer);
    // console.log(result);

    const esgAnswers = realm
      .objects(ESG_PROFILE_ANSWERS_SCHEMA)
      .filtered(
        "questionNumber = '" +
          questionNumber +
          "' && optionId = '" +
          optionId +
          "'",
      );
    console.log('@@deleteArray', esgAnswers.length);
    // Delete the collection from the realm.
    realm.delete(esgAnswers);
  });
};

let fetchESGAnswerFromQuestionAndId = (questionNumber, optionId) => {
  const answers = realm.objects(ESG_PROFILE_ANSWERS_SCHEMA);
  // const filterString = `questionNumber == ${questionNumber} && optionId == ${optionId}`;

  const filteredAnswers = answers.filtered(
    "questionNumber = '" +
      questionNumber +
      "' && optionId = '" +
      optionId +
      "'",
  );
  console.log(filteredAnswers);
  return filteredAnswers;
};

let fetchESGAnswerFromQuestionNumber = questionNumber => {
  const answers = realm.objects(ESG_PROFILE_ANSWERS_SCHEMA);
  // const filterString = `questionNumber == ${questionNumber}`;
  const filteredAnswers = answers.filtered(
    "questionNumber = '" + questionNumber + "'",
  );
  console.log(filteredAnswers);
  return filteredAnswers;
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
};
