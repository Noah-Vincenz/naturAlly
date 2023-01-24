import React, { useRef, useState, useEffect } from 'react';
import {
  SafeAreaView,
  Text,
  Image,
  View,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import Inputfield from '../components/Inputfield';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
} from 'resources/styles/typography';
import { BLACK } from 'resources/styles/colours';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';
import CalendarPicker from 'react-native-calendar-picker';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import { getStyles } from './style';
import Button from '../components/Button';
import { changeColor } from '../../state/theme/action-creator';
import { getAsyncStorage, setAsyncStorage } from '../../util/StorageHelper';
import { updateUser } from '../../state/auth/action-creator';
import { updateUserDetailAction } from '../../state/home/action-creator';
import Toast from 'react-native-toast-message';

export const ColorSelection = ({ navigation, route }) => {
  const [select, setSelect] = useState(0);
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showCalender, setShowCalender] = useState(false);
  const [dateTextColor, setDateTextColor] = useState(false);
  const [iconColor, setIconColor] = useState(false);
  const [postCode, setPostCode] = useState('');
  const [isBiometrySet, setIsBiometrySet] = useState('No');
  const [isBiometricAgreed, setIsBiometricAgreed] = useState('');
  const theme = useSelector(state => state.ThemeReducer.theme);
  const themeColor = useSelector(state => state.ThemeReducer.color);

  useEffect(() => {
    if (route?.params?.isBiometrySet === 'Yes') {
      setIsBiometrySet('Yes');
      setIsBiometricAgreed(route?.params?.biometric);
    } else {
      setIsBiometricAgreed(route?.params?.biometric);
    }
  }, [route]);
  const dispatchColor = useDispatch();
  const dispatch = useDispatch();

  const { t } = useTranslation();
  const styles = getStyles(theme, themeColor);

  // const onDateChange = date => {

  //   const start_date = moment();
  //   const formattedDate = moment(date).format('YYYY-MM-DD');
  //   setSelectedDate(formattedDate);
  //   setShowCalender(false);
  //   const Dob = start_date.diff(date, 'years')
  //   if (Dob >= 18) {
  //     console.log("This is my date of birth", Dob);
  //     setSelectedStartDate(date);
  //     console.log("jkdjedjkefn")
  //   }
  //   else {
  //     alert("To get Access to it your must be greated or equall to 18 years")
  //   }

  //   console.log("dob-----dob", date.format('YYYY'), selectedDate)
  // };

  // const handleSubmit = () => {
  //   console.log("jjjjjjjj")
  //   if (!selectedDate) {
  //     Toast.show({
  //       type: 'customToast',
  //       text1: 'Please select a date of birth',
  //     });
  //     return false;
  //   } else if (postCode === '') {
  //     Toast.show({
  //       type: 'customToast',
  //       text1: 'Postcode cannot be empty',
  //     });
  //     return false;
  //   } else {
  //     const params = {
  //       colorSelection: themeColor,
  //       dateOfBirth: selectedDate,
  //       postCode: postCode,
  //     };
  //     console.log("params", params)
  //     dispatch(
  //       updateUserDetailAction(params, result => {
  //         if (result) {
  //           updateUserData();
  //         }
  //       }),
  //     );
  //   }
  // };

  const onDateChange = date => {
    const formattedDate = moment(date).format('YYYY-MM-DD');
    const start_date = moment();
    setSelectedDate(formattedDate);
    const Dob = start_date.diff(date, 'years')
    if (Dob >= 18) {
      setSelectedStartDate(date);
      setShowCalender(false);
    }
    else {
      alert("Sorry your age does not meet minimum age requirement.")
    }
  };

  const handleSubmit = () => {
    console.log();
    if (!selectedDate) {
      Toast.show({
        type: 'customToast',
        text1: 'Please select a date of birth',
      });
      return false;
    } else if (postCode === '') {
      Toast.show({
        type: 'customToast',
        text1: 'Postcode cannot be empty',
      });
      return false;
    } else {
      const params = {
        colorSelection: themeColor,
        dateOfBirth: selectedDate,
        postCode: postCode,
      };
      dispatch(
        updateUserDetailAction(params, result => {
          if (result) {
            updateUserData();
          }
        }),
      );
    }
  };

  const updateUserData = () => {
    getAsyncStorage('User_data').then(userTokenFromStorage => {
      if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
        const setData = {
          ...userTokenFromStorage,
          profileCompleted: false,
          dob: selectedDate,
          postCode: postCode,
          isBiometrySet: isBiometrySet,
          isBiometricAgreed: isBiometricAgreed,
        };
        setAsyncStorage('User_data', setData).then(data => {
          dispatch(updateUser(setData));
          navigation.navigate('My Family');
        });
      }
    });
  };

  const handlePressCalender = () => {
    setShowCalender(true);
    setDateTextColor(true);
    setIconColor(true);
  };

  const handleColorPress = (val, color) => {
    dispatchColor(changeColor(color));
    const active = select === val ? -1 : val;
    setSelect(active);
  };

  const dateActiveIcon =
    themeColor === theme.GREEN_MERCURY
      ? require('resources/img/date-active-green.png')
      : themeColor === theme.YELLOW_VENUS
        ? require('resources/img/date-active-yellow.png')
        : themeColor === theme.BLUE_EARTH
          ? require('resources/img/date-active-blue.png')
          : themeColor === theme.RED_MARS
            ? require('resources/img/date-active-pink.png')
            : require('resources/img/date-active.png');

  const postCodeActiveIcon =
    themeColor === theme.GREEN_MERCURY
      ? require('resources/img/post-code-active-green.png')
      : themeColor === theme.YELLOW_VENUS
        ? require('resources/img/post-code-active-yellow.png')
        : themeColor === theme.BLUE_EARTH
          ? require('resources/img/post-code-active-blue.png')
          : themeColor === theme.RED_MARS
            ? require('resources/img/post-code-active-pink.png')
            : require('resources/img/post-code-active.png');

  const leftArrowActiveIcon =
    themeColor === theme.GREEN_MERCURY
      ? require('resources/img/left-arrow-green.png')
      : themeColor === theme.YELLOW_VENUS
        ? require('resources/img/left-arrow-yellow.png')
        : themeColor === theme.BLUE_EARTH
          ? require('resources/img/left-arrow-blue.png')
          : themeColor === theme.RED_MARS
            ? require('resources/img/left-arrow-pink.png')
            : require('resources/img/left-arrow.png');

  const rightArrowActiveIcon =
    themeColor === theme.GREEN_MERCURY
      ? require('resources/img/right-arrow-green.png')
      : themeColor === theme.YELLOW_VENUS
        ? require('resources/img/right-arrow-yellow.png')
        : themeColor === theme.BLUE_EARTH
          ? require('resources/img/right-arrow-blue.png')
          : themeColor === theme.RED_MARS
            ? require('resources/img/right-arrow-pink.png')
            : require('resources/img/right-arrrow.png');

  const iconData = [
    {
      key: 'orange',
      tick_image_active: require('resources/img/tick_orange_active.png'),
      tick_image_inactive: require('resources/img/orange_inactive.png'),
      active_color: theme.ORANGE_SUN,
    },
    {
      key: 'green',
      tick_image_active: require('resources/img/tick_green_active.png'),
      tick_image_inactive: require('resources/img/green_inactive.png'),
      active_color: theme.GREEN_MERCURY,
    },
    {
      key: 'yellow',
      tick_image_active: require('resources/img/tick_yellow_active.png'),
      tick_image_inactive: require('resources/img/yellow_inactive.png'),
      active_color: theme.YELLOW_VENUS,
    },
    {
      key: 'blue',
      tick_image_active: require('resources/img/tick_blue_active.png'),
      tick_image_inactive: require('resources/img/blue_inactive.png'),
      active_color: theme.BLUE_EARTH,
    },
    {
      key: 'red',
      tick_image_active: require('resources/img/tick_pink_active.png'),
      tick_image_inactive: require('resources/img/pink_inactive.png'),
      active_color: theme.RED_MARS,
    },
  ];

  const startDate = selectedDate ? selectedDate.toString() : '';
  return (
    <SafeAreaView style={styles.safeArea} testID="@ColorSelectionScreen">
      <ScrollView>
        <View style={styles.logoImageContainer}>
          {theme.mode === 'Dark' ? (
            <Image
              testID="@Image"
              source={require('resources/img/naturAlly-logo-dark.png')}
              style={styles.imageLogo}
            />
          ) : (
            <Image
              source={require('resources/img/naturAlly-logo-light.png')}
              style={styles.imageLogo}
            />
          )}
        </View>
        <View style={styles.calenderInputContainer}>
          {selectedDate && (
            <Text style={styles.inputParagraphText}>
              {t('ColorSelection.DobPlaceholder')}
            </Text>
          )}
          <TouchableOpacity
            onPress={handlePressCalender}
            style={[
              styles.calenderInputContainer1,
              dateTextColor
                ? { borderColor: themeColor }
                : { borderColor: theme.PRIMARY_BORDER_COLOR },
            ]}>
            <View style={{ justifyContent: 'center' }}>
              <Text
                style={{
                  color: dateTextColor
                    ? themeColor
                    : theme.PRIMARY_BORDER_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  fontSize: FONT_SIZE_EXTRA_SMALL,
                }}>
                {selectedDate
                  ? selectedDate
                  : t('ColorSelection.DobPlaceholder')}
              </Text>
            </View>
            <View
              style={{
                justifyContent: 'center',
                paddingBottom: Platform.OS === 'ios' ? hp('0.5%') : 0,
              }}>
              <Image
                testID="@DateIcon"
                source={
                  iconColor
                    ? dateActiveIcon
                    : require('resources/img/date-inactive.png')
                }
                style={{
                  width: wp('6%'),
                  height: wp('6%'),
                }}
              />
            </View>
          </TouchableOpacity>
        </View>
        {showCalender ? (
          <View style={styles.calenderContainer}>
            <CalendarPicker
              onDateChange={onDateChange}
              selectedDayColor={themeColor}
              selectedDayTextColor={
                themeColor == theme.YELLOW_VENUS
                  ? theme.TEXT_COLOR_FOR_YELLOW_BUTTON
                  : theme.WHITE_DARK
              }
              todayBackgroundColor={'transparent'}
              selectedStartDate={selectedStartDate}
              textStyle={{
                color: theme.PRIMARY_TEXT_COLOR,
                fontFamily: FONT_FAMILY_NETTO_PRO,
              }}
              width={wp('90%')}
              weekdays={['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']}
              previousComponent={
                <Image
                  source={leftArrowActiveIcon}
                  style={{
                    width: 28,
                    height: 28,
                    marginLeft: wp('10%'),
                  }}
                />
              }
              dayLabelsWrapper={{
                borderTopWidth: 0,
                borderBottomWidth: 0,
              }}
              monthTitleStyle={{
                fontFamily: FONT_FAMILY_NETTO_PRO,
                fontSize: FONT_SIZE_SMALL,
              }}
              yearTitleStyle={{
                fontFamily: FONT_FAMILY_NETTO_PRO,
                fontSize: FONT_SIZE_SMALL,
              }}
              nextComponent={
                <Image
                  source={rightArrowActiveIcon}
                  style={{
                    width: 28,
                    height: 28,
                    marginRight: wp('10%'),
                  }}
                />
              }
            />
          </View>
        ) : null}
        <View style={styles.inputParagraphContainer}>
          <Text style={styles.inputParagraphText}>
            {t('ColorSelection.DobParagraph')}
          </Text>
        </View>
        <View style={styles.postcodeInputContainer}>
          <Inputfield
            style={styles.inputStyle}
            placeholderTextColor={theme.PRIMARY_BORDER_COLOR}
            placeholder={t('ColorSelection.PostcodePlaceholder')}
            value={postCode}
            onChangeText={val => setPostCode(val)}
            onFocusdata={val => console.log(val)}
            activeIcon={postCodeActiveIcon}
            inActiveIcon={require('resources/img/post-code-inactive.png')}
            autoCapitalize="none"
          />
        </View>
        <View>
          <View style={styles.colorSelectionContainer}>
            <Text style={styles.colorSelectionText}>
              {t('ColorSelection.ColorSelectionHeading')}
            </Text>
          </View>
          <View style={styles.colorSelectionParagraphContainer}>
            <Text style={styles.colorSelectionParagraphText}>
              {t('ColorSelection.ColorSelectionParagraph')}
            </Text>
          </View>
          <View style={styles.colorContainer}>
            {iconData.map((item, index) => (
              <TouchableOpacity
                key={item.key}
                style={styles.colorImageContainer}
                onPress={() => handleColorPress(index, item.active_color)}>
                {select === index ? (
                  <Image
                    source={item.tick_image_active}
                    style={styles.colorImage}
                  />
                ) : (
                  <Image
                    source={item.tick_image_inactive}
                    style={styles.colorImage}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.buttonContainer}>
            <Button
              backgroundColor={themeColor}
              btnTitle={t('ColorSelection.SubmitBTN')}
              navigation={navigation}
              onPressData={() => handleSubmit()}
              btnTextColor={
                themeColor == theme.YELLOW_VENUS
                  ? theme.TEXT_COLOR_FOR_YELLOW_BUTTON
                  : theme.WHITE_DARK
              }
              fontSize={FONT_SIZE_SMALL}
              fontFamily={FONT_FAMILY_NETTO_PRO}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
