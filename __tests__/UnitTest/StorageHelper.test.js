import {
  getAsyncStorage,
  removeAsyncStorage,
  setAsyncStorage,
} from '../../src/main/util/StorageHelper';

it('should set data in async storage', async () => {
  const result = await setAsyncStorage('data', true);
  expect(result).toBe(true);
});

it('should get data in async storage', async () => {
  const result = await getAsyncStorage('data');
  expect(result).toBe(true);
});

it('should remove data in async storage', async () => {
  const result = await removeAsyncStorage('data');
  expect(result).toBe(true);
});
