import axios from 'axios';
import { I18nManager, Platform, ToastAndroid } from 'react-native';
import { baseurl } from '../config/authConfig';
import {
  silentLoading,
  startLoading,
  stopLoading,
} from '../state/ui/action-creator';
import { store } from '../store';
import { useSelector } from 'react-redux';
import { getAppToken } from './appToken';

class restapi {
  faildRequests = [];

  generateTokenRequestFlag = false;

  request = options => {
    const { method, url, headers, params } = options;

    switch (method) {
      case 'get': {
        return axios.get(url, { headers, timeout: 15000 });
      }

      case 'post-image': {
        return axios.post(url, params, {
          headers,
          timeout: 15000,
          transformRequest: data => {
            return data;
          },
        });
      }

      default: {
        return axios[method](url, params, { headers, timeout: 15000 });
      }
    }
  };

  returnMessage = response => {
    if (response?.status) {
      switch (response.status) {
        case 498: {
          // error message used for checking if token is expired
          return 'No refreshToken found!';
        }
        case 504: {
          // server not reachable
          return 'serverNotReachableText';
        }
        case 500: {
          // .. internet server error
          return 'somethingWentWrongText';
        }
        case 403: {
          // .. user unauthorized
          return 'userUnauthorizedText';
        }
        case 404: {
          // .. user unauthorized
          return 'notFoundText';
        }
        default:
          // .. network error
          return 'networkErrorText';
      }
    } else {
      // This is the timeout case when no response comes back from backend
      return 'networkErrorText';
    }
  };

  fetch = async (options = Object) => {
    const { method, endPoint, extraHeaders, params } = options;
    const isRTL = I18nManager.isRTL;

    let url = `${baseurl}${endPoint}`;
    let headers = {
      'Content-Type': 'application/json',
      language: isRTL ? 'de' : 'en',
      platform: Platform.OS,
    };
    // headers['encoded-auth-fb-token'] = (await getAppCheckToken()) || '';
    const token = await getAppToken();
    const discardAPI = [
      'login',
      'register',
      'otpVerification',
      'resendOtp',
      'forgotPassword',
      'resetPassword',
    ];
    if (token && !discardAPI.includes(endPoint)) {
      headers.Authorization = token;
    }

    if (extraHeaders) { // append extraheaders to standard headers
      headers = {
        ...headers,
        ...extraHeaders,
      };
    }

    if (options.showLoading) {
      store.dispatch(startLoading());
    }

    if (options.silentLoading) {
      store.dispatch(silentLoading());
    }
    console.debug(`sending ${method} request to ${url}`);
    this.request({
      method,
      url,
      headers,
      params,
    })
      .then(response => {
        console.debug('received response data');
        if (options.showLoading || options.silentLoading) {
          store.dispatch(stopLoading());
        }
        if (options.success) {
          try {
            console.debug('options.success callback exists');
            const {data, status} = response;
            options.success(data, status);
          } catch (error) {
            console.error(
              'error occurred when trying to call success callback',
              error,
            );
          }
        }
      })
      .catch(async error => {
        console.debug('Error response retrieved from API');
        const message = this.returnMessage(error?.response);
        if (options.showLoading || options.silentLoading) {
          store.dispatch(stopLoading());
        }
        if (
          error &&
          error.response &&
          (error.response.status === 401 || error.response.status === 400)
        ) {
          const { data, status } = error.response;
          console.debug(data.message);
          options.error(data, status);
        } else if (error && error.response && error.response.status === 404) {
          const { data, status } = error.response;
          options.error(data, status);
        } else if (error && error.response && error.response.status === 452) {
          const { data, status } = error.response;
          options.error(data, status);
        } else if (error && error.response && error.response.status === 453) {
          const { data, status } = error.response;
          options.error(data, status);
        } else if (error && error.response && error.response.status === 403) {
          const { data, status } = error.response;
          options.error(data, status);
        } else if (error && error.response && error.response.status === 500) {
          // .. other error
          options.error(error.response, error.response.status);
        } else {
          options.error({
            data: {
              message,
            },
          });
        }
      });
  };

  GET = (url: String, options: Object, extraHeaders: Object) => {
    this.fetch({
      method: 'get',
      endPoint: url,
      extraHeaders,
      ...options,
    });
  };

  POST = (
    url: String,
    params: Object,
    options: Object,
    extraHeaders: Object,
  ) => {
    this.fetch({
      method: 'post',
      endPoint: url,
      extraHeaders,
      params,
      ...options,
    });
  };

  DELETE = (
    url: String,
    params: Object,
    options: Object,
    extraHeaders: Object,
  ) => {
    this.fetch({
      method: 'delete',
      endPoint: url,
      extraHeaders,
      params,
      ...options,
    });
  };

  POST_IMAGE = (
    url: String,
    params: Object,
    options: Object,
    extraHeaders: Object,
  ) => {
    this.fetch({
      method: 'post-image',
      endPoint: url,
      extraHeaders,
      params,
      ...options,
    });
  };

  PATCH = (
    url: String,
    params: Object,
    options: Object,
    extraHeaders: Object,
  ) => {
    this.fetch({
      method: 'patch',
      endPoint: url,
      extraHeaders,
      params,
      ...options,
    });
  };

  PUT = (
    url: String,
    params: Object,
    options: Object,
    extraHeaders: Object,
  ) => {
    this.fetch({
      method: 'put',
      endPoint: url,
      extraHeaders,
      params,
      ...options,
    });
  };
}

export default new restapi();
