import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import {Icon} from 'react-native-elements';
import {FONT_SIZE_SMALL} from 'resources/styles/typography';
import {getImageSourcePath, getLogoSourcePath} from '../../util/AccountUtils';
import {
  GREY_DARK,
  GREY_MEDIUM,
  GREY_EXTRA_LIGHT,
  GREY_DARK_EXTRA,
  GREY_EXTRA_DARK,
  WHITE_DARK,
  GREY_EXTRA_DARK_1,
  GREEN_SUCCESS,
  RED_ERROR,
  GRAY_BLACK,
} from '../../resources/styles/colours';
import {formatAmount} from '../../util/HelperFunctions';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_16,
} from '../../resources/styles/typography';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Popover, {PopoverMode} from 'react-native-popover-view';
import {getTransactionsData} from '../../state/finance/action-creator';
import moment from 'moment';
import { style } from 'deprecated-react-native-prop-types/DeprecatedImagePropType';


const getValueTextInputChange = numberAsText => {
  // let numberWithoutCommas = numberAsText
  //   .replaceAll(',', '')
  //   .replaceAll('.', '');
  let numberWithoutCommas = numberAsText.split(',').join('');
  return formatAmount(numberWithoutCommas); // using Number() to remove leading zeros
};

export function AccountInformationScreen({route, navigation}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const [toggle, setToggle] = useState(false);
  const ALL_PAYMENTS = t('Finances.AllPayments');
  const PAID_IN = t('Finances.PaidIn');
  const PAID_OUT = t('Finances.PaidOut');
  const [selectPaid, setSelectPaid] = useState(ALL_PAYMENTS);
  const dispatch = useDispatch();
  const fromAccount = route.params ? route.params.accountData : {};
  const [transactions, setTransactions] = useState({});
  const [filterTransactions, setFilterTransactions] = useState({});
  const [isLoading, setLoading] = useState(false);

  console.log("formyapily",fromAccount)

  useEffect(() => {
    const endpoint = `accounts/${fromAccount.id}/transactions`;
    const extraHeaders = {consent: fromAccount.consent};
    setLoading(true);
    dispatch(
      getTransactionsData(endpoint, extraHeaders, result => {
        if (
          result &&
          result.data &&
          result.data.data &&
          result.data.data.length > 0
        ) {
          const groupBy = result.data.data.reduce(function (rv, x) {
            (rv[moment(x['date']).format('DD MMM YYYY')] =
              rv[moment(x['date']).format('DD MMM YYYY')] || []).push(x);
            return rv;
          }, {});
          setTransactions(groupBy);
          setFilterTransactions(groupBy);
        }
        setLoading(false);
      }),
    );
  }, []);

  const renderTransaction = (dataItem, dataIndex) => {
    return (
      <Pressable
        key={dataIndex}
        style={[styles.block1, styles.rowLine]}
        onPress={() => {
          navigation.navigate('Transaction Detail', {
            transaction: dataItem,
          });
        }}>
        <Text style={styles.labelTexts}>
          {dataItem.transactionInformation && dataItem.transactionInformation[0]
            ? dataItem.transactionInformation[0]
            : dataItem.description
            ? dataItem.description
            : t('Finances.Unknown')}
        </Text>
        <View style={{alignItems: 'flex-end'}}>
          <Text
            style={[
              styles.label,
              {
                color: dataItem.amount > 0 ? GREEN_SUCCESS : RED_ERROR,
              },
            ]}>
            {getValueTextInputChange(dataItem.amount.toString()) + '€'}
          </Text>
          <Text style={styles.labelText}>
            {dataItem.balance &&
            dataItem.balance.balanceAmount &&
            dataItem.balance.balanceAmount.amount
              ? getValueTextInputChange(dataItem.balance.balanceAmount.amount.toString()) + '€'
              : ''}


          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={{flex: 1}}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        testID="@AccountInfoScreen">
        <View style={{marginHorizontal: 5}}>
          <TouchableOpacity
            style={[styles.block, {paddingBottom: 10, paddingTop: 5}]}
            onPress={() => {}}>
            <View style={styles.rowContainer}>
              <View style={{flex: 0.2, marginHorizontal: 5}}>
                <Image
                  testID="@Image"
                  // source={getImageSourcePath(fromAccount.title)}
                  resizeMode="contain"
                  source={{ uri: fromAccount.bankLogo }}
                  style={styles.mainContainer}
                />
              </View>
              <View style={{flex: 0.8}} testID="@AccountInfo">
                <Text style={styles.labelText}>{fromAccount.bankName}</Text>
                <Text style={[styles.labelText, {marginTop: hp('1%')}]}>
                  {`${fromAccount.accountType} ACCOUNT`}
                </Text>
                {fromAccount.balance && (
                  <Text style={[styles.labelText, {marginTop: hp('1%')}]}>
                    {formatAmount(fromAccount.balance) + '€'}
                  </Text>
                )}
              </View>
            </View>

            <View style={{marginHorizontal: 15}}>
              {fromAccount.accountIdentifications.map((item, index) => {
                return (
                  <View key={index.toString()}>
                    <Text style={styles.labelText}>
                      {item.type}
                      <Text style={styles.labelText}>
                        {'- ' + item.identification}
                      </Text>
                    </Text>
                  </View>
                );
              })}
            </View>
          </TouchableOpacity>
          {isLoading ? (
            <ActivityIndicator size="large" />
          ) : (
            <View style={styles.rowLine} testID="@TransactionView">
              <Text style={styles.label}>{t('Finances.Transactions')}</Text>
              <View style={styles.rowStyle}>
                <Popover
                  testID="@Popover"
                  isVisible={toggle}
                  popoverStyle={styles.popoverStyle}
                  onRequestClose={() => setToggle(false)}
                  from={
                    <TouchableOpacity
                      onPress={() => setToggle(true)}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={styles.label}>
                        {t('Finances.AllPayments')}
                      </Text>
                      <Icon
                        name={
                          !toggle ? 'keyboard-arrow-down' : 'keyboard-arrow-up'
                        }
                        color={theme.PRIMARY_TEXT_COLOR}
                        size={25}
                      />
                    </TouchableOpacity>
                  }>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectPaid(ALL_PAYMENTS);
                      setToggle(false);
                      setFilterTransactions(transactions);
                    }}
                    style={[
                      styles.columView,
                      selectPaid == ALL_PAYMENTS
                        ? {backgroundColor: theme.GREY_PRIMARY}
                        : {},
                    ]}>
                    <Text style={styles.label}>{ALL_PAYMENTS}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectPaid(PAID_IN);
                      setToggle(false);
                      let tempArray = {...transactions};
                      Object.keys(tempArray).forEach((item, index) => {
                        tempArray[item] = tempArray[item].filter(
                          data => data.amount > 0,
                        );
                        if (!tempArray[item].length) {
                          delete tempArray[item];
                        }
                      });
                      setFilterTransactions(tempArray);
                    }}
                    style={[
                      styles.columView,
                      selectPaid == PAID_IN
                        ? {backgroundColor: theme.GREY_PRIMARY}
                        : {},
                    ]}>
                    <Text style={styles.label}>{PAID_IN}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectPaid(PAID_OUT);
                      setToggle(false);
                      let tempArray = {...transactions};
                      Object.keys(tempArray).forEach((item, index) => {
                        tempArray[item] = tempArray[item].filter(
                          data => data.amount < 0,
                        );
                        tempArray[item] = tempArray[item].length
                          ? tempArray[item]
                          : undefined;
                      });
                      setFilterTransactions(tempArray);
                    }}
                    style={[
                      styles.columView,
                      selectPaid == PAID_OUT
                        ? {backgroundColor: theme.GREY_PRIMARY}
                        : {},
                    ]}>
                    <Text style={styles.label}>{PAID_OUT}</Text>
                  </TouchableOpacity>
                </Popover>
              </View>
            </View>
          )}

          {Object.keys(filterTransactions).map((item, index) => {
            return (
              <View key={index} style={styles.transLayout}>
                <Text style={styles.labelText}>{item}</Text>
                {filterTransactions[item] && filterTransactions[item].length > 0
                  ? filterTransactions[item].map((dataItem, dataIndex) => {
                    console.log("hvgv",dataItem)
                      return renderTransaction(dataItem, dataIndex);
                    })
                  : null}
              </View>
            );
          })}
        </View>
      </ScrollView>
      <View style={styles.bottomView}>
        <TouchableOpacity
          onPress={() => {
            // navigation.navigate('Standing Orders', {
            //   fromAccount: fromAccount,
            // });
          }}
          style={styles.row}>
          <Text style={styles.label}>{t('Finances.StandingOrders')}</Text>
          <View style={styles.roundView}>
            <Icon
              name="keyboard-arrow-right"
              color={theme.PRIMARY_TEXT_COLOR}
              size={20}
            />
          </View>
        </TouchableOpacity>

        <View style={styles.separator} />

        <TouchableOpacity
          onPress={() => {
            // navigation.navigate('Direct Debits', {
            //   fromAccount: fromAccount,
            // });
          }}
          style={styles.row}>
          <Text style={styles.label}>{t('Finances.DirectDebits')}</Text>
          <View style={styles.roundView}>
            <Icon
              name="keyboard-arrow-right"
              color={theme.PRIMARY_TEXT_COLOR}
              size={20}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
    },
    buttonContainer: {
      backgroundColor: GREY_EXTRA_DARK,
      alignSelf: 'center',
      width: '100%',
      margin: '0.5%',
      borderColor: GREY_DARK,
      borderBottomWidth: 0.5,
      borderTopWidth: 0.5,
      paddingVertical: '4%',
      paddingLeft: '2%',
      flexDirection: 'row',
    },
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
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 10,
      marginVertical: hp('1.5%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
    },
    block1: {
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 10,
      marginVertical: hp('0.8%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
      padding: 10,

    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.SECONDARY_TEXT_COLOR,
    },
    leftButton: {
      borderBottomLeftRadius: 10,
      backgroundColor: theme.GREEN_MERCURY,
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
    block1: {
      backgroundColor: GREY_DARK_EXTRA,
      borderRadius: 10,
      marginVertical: hp('0.8%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
      padding: 10,
    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: GREY_MEDIUM,

    },
    labelTexts: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: GREY_MEDIUM,
      // whiteSpace: 'nowrap',
      //   overflow: 'hidden',
      //   textOverflow: 'ellipsis'
      width:'80%'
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
      // alignItems: 'center',
      justifyContent: 'center',
      padding: 10,
      borderRadius: 10,
    },
    rowLine: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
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
    rowStyle: {flexDirection: 'row', alignItems: 'center'},
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 10,
    },
    roundView: {
      backgroundColor: theme.GREY_PRIMARY,
      height: 24,
      width: 24,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    separator: {borderBottomWidth: 1, borderColor: GRAY_BLACK},
    bottomView: {
      // position: 'absolute',
      position:'relative',
      bottom: 0,
      right: 0,
      left: 0,
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderTopLeftRadius: 18,
      borderTopRightRadius: 18,
      padding: 10,
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
    },
    columView: {
      flex: 0.5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    popoverStyle: {
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 12,
      width: 117,
      height: 100,
    },

  });
