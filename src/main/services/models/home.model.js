import axios from '../../util/axios';
import {
  UserLoginModel,
  OptionsModel,
} from '../models.definitions/auth.definition';

const {POST, GET, PATCH} = axios;

const getDriversProfileImage = (options: OptionsModel) => {
  GET('getUserDetails', options);
};

export {getDriversProfileImage};
