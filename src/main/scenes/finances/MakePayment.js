import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
  Linking,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {Icon} from 'react-native-elements';
import {FONT_SIZE_SMALL} from 'resources/styles/typography';
import {getImageSourcePath, getLogoSourcePath} from '../../util/AccountUtils';
import {
  GREY_DARK,
  GREY_MEDIUM,
  GREY_EXTRA_LIGHT,
  GREY_EXTRA_DARK,
  WHITE_DARK,
  GREY_EXTRA_DARK_1,
  GREY_DARK_EXTRA,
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
import Inputfield from '../components/Inputfield';
import CalendarPicker from 'react-native-calendar-picker';
import moment from 'moment';
import {RadioButtonWithText} from 'src/model/RadioButtons.js';
import Toast from 'react-native-toast-message';
import {SingleButtonAlertModalOKLarge} from '../../util/AlertModal';
import {paymentAuthAction} from '../../state/finance/action-creator';
import {MakePaymentAuth} from '../../state/auth/action-creator';
import axios from 'axios'
import Base64 from "base-64";

const getValueTextInputChange = numberAsText => {
  // let numberWithoutCommas = numberAsText
  //   .replaceAll(',', '')
  //   .replaceAll('.', '');
  let numberWithoutCommas = numberAsText.split(',').join('');
  return formatAmount(numberWithoutCommas); // using Number() to remove leading zeros
};
export default function MakePayment({route, navigation}) {
  const {fromAccount} = route.params;
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [frequency, setFrequency] = useState('');
  const [toggle, setToggle] = useState(false);
  const [xyz, setXyz] = useState({})
  const frequencyData = ['Daily', 'Weekly', 'Bi-weekly', 'Monthly', 'Annually'];
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showCalender, setShowCalender] = useState(false);
  const [dateTextColor, setDateTextColor] = useState(false);
  const [iconColor, setIconColor] = useState(false);
  const [transferType, setTransferType] = useState('One Off Payment');
  const scrollViewRef = useRef();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const dispatch = useDispatch();

  const [transferTypeList, setTransferTypeList] = useState([
    { id: 1, name: 'One Off Payment', selected: true },
    { id: 2, name: 'Standing Order', selected: false },
  ]);
  
  const fromAccountData = useSelector(
    state => state.financeReducer.fromAccountData,
  );
  const loginUserData = useSelector(state => state.authReducer.loginUserData);

  useEffect(() => {
    console.log('@hello+++', fromAccountData)
    console.log('@hello)))', fromAccount)
  })

  // if (Object.keys(xyz).length === 0) {
  //   xyz = fromAccountData;
  // }
  const onAuthorize = async(e) => {
   
    if (!amount) {
      Toast.show({
        type: 'customToast',
        text1: 'Amount cannot be empty',
      });
      return false;
    } else if (!reference) {
      Toast.show({
        type: 'customToast',
        text1: 'Reference cannot be empty',
      });
      return false;
    }

    else if(transferType !== 'One Off Payment'){
       if (!frequency) {
        Toast.show({
          type: 'customToast',
          text1: 'Frequency cannot be empty',
        });
        return false;
      } else if (!selectedDate) {
        Toast.show({
          type: 'customToast',
          text1: 'Date of first payment cannot be empty',
        });
        return false;
      } 
      else {
        function randomStr(len, arr) {
          var ans = '';
          for (var i = len; i > 0; i--) {
              ans +=
              arr[Math.floor(Math.random() * arr.length)];
          }
          return ans;
      }
  
      function randomUserId(len, arr) {
        var UserId = '';
        for (var i = len; i > 0; i--) {
            UserId +=
            arr[Math.floor(Math.random() * arr.length)];
        }
        return UserId;
    }
      
        const appUserId = loginUserData &&
            loginUserData.mercurySection &&
            loginUserData.mercurySection.yapilyApplicationUserUuid
            ? loginUserData.mercurySection.yapilyApplicationUserUuid
            : '';
            
        const params = {
              "applicationUserId": randomUserId(36,'12345abcde'),
              "institutionId": "modelo-sandbox",
              "callback": "https://demo.yapily.com/callback/",
              "paymentRequest": {
                  "paymentIdempotencyId": randomStr(35, '12345abcde'),
                  "amount": {
                      "amount": amount,
                      "currency": "GBP"
                  },
                  "reference": reference,
                  "type": "DOMESTIC_PAYMENT",
                  "payee": {
                      "name": fromAccount.recipientName,
                      "address": {
                          "country": "GB"
                      },
                      
                      "accountIdentifications": fromAccount.accountIdentifications
                  },
                  
              }
          }   
        try {
          console.log("params", params)
       
        const tok = 'e2c8a31d-9a89-4063-a59e-c94d3c42f5a1:xA51bHn2Qil1ydKiOpXkwuKRvuFd2qtx';
        const hash = Base64.encode(tok);
        const Basic = 'Basic ' + hash;
      
          const res = await axios.post(`https://api.yapily.com/payment-auth-requests?raw=true`, params, 
          {headers : { 'Authorization' : Basic }})
          console.log("resrpdata-",res.data)
          if (res && res.data) {
            // setIsModalVisible(true);  
             Linking.canOpenURL(res.data.data.authorisationUrl).then(
              supported => {
                console.log("supported", supported)
                if (supported) {
                  console.log("auth URL")
                  Linking.openURL(res.data.data.authorisationUrl);
                  setIsModalVisible(true);
               
                } else {
                  Toast.show({
                    type: 'customToast',
                    text1: `Something Went wrong to open URI: ${res.data.data.authorisationUrl}`,
                  });
                }
              },
            );
          } 
          else {
            Toast.show({
              type: 'customToast',
              text1: result ? result.message : 'something went wrong finance',
            });
          }
  
  
        } catch (e) {
          alert(e)
         
  
        }
      }
      
    } 
    
    // else if (!frequency) {
    //   Toast.show({
    //     type: 'customToast',
    //     text1: 'Frequency cannot be empty',
    //   });
    //   return false;
    // } else if (!selectedDate) {
    //   Toast.show({
    //     type: 'customToast',
    //     text1: 'Date of first payment cannot be empty',
    //   });
    //   return false;
    // } 
    
    
    else {
      function randomStr(len, arr) {
        var ans = '';
        for (var i = len; i > 0; i--) {
            ans +=
            arr[Math.floor(Math.random() * arr.length)];
        }
        return ans;
    }

    function randomUserId(len, arr) {
      var UserId = '';
      for (var i = len; i > 0; i--) {
          UserId +=
          arr[Math.floor(Math.random() * arr.length)];
      }
      return UserId;
  }
    
      const appUserId = loginUserData &&
          loginUserData.mercurySection &&
          loginUserData.mercurySection.yapilyApplicationUserUuid
          ? loginUserData.mercurySection.yapilyApplicationUserUuid
          : '';
          
      const params = {
            "applicationUserId": randomUserId(36,'12345abcde'),
            "institutionId": "modelo-sandbox",
            "callback": "https://demo.yapily.com/callback/",
            "paymentRequest": {
                "paymentIdempotencyId": randomStr(35, '12345abcde'),
                "amount": {
                    "amount": amount,
                    "currency": "GBP"
                },
                "reference": reference,
                "type": "DOMESTIC_PAYMENT",
                "payee": {
                    "name": fromAccount.recipientName,
                    "address": {
                        "country": "GB"
                    },
                    
                    "accountIdentifications": fromAccount.accountIdentifications
                },
                
            }
        }   
      try {
        console.log("params", params)
     
      const tok = 'e2c8a31d-9a89-4063-a59e-c94d3c42f5a1:xA51bHn2Qil1ydKiOpXkwuKRvuFd2qtx';
      const hash = Base64.encode(tok);
      const Basic = 'Basic ' + hash;
    
        const res = await axios.post(`https://api.yapily.com/payment-auth-requests?raw=true`, params, 
        {headers : { 'Authorization' : Basic }})
        console.log("resrpdata-",res.data)
        if (res && res.data) {
          // setIsModalVisible(true);  
           Linking.canOpenURL(res.data.data.authorisationUrl).then(
            supported => {
              console.log("supported", supported)
              if (supported) {
                console.log("auth URL")
                Linking.openURL(res.data.data.authorisationUrl);
                setIsModalVisible(true);
             
              } else {
                Toast.show({
                  type: 'customToast',
                  text1: `Something Went wrong to open URI: ${res.data.data.authorisationUrl}`,
                });
              }
            },
          );
        } 
        else {
          Toast.show({
            type: 'customToast',
            text1: result ? result.message : 'something went wrong finance',
          });
        }


      } catch (e) {
        alert(e)
       

      }
    }
  }
 

  const onRadioBtnClick = item => {
    // if (item.name != 'Standing Order') {
    // disable standing orders for Banks API
    let updatedState = transferTypeList.map(it =>
      it.id === item.id ? {...it, selected: true} : {...it, selected: false},
    );
    setTransferType(item.name);
    setTransferTypeList(updatedState);
    // }
  };

  const handlePressCalender = () => {
    setShowCalender(true);
    setDateTextColor(true);
    setIconColor(true);
  };

  const onDateChange = date => {
    const formattedDate = moment(date).format('DD/MM/YYYY');
    setSelectedDate(formattedDate);
    setSelectedStartDate(date);
    setShowCalender(false);
  };

  return (
    <ScrollView
      testID="@MakePaymentScreen"
      ref={scrollViewRef}
      contentContainerStyle={styles.container}
      onContentSizeChange={() =>
        scrollViewRef.current.scrollToEnd({animated: true})
      }>
      {isModalVisible && (
        <SingleButtonAlertModalOKLarge
          modalText={'Your payment has been successfully executed.'}
          modalAlertEnabled={isModalVisible}
          setModalAlertEnabled={setIsModalVisible}
          isFromMercury
          navigation={navigation}
          screenName={'FinanceTabNavStack'}
        />
      )}
      <View style={{ marginHorizontal: 5 }}>
        <View style={[styles.block, {paddingBottom: 10, paddingTop: 5}]}>
          <View style={styles.rowContainer}>
            <View style={{flex: 0.2, marginHorizontal: 5}}>
              <Image
                testID="@Image"
                resizeMode="contain"
                source={{ uri: fromAccountData.bankLogo }}
                style={styles.mainContainer}
              />
            </View>
            <View style={{flex: 0.8}} testID="@MakePayment">
              <Text style={styles.label}>{fromAccountData.bankName}</Text>
              <Text style={[styles.labelText, {marginTop: hp('1%')}]}>
                {`${fromAccountData.accountType} ACCOUNT`}
              </Text>
              <Text style={[styles.labelText, {marginTop: hp('1%')}]}>
                {fromAccountData.balance
                  ? `${formatAmount(fromAccountData.balance)} €`
                  : 0 + '€'}
              </Text>
            </View>
          </View>

          <View style={{marginHorizontal: 15}}>
            {fromAccountData &&
              fromAccountData.accountIdentifications &&
              fromAccountData.accountIdentifications.map((item, index) => {
                return (
                  <View key={index.toString()}>
                    <Text style={styles.label}>
                      {item.type.replace(/_/g, ' ')}
                      <Text style={styles.labelText}>
                        {'- ' + item.identification}
                      </Text>
                    </Text>
                  </View>
                );
              })}
          </View>
        </View>

        <View style={[styles.block, styles.space]}>
          <Text style={[styles.label, {}]}>{fromAccount.recipientName}</Text>
          {fromAccount.accountIdentifications &&
            fromAccount.accountIdentifications.map((item, index) => {
              return (
                <View key={index.toString()}>
                  <Text style={styles.label}>
                    {item.type.replace(/_/g, ' ')}
                    <Text style={styles.labelText}>
                      {'- ' + item.identification}
                    </Text>
                  </Text>
                </View>
              );
            })}
        </View>

        <View style={{alignItems: 'center'}} testID="@Input">
          <Inputfield
            style={styles.inputStyle}
            onChangeText={text => setAmount(text.toString())}
            value={amount ? getValueTextInputChange(amount.toString()) : ''}
            labelText="Amount"
            autoCapitalize="none"
            borderColorProp={theme.GREEN_MERCURY}
            keyboardType={'numeric'}
          />
          <Inputfield
            style={styles.inputStyle}
            onChangeText={text => setReference(text)}
            value={reference}
            labelText="Reference"
            autoCapitalize="none"
            borderColorProp={theme.GREEN_MERCURY}
          />
        </View>

        

        <View style={{marginTop: hp('3%')}}>
          {transferTypeList.map(item => (
            <RadioButtonWithText
              onPress={() => onRadioBtnClick(item)}
              selected={item.selected}
              unSelectedTextColor
              key={item.id}>
              {item.name}
            </RadioButtonWithText>
          ))}
        </View>
        
{
  transferType==="Standing Order" &&
  <>
        <View 
        
        style={[
          styles.rowStyle,
          styles.separator,
          {
            borderColor: frequency
              ? theme.GREEN_MERCURY
              : theme.TERTIARY_TEXT_COLOR,
          },
        ]}>
        <Popover
         popoverStyle={styles.popoverStyle}
      from={(
        <TouchableOpacity  style={styles.textRow}>
          
          <Text
                    style={[
                      styles.labelGreyText,
                      {
                        color: frequency
                          ? theme.GREEN_MERCURY
                          : theme.TERTIARY_TEXT_COLOR,
                      },
                    ]}>
                    {frequency ? frequency : 'Frequency'}
                  </Text>
                  <Icon
                    name={!toggle ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
                    color={WHITE_DARK}
                    size={25}
                  />
        </TouchableOpacity>
      )}>
       {frequencyData.map((item, index) => {
              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    setFrequency(item);
                    setToggle(false);
                  }}
                  style={[
                    styles.columView,
                    frequency == item
                      ? { backgroundColor: theme.GREY_PRIMARY }
                      : {},
                  ]}>
                  <Text style={[styles.labelText, { marginLeft: wp('5%') }]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
    </Popover>
        </View>

        <View style={styles.calenderInputContainer}>
          {selectedDate && (
            <Text style={styles.inputParagraphText}>
              {'Date of first payment'}
            </Text>
          )}
          <TouchableOpacity
            onPress={handlePressCalender}
            style={[
              styles.calenderInputContainer1,
              dateTextColor
                ? {borderColor: theme.GREEN_MERCURY}
                : {borderColor: theme.PRIMARY_BORDER_COLOR},
            ]}>
            <View style={{justifyContent: 'center'}}>
              <Text
                style={{
                  color: dateTextColor
                    ? theme.GREEN_MERCURY
                    : theme.PRIMARY_BORDER_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                  fontSize: FONT_SIZE_EXTRA_SMALL,
                }}>
                {selectedDate ? selectedDate : 'Date of first payment'}
              </Text>
            </View>
            <View
              style={{
                justifyContent: 'center',
                paddingBottom: Platform.OS === 'ios' ? hp('0.5%') : 0,
              }}>
              <Image
                source={
                  iconColor
                    ? require('resources/img/date-active-green.png')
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
       
        <Text style={[styles.labelGreyText, {marginTop: 5, marginLeft: 5}]}>
          {'Please enter your first payment date here.'}
        </Text>
        {showCalender ? (
          <View style={styles.calenderContainer}>
            <CalendarPicker
              onDateChange={onDateChange}
              selectedDayColor={theme.GREEN_MERCURY}
              selectedDayTextColor={theme.PRIMARY_TEXT_COLOR}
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
                  source={require('resources/img/left-arrow-green.png')}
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
                  source={require('resources/img/right-arrow-green.png')}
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
         </>
}


      </View>

      <TouchableOpacity
        style={[styles.buttonView]}
        onPress={() => onAuthorize()}>
        <Text style={[styles.label, styles.upperCase]}>{'Authorize'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      alignItems: 'center',
    },
    mainContainer: {
      width: wp('12%'),
      height: wp('12%'),
      borderRadius: wp('6%'),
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
    rowContainer: {
      flexDirection: 'row',
      // alignItems: 'center',
      justifyContent: 'center',
      padding: 10,
      borderRadius: 10,
    },
    upperCase: {
      textTransform: 'uppercase',
    },
    rowStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.GREEN_MERCURY,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: hp('2.5%'),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 10,
    },
    separator: { borderBottomWidth: 1, borderColor: GRAY_BLACK },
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
      flex:0
      
    },
    columView: {
      flex: 1,
      //   alignItems: 'center',
      justifyContent: 'center',
    },
    space: {padding: 10, marginVertical: hp('0.5%')},
    inputStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.GREEN_MERCURY,
      color: theme.GREEN_MERCURY,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      width: wp('95%'),
      fontSize: FONT_SIZE_SMALL_16,
    },
    textRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: wp('95%'),
    },
    popoverStyle: {
      backgroundColor: GREY_EXTRA_DARK_1,
      borderRadius: 12,
      width: wp('100%'),
      minHeight: hp('20%'),
    },
    labelGreyText: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.TERTIARY_TEXT_COLOR,
    },
    calenderInputContainer: {
      width: wp('95%'),
      alignSelf: 'center',
      marginTop: hp('3%'),
     
    },
    inputParagraphText: {
      color: theme.SECONDARY_TEXT_COLOR,
      opacity: 0.6,
      fontSize: FONT_SIZE_EXTRA_SMALL,
    },
    calenderInputContainer1: {
      borderBottomWidth: 0.6,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingRight: wp('2%'),
      height: Platform.OS === 'ios' ? hp('3%') : hp('5%'),
    },
    calenderContainer: {
      width: wp('92%'),
      paddingBottom: 10,
      paddingTop: 10,
      alignSelf: 'center',
      backgroundColor: GREY_EXTRA_DARK_1,
      borderWidth: 2,
      marginBottom: 100,
      //borderColor:theme.PRIMARY_BORDER_COLOR
    },
  });
