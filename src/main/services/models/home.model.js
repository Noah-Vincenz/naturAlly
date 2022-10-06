import axios from '../../util/axios';
import {
  UserUpdateModel,
  OptionsModel,
} from '../models.definitions/home.definition';

const {POST, GET, PATCH} = axios;

const getUserDetails = (params, options: OptionsModel) => {
  POST('getUserDetails', params, options);
};

const updateUserDetails = (params: UserUpdateModel, options: OptionsModel) => {
  POST('userBasicInfoUpdate', params, options);
};

export {getUserDetails, updateUserDetails};
