import { getAsyncStorage } from './StorageHelper';

export const getAppToken = async () => {
  const token = await getAsyncStorage('token');
  if (token) {
    return token;
  } else {
    return '';
  }
};
