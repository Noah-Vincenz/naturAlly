import axios from '../../util/axios';
import {
  UserUpdateModel,
  OptionsModel,
  MyFamilyDataModel,
  NaturallyPointsModel,
  deleteuserModel
} from '../models.definitions/home.definition';

const { POST, GET, PATCH, DELETE } = axios;

const getUserDetails = (params, options: OptionsModel) => {
  POST('getUserDetails', params, options);
};

const updateUserDetails = (params: UserUpdateModel, options: OptionsModel,) => {
  POST('userBasicInfoUpdate', params, options);
};

const myFamilyProfileDetails = (
  params: MyFamilyDataModel,
  options: OptionsModel,
) => {
  POST('userProfileCompleteForm', params, options);
};

const naturallyPointsData = (
  params: NaturallyPointsModel,
  options: OptionsModel,
) => {
  POST('naturallyPoints', params, options);
};

const deleteUserModule = (
  params: deleteuserModel,
  options: OptionsModel,
) => {
  DELETE('user', params, options);
};

export interface UserLoginModel {
  email: String;
  password: String;
}

export {
  getUserDetails,
  updateUserDetails,
  myFamilyProfileDetails,
  naturallyPointsData,
  deleteUserModule

};
