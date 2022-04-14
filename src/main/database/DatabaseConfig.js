import Realm from 'realm';

export const QUESTIONS_SCHEMA = 'QuestionsSchema';
export const OPTIONS_SCHEMA = 'OptionsSchema';
export const CATEGORIES_SCHEMA = 'CategoriesSchema';
export const RISK_PROFILE_ANSWERS_SCHEMA = 'RiskProfileAnswersSchema';
export const ESG_PROFILE_ANSWERS_SCHEMA = 'ESGProfileAnswersSchema';

export const QuestionsSchema = {
  name: QUESTIONS_SCHEMA,
  properties: {
    id: 'int',
    question: 'string?',
  },
  primaryKey: 'id',
};

export const OptionsSchema = {
  name: OPTIONS_SCHEMA,
  properties: {
    id: 'int',
    questionId: 'int',
    option: 'string?',
    categoryId: 'int',
    points: 'int',
  },
  primaryKey: 'id',
};

export const CategoriesSchema = {
  name: CATEGORIES_SCHEMA,
  properties: {
    id: 'int',
    categoryTitle: 'string?',
    categoryPoints: 'int?',
  },
  primaryKey: 'id',
};

export const RiskProfileAnswerSchema = {
  name: RISK_PROFILE_ANSWERS_SCHEMA,
  properties: {
    id: 'int',
    questionNumber: 'int',
    optionId: 'int?',
    optionName: 'string?',
    points: 'int?',
  },
  primaryKey: 'id',
};

export const ESGProfileAnswerSchema = {
  name: ESG_PROFILE_ANSWERS_SCHEMA,
  properties: {
    id: 'int',
    questionNumber: 'int',
    answer: 'string?',
    answerId: 'string?',
  },
  primaryKey: 'id',
};

const databaseOptions = {
  path: 'Naturally.realm',
  schema: [
    QuestionsSchema,
    OptionsSchema,
    CategoriesSchema,
    RiskProfileAnswerSchema,
    ESGProfileAnswerSchema,
  ],
  schemaVersion: 0, //optional
};

//functions for Insert question
export const insertQuestion = newQuestion =>
  new Promise((resolve, reject) => {
    Realm.open(databaseOptions)
      .then(realm => {
        realm.write(() => {
          realm.create(QUESTIONS_SCHEMA, newQuestion);

          resolve(newQuestion);
        });
      })
      .catch(error => reject(error));
  });

export const insertNewRiskProfileAnswer = newRiskProfileAnswer =>
  new Promise((resolve, reject) => {
    Realm.open(databaseOptions)
      .then(realm => {
        realm.write(() => {
          console.log('Inside');
          realm.create(RISK_PROFILE_ANSWERS_SCHEMA, newRiskProfileAnswer);
          console.log('Inside', newRiskProfileAnswer);
          resolve(newRiskProfileAnswer);
        });
      })
      .catch(error => reject(error));
  });
export const updateNewRiskProfileAnswer = newRiskProfileAnswer =>
  new Promise((resolve, reject) => {
    Realm.open(databaseOptions)
      .then(realm => {
        realm.write(() => {
          console.log('Inside');
          realm.create(
            RISK_PROFILE_ANSWERS_SCHEMA,
            newRiskProfileAnswer,
            Realm.UpdateMode.Modified,
          );
          console.log('Inside', newRiskProfileAnswer);
          resolve(newRiskProfileAnswer);
        });
      })
      .catch(error => reject(error));
  });

export const fetchAllRiskProfileAnswer = () =>
  new Promise((resolve, reject) => {
    Realm.open(databaseOptions)
      .then(realm => {
        realm.write(() => {
          let riskProfileAnswers = realm.objects(RISK_PROFILE_ANSWERS_SCHEMA);
          resolve(riskProfileAnswers);
        });
      })
      .catch(error => reject(error));
  });

export const fetchRiskProfileAnswerFromQuestionId = questionId =>
  new Promise((resolve, reject) => {
    Realm.open(databaseOptions)
      .then(realm => {
        realm.write(() => {
          let riskProfileAnswers = realm.objects(RISK_PROFILE_ANSWERS_SCHEMA);
          let riskProfileAnswerFromQuestionId = riskProfileAnswers.filtered(
            `questionNumber == ${questionId}`,
          );
          resolve(riskProfileAnswerFromQuestionId);
        });
      })
      .catch(error => reject(error));
  });

export const deleteAllVehicleVOR = () =>
  new Promise((resolve, reject) => {
    Realm.open(databaseOptions)
      .then(realm => {
        realm.write(() => {
          let allVehicleVorLists = realm.objects(VOR_SCHEMA);
          realm.delete(allVehicleVorLists);
          resolve();
        });
      })
      .catch(error => reject(error));
  });

export const queryAllVehicleVORLists = () =>
  new Promise((resolve, reject) => {
    Realm.open(databaseOptions)
      .then(realm => {
        let allVehicleVorLists = realm.objects(VOR_SCHEMA);
        resolve(allVehicleVorLists);
      })
      .catch(error => {
        reject(error);
      });
  });
