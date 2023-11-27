import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  Keyboard,
  Linking,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_15,
  FONT_SIZE_SMALL_16,
} from '../../resources/styles/typography';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  GREY_DARK_EXTRA,
  GREY_EXTRA_DARK_1,
  GREY_MEDIUM,
} from '../../resources/styles/colours';
import {getImageSourcePath} from '../../util/AccountUtils';
import Inputfield from '../components/Inputfield';
import {SingleButtonAlertModalOKLarge} from '../../util/AlertModal';
import {
  createAccountAuthRequest,
  getInstitutionsData,
} from '../../state/finance/action-creator';
import Toast from 'react-native-toast-message';

export default function AddAccount({navigation}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const [search, setSearch] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const dispatch = useDispatch();
  const columns = 2;
  const [bankData, setBankData] = useState();

  const loginUserData = useSelector(state => state.authReducer.loginUserData);
  console.debug("user data inside add account", loginUserData);

  useEffect(() => {
    dispatch(
      getInstitutionsData(result => {
        if (
          result &&
          result.data &&
          Array.isArray(result.data.data) &&
          result.data.data.length > 0
        ) {
          setBankData(result.data.data);
        }
      }),
    );
  }, []);

  const searchFilterFunction = text => {
    const newData = bankData.filter(item => {
      const itemData = item.fullName
        ? item.fullName.toLowerCase()
        : ''.toLocaleLowerCase();
      const textData = text.toLowerCase();
      return itemData.indexOf(textData) > -1;
    });
    setBankData(newData);
    setSearch(text);
  };

//   function randomUserId(len, arr) {
//     var UserId = '';
//     for (var i = len; i > 0; i--) {
//         UserId +=
//         arr[Math.floor(Math.random() * arr.length)];
//     }
//     return UserId;
// }

  const onPressAccount = item => {
    const appUserId =
      loginUserData &&
      loginUserData.mercurySection &&
      loginUserData.mercurySection._id
        ? loginUserData.mercurySection._id
        : '';
    const params = {
      applicationUserId: loginUserData.mercurySection._id, // this is the same as user._id
      institutionId: item.id,
      callback: 'https://display-parameters.com/',
    };

    dispatch(
      createAccountAuthRequest(params, result => {
        console.log("paramssss",params)
        if (
          result.data &&
          result.data.data &&
          result.data.data.authorisationUrl
        ) {
          Linking.canOpenURL(result.data.data.authorisationUrl).then(
            supported => {
              if (supported) {
                Linking.openURL(result.data.data.authorisationUrl);
              } else {
                Toast.show({
                  type: 'customToast',
                  text1: `Something Went wrong to open URI: ${result.data.data.authorisationUrl}`,
                });
              }
            },
          );
          // setIsModalVisible(true);
        } else {
          Toast.show({
            type: 'customToast',
            text1: result.message,
          });
        }
      }),
    );
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        style={styles.block}
        onPress={() => onPressAccount(item)}>
        {/* TODO: use onPress redirect to API's redirect URL to accept permission to access bank account data for 90 days> */}
        <View style={{padding: 15}}>
          {item.media && item.media.length > 0 && item.media[0].source ? (
            <Image
              style={styles.bankLogo}
              source={{uri: item.media[0].source}}
            />
          ) : null}
          <View style={styles.bankIdContainer}>
            <Text style={styles.label}>{item.fullName}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <TouchableOpacity
      testID="@AddAccountScreen"
      style={styles.container}
      activeOpacity={1}
      onPress={() => Keyboard.dismiss()}>
      <Inputfield
        testID="@SearchInput"
        style={styles.inputStyle}
        onChangeText={text => searchFilterFunction(text)}
        value={search}
        labelText="Search"
        autoCapitalize="none"
        borderColorProp={theme.GREEN_MERCURY}
      />
      {isModalVisible && (
        <SingleButtonAlertModalOKLarge
          modalText={
            'Your account has been successfully authorised.\n\nCongratulations! You have collected 50 naturAlly points (NP)'
          }
          modalAlertEnabled={isModalVisible}
          setModalAlertEnabled={setIsModalVisible}
          isFromMercury
          navigation={navigation}
          screenName={'FinanceTabNavStack'}
        />
      )}
      <FlatList
        testID="@FlatList"
        data={bankData} // we only want to display the first 6 banks; the others can be searched
        numColumns={2}
        contentContainerStyle={{flexGrow: 1}}
        keyExtractor={(item, index) => `list-item-${index}`}
        renderItem={renderItem}
      />
    </TouchableOpacity>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      marginHorizontal: wp('4%'),
    },
    inputStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.GREEN_MERCURY,
      color: theme.GREEN_MERCURY,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      width: wp('90%'),
      fontSize: FONT_SIZE_EXTRA_SMALL,
    },
    label: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
      lineHeight: 19,
      marginTop: hp('1%'),
    },
    block: {
      backgroundColor: GREY_DARK_EXTRA,
      borderRadius: 14,
      marginVertical: hp('1.5%'),
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
      marginHorizontal: wp('3%'),
      justifyContent: 'center',
      width: 155,
    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: GREY_MEDIUM,
    },
    upperCase: {
      textTransform: 'uppercase',
    },
    bankLogo: {
      height: 115,
      width: 120,
      resizeMode: 'contain',
    },
    bankIdContainer: {
      flex: 1,
      alignItems: 'center',
    },
  });
