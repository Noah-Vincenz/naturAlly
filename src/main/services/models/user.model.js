import axios from '../../util/axios';
import type {OptionsModel} from '../models.definitions/user.definition';

const {POST, GET, PUT, PATCH, DELETE} = axios;

const getUserRiskProfileScore = (params, options: OptionsModel) => {
  GET('userRiskProfileScore', options);
};

const getUserSustainabilityProfileScore = (params, options: OptionsModel) => {
  GET('userSustainabilityProfileScore', options);
};

const getUserDetails = (params, options: OptionsModel) => {
  GET('userDetails', options);
};

const updateUserDetails = (params, options: OptionsModel) => {
  PUT('userDetails', params, options);
};

export {
  getUserRiskProfileScore,
  getUserSustainabilityProfileScore,
  getUserDetails,
  updateUserDetails,
};
