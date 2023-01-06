import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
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
import {useTranslation} from 'react-i18next';
import {getImageSourcePath} from '../../util/AccountUtils';
import {formatAmount} from '../../util/HelperFunctions';
import {
  addAccountUserData,
  getAllAccountsData,
  getAllConsentsData,
  getConsentData,
  getOneInstitutionData,
  saveFromAccountData,
} from '../../state/finance/action-creator';
import Toast from 'react-native-toast-message';
import {MyContext} from '../../util/Context';

export default function CurrentSavingScreen({navigation}) {
  // const data = [
  //   {
  //     title: 'Wise',
  //     subTitle: 'CURRENT ACCOUNT',
  //     amount: 3032,
  //     iban: 'DESOR12323220482304',
  //     bic: 'NTSDASDAXXX',
  //   },
  //   {
  //     title: 'N26',
  //     subTitle: 'SAVINGS ACCOUNT',
  //     amount: 13032,
  //     iban: 'DESOR12323220482304',
  //     bic: 'NTSDASDAXXX',
  //   },
  //   {
  //     title: 'Deutsche Bank',
  //     subTitle: 'CURRENT ACCOUNT',
  //     amount: 300,
  //     iban: 'DESOR12323220482304',
  //     bic: 'NTSDASDAXXX',
  //   },
  //   {
  //     title: 'NatWest',
  //     subTitle: 'CURRENT ACCOUNT',
  //     amount: 2000,
  //     iban: 'DESOR12323220482304',
  //     bic: 'NTSDASDAXXX',
  //   },
  //   {
  //     title: 'Deutsche Bank',
  //     subTitle: 'CURRENT ACCOUNT',
  //     amount: 1000,
  //     iban: 'DESOR12323220482304',
  //     bic: 'NTSDASDAXXX',
  //   },
  // ];
  const [isLoading, setLoading] = useState(false);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const loginUserData = useSelector(state => state.authReducer.loginUserData);
  const styles = getStyles(theme);
  const [consentsData, setConsentsData] = useState([]);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const {signOut} = useContext(MyContext);

  useEffect(() => {
    financeGetData();
  }, []);

  const financeGetData = () => {
    setLoading(true);

    dispatch(
      getAllConsentsData((result, error) => {
        if (result && result.data && result.data.data) {
          const sortByDate = result.data.data.sort(
            (a, b) => a.createdAt - b.createdAt,
          );
          const filteredData = sortByDate.filter((item, index, self) => {
            if (item.status == 'AUTHORIZED') {
              return (
                index ===
                self.findIndex(t => t.institutionId === item.institutionId)
              );
            }
          });

          console.log('filteredData', filteredData.length);
          filteredData.map(data => {
            // dispatch(
            //   getOneInstitutionData(data.institutionId, result => {
            //     if (result) {
            //       console.log('getOneInstitutionData--result----->', result);
            //     }
            //   }),
            // );

            const extraHeaders = {
              consent: data.consentToken,
              institutionId: data.institutionId,
            };
            dispatch(
              getAllAccountsData(extraHeaders, result => {
                if (
                  result &&
                  result.data &&
                  result.data.data &&
                  result.data.data.length > 0
                ) {
                  const finalArray = result.data.data.map(items =>
                    Object.assign(items, extraHeaders),
                  );
                  setConsentsData(finalArray);
                }
                setLoading(false);
              }),
            );
          });
        } else {
          Toast.show({
            type: 'customToast',
            text1:
              (result && result.data && result.data.message) || result.message,
          });
          if (error === 401 || error === 400) {
            signOut();
          }
        }
        setLoading(false);
      }),
    );

    // dispatch(
    //   getConsentData(result => {
    //     if (result) {
    //       // console.log('getConsentData--result----->', result);
    //     }
    //   }),
    // );
  };

  const getLogoAndBankName = (institutionId, key) => {
    dispatch(
      getOneInstitutionData(institutionId, result => {
        if (result && result.data && key == 'name') {
          console.log(
            'getOneInstitutionData--result----->',
            result.data.fullName,
          );
        } else {
          return '';
        }
      }),
    );
  };

  const renderItem = ({item, index}) => {
    return (
      <View style={styles.block}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Account Information', {accountData: item});
          }}
          style={styles.rowContainer}>
          <View style={{flex: 0.2}}>
            <Image
              source={getImageSourcePath(item.name ? item.name : '')}
              style={styles.mainContainer}
            />
          </View>
          <View style={{flex: 0.6}}>
            <Text style={styles.label}>{item.name ? item.name : ''}</Text>
            <Text style={styles.labelText}>
              {item.accountType ? `${item.accountType} ACCOUNT` : ''}
            </Text>
            <Text style={styles.labelText}>
              {formatAmount(item.balance) + '€'}
            </Text>
          </View>
          <TouchableOpacity style={styles.imageContainer}>
            <Image
              source={require('resources/img/refresh.png')}
              style={styles.refreshImg}
            />
          </TouchableOpacity>
        </TouchableOpacity>
        <View style={{flexDirection: 'row'}}>
          <TouchableOpacity
            onPress={() => {
              dispatch(
                saveFromAccountData(item, result => {
                  if (result) {
                    navigation.navigate('Select Recipients', {
                      screen: 'Select Recipient',
                      params: {fromAccountInfo: item},
                    });
                  }
                }),
              );
            }}
            style={[styles.smallButton, styles.leftButton]}>
            <Text style={[styles.label, styles.upperCase]}>
              {t('Finances.Pay')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.smallButton, styles.rightButton]}>
            <Text style={[styles.label, styles.upperCase]}>
              {t('Finances.Transfer')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const onAddAccount = () => {
    if (
      loginUserData &&
      loginUserData.mercurySection &&
      loginUserData.mercurySection.yapilyApplicationUserUuid
    ) {
      const params = {
        applicationUserId:
          loginUserData.mercurySection.yapilyApplicationUserUuid,
      };
      dispatch(
        addAccountUserData(params, result => {
          if (result.data) {
            navigation.navigate('Add Account');
          }
        }),
      );
    }
    navigation.navigate('Add Account');
  };

  const ListFooterComponent = () => {
    return (
      <TouchableOpacity
        testID="@Button"
        style={[styles.buttonView, styles.footerMargin]}
        onPress={() => onAddAccount()}>
        <Text style={styles.label}>{t('Finances.addBTN')}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View testID="@CurrentSavingScreen">
      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={consentsData}
          renderItem={renderItem}
          contentContainerStyle={{marginBottom: 5}}
          keyExtractor={(item, index) => `list-item-${index}`}
          ListFooterComponent={ListFooterComponent}
        />
      )}
    </View>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    mainContainer: {
      width: wp('12%'),
      height: wp('12%'),
      borderRadius: wp('6%'),
    },
    refreshImg: {
      width: wp('6%'),
      height: wp('6%'),
    },
    label: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    block: {
      backgroundColor: GREY_DARK_EXTRA,
      borderRadius: 10,
      marginVertical: hp('1.5%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: GREY_MEDIUM,
    },
    leftButton: {
      borderBottomLeftRadius: 10,
      backgroundColor: theme.GREEN_MERCURY,
    },
    smallButton: {
      flex: 0.5,
      alignItems: 'center',
      height: 30,
      justifyContent: 'center',
    },
    rightButton: {
      borderBottomRightRadius: 10,
      backgroundColor: theme.GREY_PRIMARY,
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 10,
      borderRadius: 10,
    },
    imageContainer: {
      flex: 0.2,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonView: {
      height: hp('6%'),
      backgroundColor: theme.GREEN_MERCURY,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 10,
    },
    upperCase: {
      textTransform: 'uppercase',
    },
    footerMargin: {
      marginBottom: hp('8%'),
      marginTop: hp('1%'),
    },
  });
