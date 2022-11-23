import i18n from 'i18next';
import {useState} from 'react';
import {initReactI18next} from 'react-i18next';
import {de} from '../languages/export';
import {en} from '../languages/export';
import {Platform, NativeModules, Dimensions} from 'react-native';
import {getAsyncStorage} from './StorageHelper';

const detector = {
  type: 'languageDetector',
  async: true,
  init: function (services, detectorOptions, i18nextOptions) {},
  detect: function (callback) {
    const appLanguage =
      Platform.OS === 'ios'
        ? NativeModules.SettingsManager.settings.AppleLocale ||
          NativeModules.SettingsManager.settings.AppleLanguages[0]
        : NativeModules.I18nManager.localeIdentifier;
    getAsyncStorage('Languages').then(getLanguage => {
      if (getLanguage) {
        callback(getLanguage);
      } else {
        callback(appLanguage);
      }
    });
    console.log(appLanguage);
  },
  cacheUserLanguage: function (lng) {},
};

const resources = {
  en_GB: {
    translation: en,
  },
  de_DE: {
    translation: de,
  },
};

i18n

  .use(initReactI18next)
  .use(detector)
  .init(
    {
      compatibilityJSON: 'v3', //TODO: currently only supporting Json v3 otherwise intl issues with plurals maybe change it later to v4
      resources,
      fallbackLng: 'en_GB',

      interpolation: {
        escapeValue: false,
      },
      detection: true,
      returnObjects: true,
    },
    (err, t) => {
      if (err) return console.log('something went wrong loading', err);
      t('key');
    },
  );

export default i18n;
