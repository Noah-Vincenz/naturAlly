interface FinanceState {
  isLoading: true;
  recipientData: Array;
  fromAccountData: Object;
  institutionsData: Object;
  oneInstitutionData: Object;
  allConsentsData: Object;
  consentData: Object;
  allAccountsData: Object;
  addAccountData: Object;
  authAccountData: Object;
  oneAccountsData: Object;
  transactionData: Object;
  deleteAccountData: Object;
}

const FinanceInitialState: FinanceState = {
  isLoading: true,
  recipientData: [],
  fromAccountData: {},
  institutionsData: {},
  oneInstitutionData: {},
  allConsentsData: {},
  consentData: {},
  allAccountsData: {},
  addAccountData: {},
  authAccountData: {},
  oneAccountsData: {},
  transactionData: {},
  deleteAccountData: {},
};

export {FinanceInitialState};
