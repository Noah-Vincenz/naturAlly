import axios from '../../util/axios';
import {OptionsModel} from '../models.definitions/finance.definition';

const {POST, GET, DELETE} = axios;

export const institutionsRequest = (options: OptionsModel) => {
  GET('institutions', options);
};

export const addUserRequest = (params, options: OptionsModel) => {
  POST('users', params, options);
};

export const accountAuthRequest = (params, options: OptionsModel) => {
  POST('account-auth-requests', params, options);
};

export const getInstitutionsRequest = (
  institutionId,
  options: OptionsModel,
) => {
  GET(`institutions/${institutionId}`, options);
};

export const getConsentsRequest = (options: OptionsModel) => {
  GET('consents', options);
};

export const getConsentRequest = (consentId, options: OptionsModel) => {
  GET(`consents${consentId}`, options);
};

export const getAccountRequest = (accountId, options: OptionsModel) => {
  GET(`accounts${accountId}`, options);
};

export const getAccountsRequest = (extraHeaders, options: OptionsModel) => {
  GET('accounts', options, extraHeaders);
};

export const getAccountTransactionsRequest = (
  endpoint,
  extraHeaders,
  options: OptionsModel,
) => {
  GET(endpoint, options, extraHeaders);
};

export const deleteAccountRequest = (accountId, options: OptionsModel) => {
  // DELETE(`consents/${accountId}`, options);
};
