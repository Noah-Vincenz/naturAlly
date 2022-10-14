import axios from '../../util/axios';
import {
  UserUpdateModel,
  OptionsModel,
  MyFamilyDataModel,
} from '../models.definitions/home.definition';

const {POST, GET, PATCH} = axios;

const getUserDetails = (params, options: OptionsModel) => {
  POST('getUserDetails', params, options);
};

const updateUserDetails = (params: UserUpdateModel, options: OptionsModel) => {
  POST('userBasicInfoUpdate', params, options);
};

const myFamilyProfileDetails = (params: MyFamilyDataModel, options: OptionsModel) => {
  POST('userProfileCompleteForm', params, options);
};

export {getUserDetails, updateUserDetails, myFamilyProfileDetails};
