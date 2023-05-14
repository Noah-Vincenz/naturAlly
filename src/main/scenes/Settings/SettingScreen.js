import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Alert,
  Linking,
} from 'react-native';
import React, {useEffect, useState, useContext} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_MEDIUM_18,
  FONT_SIZE_SMALL_16,
  FONT_SIZE_STANDARD_SMALL,
} from '../../resources/styles/typography';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {GREY_EXTRA_DARK_1} from '../../resources/styles/colours';
import {MyAppBar} from '../../components/MyAppBar';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
import {Icon} from 'react-native-elements';
import Popover, {PopoverPlacement} from 'react-native-popover-view';
import {Switch} from 'react-native-switch';
import {switchTheme} from '../../state/theme/action-creator';
import {DarkTheme, LightTheme} from '../../util/theme/Themes';
import '../../../main/util/i18n.config';
import {deleteUserAction} from '../../state/home/action-creator';
import {MyContext} from '../../util/Context';
import Toast from 'react-native-toast-message';
import {updateUser} from '../../state/auth/action-creator';

const couldNotOpenLinkToast = () => {
  return Toast.show({
    type: 'customToast',
    text1: 'Could not open link in browser',
  });
};

export default function SettingScreen({navigation}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const {signOut} = useContext(MyContext);
  const styles = getStyles(theme);
  const {t, i18n} = useTranslation();
  const [userData, setUserData] = useState();
  const ENGLISH_LANGUAGE = 'en_GB';
  const GERMAN_LANGUAGE = 'de_DE';
  const [selectedLanguage, setSelectedLanguage] = useState(
    i18n && i18n.language ? i18n.language : ENGLISH_LANGUAGE,
  );
  const [toggle, setToggle] = useState(false);
  const [notificationEnabled, setNotificationEnabled] = useState(false);
  const toggleNotificationSwitch = () =>
    setNotificationEnabled(previousState => !previousState);
  const [themeEnabled, setThemeEnabled] = useState(false);
  const [faceIdEnabled, setFaceIdEnabled] = useState(false);
  const toggleThemeSwitch = () =>
    setThemeEnabled(previousState => !previousState);
  const toggleFaceIdSwitch = () =>
    setFaceIdEnabled(previousState => !previousState);
  const themeColor = useSelector(state => state.ThemeReducer.color);
  const dispatchTheme = useDispatch();
  const dispatch = useDispatch();

  useEffect(() => {
    getAsyncStorage('User_data').then(user => {
      setUserData(user);
      if (user && user.isBiometrySet && user.isBiometrySet === 'Yes') {
        setFaceIdEnabled(true);
      }
    });
    getAsyncStorage('themeMode').then(theme => {
      if (theme === 'Light') {
        setThemeEnabled(false);
      } else {
        setThemeEnabled(true);
      }
    });
  });

  const onChangeTheme = async val => {
    toggleThemeSwitch(val);
    if (val) {
      dispatchTheme(switchTheme(DarkTheme));
      setAsyncStorage('themeMode', 'Dark');
    } else {
      dispatchTheme(switchTheme(LightTheme));
      setAsyncStorage('themeMode', 'Light');
    }
  };

  const onChangeFaceId = async val => {
    toggleFaceIdSwitch(val);
    getAsyncStorage('User_data').then(userTokenFromStorage => {
      console.log('onChangeFaceId');
      if (userTokenFromStorage != null) {
        const setData = {
          ...userTokenFromStorage,
          isBiometrySet: val ? 'Yes' : 'No',
        };
        // setAsyncStorage('User_data', setData).then(data => {
        //   dispatch(updateUser(setData));
        // });
      }
    });
  };

  const onChangeLanguage = language => {
    i18n
      .changeLanguage(language)
      .then(() => {
        setSelectedLanguage(language);
        setAsyncStorage('Languages', language);
      })
      .catch(err => console.log(err));
  };

  const onChangeNotification = val => {
    toggleNotificationSwitch(val);
  };

  const displayLanguage = key => {
    switch (key) {
      case ENGLISH_LANGUAGE:
        return t('Preference.Language.EN');
      case GERMAN_LANGUAGE:
        return t('Preference.Language.DE');
        break;

      default:
        t('Preference.Language.EN');
        break;
    }
  };
  const DeleteUser = () => {
    let Deletedata = {
      headers: {},
      data: {
        email: userData.email,
      },
    };
    dispatch(
      deleteUserAction(
        Deletedata,
        async () => {
          await AsyncStorage.removeItem('token').then(response => {});
          await AsyncStorage.removeItem('userInfo');
          await AsyncStorage.removeItem('riskProfilingScore');
          await AsyncStorage.removeItem('esgScore');
          await AsyncStorage.removeItem('portfolioList');
          // await AsyncStorage.removeItem('User_data')
          signOut();
        },
        result => {
          if (result) {
            // console.log("Setting Scree", result);
          }
        },
      ),
    );
  };

  const DeleteAlert = () =>
    Alert.alert(
      'Delete account confirmation',
      'Are you sure? Deleting the account will erase all your data.',
      [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => {
            DeleteUser();
          },
        },
      ],
    );

  return (
    <SafeAreaView style={{flex: 1}}>
      <MyAppBar
        imageLeftStyle={{marginLeft: wp('2%')}}
        titleName={t('Drawer.Settings')}
        titleNameStyle={styles.headerLabel}
        leftImage={require('../../resources/img/ic-logo-1.png')}
        onLeftImagePress={() => navigation.openDrawer()}
      />

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.avatarIconViewStyle}>
            <Image
              source={{
                uri: 'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50',
              }}
              style={styles.profilePictureImg}
            />
          </TouchableOpacity>
          <Text style={styles.label}>{`${
            userData && userData.first_name ? userData.first_name : ''
          } ${userData && userData.last_name ? userData.last_name : ''}`}</Text>

          <Text style={[styles.labelText, {fontSize: FONT_SIZE_SMALL_16}]}>{`${
            userData && userData.email ? userData.email : ''
          }`}</Text>
        </View>
        <View style={{marginTop: hp('4%')}}>
          <TouchableOpacity style={styles.topContainer}>
            <Text style={styles.label}>
              {t('SettingScreen.AccountSettings')}
            </Text>
          </TouchableOpacity>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>{t('SettingScreen.EditProfile')}</Text>
            <TouchableOpacity style={styles.rightContainer}>
              <Icon
                name="keyboard-arrow-right"
                color={theme.PRIMARY_TEXT_COLOR}
                size={24}
                onPress={() => navigation.navigate('EditProfile')}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>
              {t('SettingScreen.ChangePassword')}
            </Text>
            <TouchableOpacity style={styles.rightContainer}>
              <Icon
                name="keyboard-arrow-right"
                color={theme.PRIMARY_TEXT_COLOR}
                onPress={() => navigation.navigate('ChangePassword')}
                size={24}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>{t('SettingScreen.Language')}</Text>
            <Popover
              isVisible={toggle}
              popoverStyle={{
                backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
                borderRadius: 12,
                width: 117,
                height: 70,
              }}
              placement={PopoverPlacement.BOTTOM}
              onRequestClose={() => setToggle(false)}
              from={
                <TouchableOpacity
                  onPress={() => setToggle(true)}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Text style={[styles.label]}>
                    {displayLanguage(selectedLanguage)
                      ? displayLanguage(selectedLanguage)
                      : t('Preference.Language.EN')}
                  </Text>
                  <Icon
                    name={!toggle ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
                    color={theme.PRIMARY_TEXT_COLOR}
                    size={25}
                  />
                </TouchableOpacity>
              }>
              <TouchableOpacity
                onPress={() => {
                  onChangeLanguage(ENGLISH_LANGUAGE);
                  setToggle(false);
                }}
                style={[
                  styles.columView,
                  selectedLanguage === ENGLISH_LANGUAGE
                    ? {backgroundColor: theme.GREY_PRIMARY}
                    : {},
                ]}>
                <Text style={styles.label}>
                  {displayLanguage(ENGLISH_LANGUAGE)}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  onChangeLanguage(GERMAN_LANGUAGE);
                  setToggle(false);
                }}
                style={[
                  styles.columView,
                  selectedLanguage === GERMAN_LANGUAGE
                    ? {backgroundColor: theme.GREY_PRIMARY}
                    : {},
                ]}>
                <Text style={styles.label}>
                  {displayLanguage(GERMAN_LANGUAGE)}
                </Text>
              </TouchableOpacity>
            </Popover>
          </View>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>
              {t('SettingScreen.PushNotifications')}
            </Text>
            <Switch
              value={notificationEnabled}
              onValueChange={val => onChangeNotification(val)}
              circleSize={25}
              barHeight={25}
              backgroundActive={themeColor}
              backgroundInactive={GREY_EXTRA_DARK_1}
              circleActiveColor={theme.PRIMARY_TEXT_COLOR}
              circleInActiveColor={theme.GREY_PRIMARY}
              changeValueImmediately={true}
              innerCircleStyle={styles.switchCircle}
              renderActiveText={false}
              renderInActiveText={false}
              switchLeftPx={3}
              switchRightPx={3}
              switchWidthMultiplier={2}
              switchBorderRadius={50}
            />
          </View>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>
              {t('SettingScreen.Delete Account')}
            </Text>
            <TouchableOpacity
              style={styles.rightContainer}
              onPress={() => {
                DeleteAlert();
              }}>
              <Icon
                name="keyboard-arrow-right"
                color={theme.PRIMARY_TEXT_COLOR}
                size={24}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>{t('SettingScreen.DarkMode')}</Text>
            <Switch
              value={themeEnabled}
              onValueChange={val => {
                onChangeTheme(val);
              }}
              circleSize={25}
              barHeight={25}
              backgroundActive={themeColor}
              backgroundInactive={GREY_EXTRA_DARK_1}
              circleActiveColor={theme.PRIMARY_TEXT_COLOR}
              circleInActiveColor={theme.GREY_PRIMARY}
              changeValueImmediately={true}
              innerCircleStyle={styles.switchCircle}
              renderActiveText={false}
              renderInActiveText={false}
              switchLeftPx={3}
              switchRightPx={3}
              switchWidthMultiplier={2}
              switchBorderRadius={50}
            />
          </View>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>{t('SettingScreen.FaceTouchId')}</Text>
            <Switch
              value={faceIdEnabled}
              onValueChange={val => {
                onChangeFaceId(val);
              }}
              circleSize={25}
              barHeight={25}
              backgroundActive={themeColor}
              backgroundInactive={GREY_EXTRA_DARK_1}
              circleActiveColor={theme.PRIMARY_TEXT_COLOR}
              circleInActiveColor={theme.GREY_PRIMARY}
              changeValueImmediately={true}
              innerCircleStyle={styles.switchCircle}
              renderActiveText={false}
              renderInActiveText={false}
              switchLeftPx={3}
              switchRightPx={3}
              switchWidthMultiplier={2}
              switchBorderRadius={50}
            />
          </View>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>{t('SettingScreen.AboutUs')}</Text>
            <TouchableOpacity
              style={styles.rightContainer}
              onPress={async () => {
                const url = 'https://naturally.finance/en/ueber-uns/';
                const supported = await Linking.canOpenURL(url); // To check if URL is supported or not.
                if (supported) {
                  await Linking.openURL(url); // It will open the URL on browser.
                } else {
                  return couldNotOpenLinkToast();
                }
              }}>
              <Icon
                name="keyboard-arrow-right"
                color={theme.PRIMARY_TEXT_COLOR}
                size={24}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>{t('SettingScreen.PrivacyPolicy')}</Text>
            <TouchableOpacity
              style={styles.rightContainer}
              onPress={async () => {
                const url = 'https://naturally.finance/en/privacy-policy/';
                const supported = await Linking.canOpenURL(url); // To check if URL is supported or not.
                if (supported) {
                  await Linking.openURL(url); // It will open the URL on browser.
                } else {
                  return couldNotOpenLinkToast();
                }
              }}>
              <Icon
                name="keyboard-arrow-right"
                color={theme.PRIMARY_TEXT_COLOR}
                size={24}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.rowContainer}>
            <Text style={styles.label}>
              {t('SettingScreen.TermsConditions')}
            </Text>
            <TouchableOpacity
              style={styles.rightContainer}
              onPress={async () => {
                const url =
                  'https://naturally.finance/en/geschaeftsbedingungen/';
                const supported = await Linking.canOpenURL(url); // To check if URL is supported or not.
                if (supported) {
                  await Linking.openURL(url); // It will open the URL on browser.
                } else {
                  return couldNotOpenLinkToast();
                }
              }}>
              <Icon
                name="keyboard-arrow-right"
                color={theme.PRIMARY_TEXT_COLOR}
                size={24}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// const DeleteModal = ({
//   modalText,
//   modalAlertEnabled,
//   setModalAlertEnabled,
// }) => {
//   const theme = useSelector(state => state.ThemeReducer.theme);
//   const styles = getStyles(theme);
//   const { t } = useTranslation();

//   return (
//     <Modal
//       style={styles.bottomModal}
//       position={'bottom'}
//       entry={'bottom'}
//       isOpen={modalAlertEnabled}
//       coverScreen
//       isDisabled={!modalAlertEnabled}
//       onClosed={() => setModalAlertEnabled(false)}>
//       <Text style={styles.singleButtonModalText}></Text>
//       <View style={styles.modalButtonsView}>
//         <TouchableOpacity
//           style={styles.modalButtonLeft}
//           onPress={() => {
//             setModalAlertEnabled(false);
//           }}>
//           <Text style={[styles.modalButtonText, styles.uppercase]}>
//             {t('Goals.GoalScreen.no')}
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           testID='@Button'
//           style={styles.modalButtonRight}
//           onPress={() => {
//             setModalAlertEnabled(false);
//           }}>
//           <Text style={[styles.modalButtonText, styles.uppercase]}>
//             {t('ok')}
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </Modal>
//   );
// };

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
    },

    scrollContainer: {
      paddingBottom: hp('2%'),
    },
    label: {
      fontSize: FONT_SIZE_MEDIUM_18,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    headerLabel: {
      fontSize: FONT_SIZE_STANDARD_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    block: {
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 10,
      marginVertical: hp('1.5%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.SECONDARY_TEXT_COLOR,
    },
    upperCase: {
      textTransform: 'uppercase',
    },
    avatarIconViewStyle: {
      borderRadius: 10,
      borderWidth: wp('0.3%'),
      borderColor: theme.WHITE,
      width: wp('15%'),
      height: wp('15%'),
      overflow: 'hidden',
      margin: wp('2%'),
      position: 'relative',
    },
    profilePictureImg: {
      flex: 1,
      width: null,
      height: null,
      resizeMode: 'contain',
    },
    topContainer: {
      backgroundColor: theme.GREY_EXTRA_DARK_COLOR,
      height: hp('6%'),
      justifyContent: 'center',
      paddingLeft: wp('5%'),
      marginBottom: hp('1.5%'),
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      height: hp('6%'),
      paddingHorizontal: wp('5%'),
      justifyContent: 'space-between',
    },
    rightContainer: {
      flex: 0.2,
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
    },
    columView: {
      flex: 0.5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    switchCircle: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 20,
      width: 20,
      borderRadius: 10,
      borderWidth: 0,
    },
  });
