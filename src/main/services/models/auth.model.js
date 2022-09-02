import axios from '../../util/axios';
import {
  UserLoginModel,
  OptionsModel,
} from '../models.definitions/auth.definition';

const {POST, GET, PATCH} = axios;

const loginRequest = (params: UserLoginModel, options: OptionsModel) => {
  POST('login', params, options);
};

export {loginRequest};
