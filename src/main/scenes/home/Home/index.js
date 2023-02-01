import React, { useEffect, useState } from 'react';
import {
  Text,
  Image,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { OpenModalTwoButton } from '../util/GoalsScreenModalAlert';
import { getStyles } from './styles';
import { getUserDetailAction } from '../../../state/home/action-creator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage, setAsyncStorage } from '../../../util/StorageHelper';
import moment from 'moment';
import { Linking } from 'react-native';

export const HomeScreen = ({ navigation }) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);
  const [openModalAlertEnabled, setOpenModalAlertEnabled] = useState(true);
  const dispatch = useDispatch();

  const supportModal = () => {
    setOpenModalAlertEnabled(false);
    navigation.getParent()?.setOptions({ tabBarStyle: { display: 'flex' } });
    return () => navigation.getParent()?.setOptions({ tabBarStyle: undefined });
  };

  useEffect(() => {
    dispatch(
      getUserDetailAction({}, result => {
        if (result && result.data) {
          saveUserDetail(result.data);
        }
      }),
    );
  }, []);

  const saveUserDetail = data => {
    getAsyncStorage('User_data').then(res => {
      const setData = {
        ...res,
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phoneNo: data.phoneNumber,
        userId: data._id,
        dob: moment(data.dateOfBirth).format('L'),
        postCode: data.postCode,
      };
      setAsyncStorage('User_data', setData);
    });
  };

  return (
    <View style={styles.SafeArea} testID="@HomeScreen">
      <ScrollView>
        <View style={styles.TextAreaContainer}>
          <TextInput
            multiline={true}
            numberOfLines={4}
            style={styles.TextArea}
            placeholder={t('Sun.HomePlaceholder')}
            placeholderTextColor={theme.PRIMARY_TEXT_COLOR}
            textAlignVertical="top"
          />
        </View>
        <View style={styles.buttonToggleContainer}>
          <TouchableOpacity
            style={styles.channelContainer}
            onPress={() => navigation.navigate('Channel')}
          // onPress={() => Linking.openURL('https://www.youtube.com/channel/UCQxtLzG3ckdfsnxd8MDfx2g')}
          >
            <Text style={styles.channelText}>
              {t('Sun.Channel').toUpperCase()}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.eventContainer}
            onPress={() => navigation.navigate('Events')}>
            <Text style={styles.eventText}>
              {t('Drawer.Events').toUpperCase()}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cardContainer}>
          <View style={styles.innerCardContainer}>
            <View style={styles.imageContainer}>
              <Image
                testID="@Image"
                source={require('resources/img/naturAlly-logo-dark.png')}
                style={styles.image}
              />
            </View>
            <View style={styles.sideContentContainer}>
              <View style={styles.sideInnerContainer}>
                <Text style={styles.textContainer1}>
                  {t('Home.NaturAllyAG')}
                </Text>
                <Text style={styles.textContainer2}>
                  256,031 {t('Home.Followers')}
                </Text>
                <Text style={styles.textContainer3}>
                  {t('Home.Today')} 11:22
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.innerCardContainerTwo} testID="@BottomContainer">
            <Text style={styles.lineContainer1}>
              {t('Home.WelcomeText.Welcome')}{' '}
              <Text style={styles.specialText}>
                {t('Home.WelcomeText.Ally')}
              </Text>{' '}
              {t('Home.WelcomeText.LongText')}{' '}
              <Text style={styles.lineContainer2}>
                {t('Home.WelcomeText.Here')}
              </Text>
              .
            </Text>
          </View>
        </View>
      </ScrollView>
      {openModalAlertEnabled && (
        <OpenModalTwoButton
          // buttonColor={{ backgroundColor: theme.PRIMARY_BUTTON_COLOR }}
          navigation={navigation}
          buttonColor={{ backgroundColor: theme.TERTIARY_BACKGROUND_COLOR }}
          buttonColor1={{ backgroundColor: theme.PINK }}
          headerText={t('Sun.SunPopupHeading')}
          source={require('resources/img/unicef.png')}
          modalText={t('Sun.SunPopupContent')}
          modalAlertEnabled={openModalAlertEnabled}
          setModalAlertEnabled={() => supportModal()}
        />
      )}
    </View>
  );
};
