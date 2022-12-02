interface FinanceState {
  isLoading: true,
  recipientData: Array,
  fromAccountData: Object,
}

const FinanceInitialState: FinanceState = {
  isLoading: true,
  recipientData: [],
  fromAccountData: {},
};

export { FinanceInitialState };
