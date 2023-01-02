import {
  silentLoading,
  startLoading,
  stopLoading,
} from '../../src/main/state/ui/action-creator';
import * as actions from '../../src/main/state/auth/types';

it('should match startLoading', () => {
  const result = startLoading();
  expect(result).toStrictEqual({
    payload: null,
    type: '[UI] Application is loading Data',
  });
});
it('should match stopLoading', () => {
  const result = stopLoading();
  expect(result).toStrictEqual({
    payload: null,
    type: '[UI] Application is Active',
  });
});
it('should match silentLoading', () => {
  const result = silentLoading();
  expect(result).toStrictEqual({
    payload: null,
    type: '[UI] Application is loading data silent',
  });
});
