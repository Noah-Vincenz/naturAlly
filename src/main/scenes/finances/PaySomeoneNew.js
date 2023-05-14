import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import React, {useState} from 'react';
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
  GRAY_BLACK,
  GREY_DARK_EXTRA,
  GREY_EXTRA_DARK_1,
  GREY_MEDIUM,
  WHITE_DARK,
} from '../../resources/styles/colours';
import {useTranslation} from 'react-i18next';
import Inputfield from '../components/Inputfield';
import Popover, {PopoverMode} from 'react-native-popover-view';
import {Icon} from 'react-native-elements';
import Toast from 'react-native-toast-message';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
import {saveRecipientData} from '../../state/finance/action-creator';

export default function PaySomeoneNew({navigation, route}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const IBAN = 'IBAN';
  const ACCOUNT_NUMBER = 'ACCOUNT NUMBER';
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [currency, setCurrency] = useState('');
  const [ukSortCode, setUkSortCode] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [iban, setIban] = useState('');
  const [bic, setBIC] = useState('');
  const [paymentType, setPaymentType] = useState(ACCOUNT_NUMBER);
  const [toggle, setToggle] = useState(false);
  const dispatch = useDispatch();
  const recipientData = useSelector(
    state => state.financeReducer.recipientData,
  );
  const currencyData = ['GBP', 'EUR', 'CHF', 'DKK'];
  const fromAccountInfo = route.params ? route.params.fromAccountInfo : {};


  const [selectedValue, setSelectedValue] = useState('');

  const onContinue = () => {
    const pattern = /^[0-9]{6}$/;
    const patternAccount = /^[0-9]{8}$/
    if (!firstName) {
      Toast.show({
        type: 'customToast',
        text1: 'First name cannot be empty',
      });
      return false;
    } else if (!lastName) {
      Toast.show({
        type: 'customToast',
        text1: 'Last name cannot be empty',
      });
      return false;
    } else if (!currency) {
      Toast.show({
        type: 'customToast',
        text1: 'Currency cannot be empty',
      });
      return false;
    } else if (!ukSortCode && paymentType == ACCOUNT_NUMBER) {
      Toast.show({
        type: 'customToast',
        text1: 'UK sort code cannot be empty',
      });
      return false;
    }
      else if (!pattern.test(ukSortCode)){
        Toast.show({
          type: 'customToast',
          text1: 'UK sort code cannot be greater or less than 6 digit',
        });
        return false;
      }    
    else if (!accountNumber && paymentType == ACCOUNT_NUMBER) {
      Toast.show({
        type: 'customToast',
        text1: 'Account number cannot be empty',
      });
      return false;
    }
     else if (!patternAccount.test(accountNumber)){
      Toast.show({
        type: 'customToast',
        text1: 'Account number cannot be greater or less than 8 digit',
      });
      return false;
     }
    else if (!iban && paymentType == IBAN && paymentType == IBAN) {
      Toast.show({
        type: 'customToast',
        text1: 'Iban number cannot be empty',
      });
      return false;
    } else {
      let finalRecipientData;
      const newRecipient = {
        recipientName: `${firstName} ${lastName}`,
        currencyType: currency,
        accountIdentifications:
          paymentType == ACCOUNT_NUMBER
            ? [
                {
                  identification: accountNumber,
                  type: 'ACCOUNT_NUMBER',
                },
                {
                  identification: ukSortCode,
                  type: 'SORT_CODE',
                },
              ]
            : [
                {identification: iban, type: 'IBAN'},
                {identification: bic, type: 'BIC'},
              ],
      };
      if (recipientData && recipientData.length == 0) {
        finalRecipientData = [newRecipient];
      } else {
        let tempData = []; // Make a new array
        tempData = [...recipientData]; // Copy elements if array is not null
        tempData.push(newRecipient);
        finalRecipientData = tempData;
      }
      dispatch(
        saveRecipientData(finalRecipientData, result => {
          if (result) {
            navigation.navigate('Select Recipient', {
              fromAccountInfo: fromAccountInfo,
            });
          }
        }),
      );
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Inputfield
        style={styles.inputStyle}
        onChangeText={text => setFirstName(text)}
        value={firstName}
        labelText="First Name"
        autoCapitalize="none"
        borderColorProp={theme.GREEN_MERCURY}
      />
      <Inputfield
        style={styles.inputStyle}
        onChangeText={text => setLastName(text)}
        value={lastName}
        labelText="Last Name"
        autoCapitalize="none"
        borderColorProp={theme.GREEN_MERCURY}
      />
      
      <View style={styles.mainContainer}>
        <TouchableOpacity
          onPress={() => setPaymentType(IBAN)}
          style={[
            styles.rowContainer,
            paymentType == IBAN ? styles.selectedGreen : {},
          ]}>
          <Text style={styles.label}>{'IBAN'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setPaymentType(ACCOUNT_NUMBER)}
          style={[
            styles.rowContainer,
            paymentType == ACCOUNT_NUMBER ? styles.selectedGreen : {},
          ]}>
          <Text style={styles.label}>{'ACCOUNT NUMBER'}</Text>
        </TouchableOpacity>
      </View>


  <View   style={[
    styles.rowStyle,
                  styles.separator,
                  {
                    borderColor: currency
                      ? theme.GREEN_MERCURY
                      : theme.TERTIARY_TEXT_COLOR,
                  },
                ]}>
  <Popover
   popoverStyle={styles.popoverStyle}
      from={
        <TouchableOpacity  style={styles.textRow}>
          <Text
                  style={[
                    styles.labelGreyText,
                    {
                      color: currency
                        ? theme.GREEN_MERCURY
                        : theme.TERTIARY_TEXT_COLOR,
                    },
                  ]}>
                  {currency ? currency : 'Currency'}
                </Text>
          {/* <Text>Press here to open popover!</Text> */}
          <Icon
                  name={!toggle ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
                  color={WHITE_DARK}
                  size={25}
                />
        </TouchableOpacity>    
      }>
     
      {currencyData.map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setCurrency(item);
                  // setToggle(false);
                }}
                style={[
                  styles.columView,
                  currency == item ? {backgroundColor: theme.GREY_PRIMARY} : {},
                ]}>
                <Text style={[styles.labelText, {marginLeft: wp('5%')}]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
    </Popover>
</View>


      {/* <View style={styles.rowStyle}>
        <Popover
           isVisible={toggle}
          popoverStyle={styles.popoverStyle}
          onRequestClose={() => setToggle(false)}
          from={
            <View>
              <TouchableOpacity
                onPress={() => setToggle(true)}
                style={styles.textRow}>
                <Text
                  style={[
                    styles.labelGreyText,
                    {
                      color: currency
                        ? theme.GREEN_MERCURY
                        : theme.TERTIARY_TEXT_COLOR,
                    },
                  ]}>
                  {currency ? currency : 'Currency'}
                </Text>
                <Icon
                  name={!toggle ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
                  color={WHITE_DARK}
                  size={25}
                />
              </TouchableOpacity>
              <View
                style={[
                  styles.separator,
                  {
                    borderColor: currency
                      ? theme.GREEN_MERCURY
                      : theme.TERTIARY_TEXT_COLOR,
                  },
                ]}
              />
            </View>
          }>
          {currencyData.map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setCurrency(item);
                  setToggle(false);
                }}
                style={[
                  styles.columView,
                  currency == item ? {backgroundColor: theme.GREY_PRIMARY} : {},
                ]}>
                <Text style={[styles.labelText, {marginLeft: wp('5%')}]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </Popover>
      </View> */}


      {paymentType == ACCOUNT_NUMBER ? (
        <View>
          <Inputfield
            style={styles.inputStyle}
            onChangeText={text => setUkSortCode(text)}
            value={ukSortCode}
            type="number"
            labelText="UK Sort code"
            autoCapitalize="none"
            borderColorProp={theme.GREEN_MERCURY}
            keyboardType='numeric'
          />
          <Inputfield
            style={styles.inputStyle}
            onChangeText={text => setAccountNumber(text)}
            value={accountNumber}
            labelText="Account Number"
            autoCapitalize="none"
            borderColorProp={theme.GREEN_MERCURY}
            keyboardType='numeric'
          />
        </View>
      ) : (
        <View>
          <Inputfield
            style={styles.inputStyle}
            onChangeText={text => setIban(text)}
            value={iban}
            labelText="IBAN"
            autoCapitalize="none"
            borderColorProp={theme.GREEN_MERCURY}
          />
          <Inputfield
            style={styles.inputStyle}
            onChangeText={text => setBIC(text)}
            value={bic}
            labelText="BIC"
            autoCapitalize="none"
            borderColorProp={theme.GREEN_MERCURY}
          />
        </View>
      )}

      <TouchableOpacity
        style={[styles.buttonView]}
        onPress={() => onContinue()}>
        <Text style={[styles.label, styles.upperCase]}>{'Continue'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {flex: 0, alignItems: 'center'},
    mainContainer: {
      flexDirection: 'row',
      marginTop: hp('3%'),
      backgroundColor: '#434343',
      borderRadius: 1,
      borderColor: GREY_EXTRA_DARK_1,
      borderRadius: 20,
      height: hp('5%'),
      width: wp('90%'),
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
    labelGreyText: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.TERTIARY_TEXT_COLOR,
    },
    rowContainer: {
      flex: 0.5,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 20,
    },
    upperCase: {
      textTransform: 'uppercase',
    },
    inputStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.GREEN_MERCURY,
      color: theme.GREEN_MERCURY,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      width: wp('90%'),
      fontSize: FONT_SIZE_SMALL_16,
    },
    selectedGreen: {
      backgroundColor: theme.GREEN_MERCURY,
      borderWidth: 1,
      borderColor: theme.PRIMARY_TEXT_COLOR,
    },
    rowStyle: {
      flexDirection: 'row',
      width: wp('90%'),
      marginTop: hp('2.5%'),
    },
    columView: {
      flex: 1,
      justifyContent: 'center',
    },
    separator: {borderBottomWidth: 1, marginTop: 13},
    textRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: wp('90%'),
    },
    popoverStyle: {
      backgroundColor: GREY_EXTRA_DARK_1,
      borderRadius: 12,
      width: wp('90%'),
      minHeight: hp('20%'),
    },
    // buttonView: {
    //   height: hp('6%'),
    //   backgroundColor: theme.GREEN_MERCURY,
    //   alignItems: 'center',
    //   justifyContent: 'center',
    //   borderRadius: 10,
    //   width: '90%',
    //   position: 'absolute',
    //   bottom: 10,
    // },
    buttonView: {
      height: hp('6%'),
      backgroundColor: theme.GREEN_MERCURY,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 10,
      width: '90%',
      position: 'relative',
      bottom: 1,
      marginTop:20,
    
      
    },







    
    // picker: {
    //   width: 300,
    //   height: 50,
    //   backgroundColor: 'red',
    //   // borderWidth: 1,
    //   // borderColor: 'black',
    //   // borderRadius: 8,
    //   color:'black'
    // },
    // container: {
    //   flex: 1,
    //   justifyContent: 'center',
    //   alignItems: 'center',
    // },
  });
