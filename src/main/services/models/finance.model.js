import axios from '../../util/axios';
import {OptionsModel} from '../models.definitions/finance.definition';

const {POST, GET, PATCH} = axios;

export const institutionsRequest = (options: OptionsModel) => {
  GET('institutions', options);
};

export const addUserRequest = (params, options: OptionsModel) => {
  POST('users', params, options);
};

export const accountAuthRequest = (params, options: OptionsModel) => {
  POST('account-auth-requests', params, options);
};

export const oneInstitutionsRequest = (
  institutionId,
  options: OptionsModel,
) => {
  GET(`institutions/${institutionId}`, options);
};

export const getAllConsentsRequest = (options: OptionsModel) => {
  GET('consents', options);
};

export const getConsentRequest = (consentId, options: OptionsModel) => {
  GET(`consents${consentId}`, options);
};

export const getOneAccountRequest = (accountId, options: OptionsModel) => {
  GET(`accounts${accountId}`, options);
};

export const getAllAccountsRequest = (extraHeaders, options: OptionsModel) => {
  GET('accounts', options, extraHeaders);
};

export const getAccountTransactionRequest = (
  endpoint,
  extraHeaders,
  options: OptionsModel,
) => {
  GET(endpoint, options, extraHeaders);
};
