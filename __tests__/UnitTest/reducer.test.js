import {reducer} from '../../src/main/reducer';

it('check management token reducer test', () => {
  const previousState = {
    managementToken: ''
  };

  const state = reducer(previousState, {type: 'RESTORE_MANAGEMENTTOKEN'});

  expect(state.managementToken).toBeUndefined();
});
