import {getAsyncStorage} from './StorageHelper';

export const getAppToken = async () => {
  const token = await getAsyncStorage('token');
  if (token) {
    console.log('token---->', token);
    return token;
  } else {
    return '';
  }
};
