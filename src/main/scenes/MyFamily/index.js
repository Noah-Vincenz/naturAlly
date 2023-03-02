import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  Image,
  Platform,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import {getStyles} from './style';
import {useDispatch, useSelector} from 'react-redux';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL,
} from '../../resources/styles/typography';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import Button from '../components/Button';
import {useTranslation} from 'react-i18next';
import Inputfield from '../components/Inputfield';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import CalendarPicker from 'react-native-calendar-picker';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
import {updateUser} from '../../state/auth/action-creator';
import {myFamilyProfileDetailsAction} from '../../state/home/action-creator';
import Toast from 'react-native-toast-message';

// let setIndex;
let setParentIndex = 0;
export default function MyFamily({navigation, route}) {
  // const {navigationData} = route.params
  const theme = useSelector(state => state.ThemeReducer.theme);
  const themeColor = useSelector(state => state.ThemeReducer.color);
  const styles = getStyles(theme, themeColor);
  const [partner, setPartner] = useState('');
  const [setIndex, setNewIndex] = useState();
  const [partnerDob, setPartnerDob] = useState('');
  const [children, setChildren] = useState('');
  const [childrenDob, setChildrenDob] = useState('');
  const {t} = useTranslation();
  const data = {
    partner: {name: '', dateOfBirth: ''},
    children: [{name: '', dateOfBirth: ''}],
  };
  const [familyData, setFamilyData] = useState(data);

  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  // const [showCalender, setShowCalender] = useState(false);
  const [dateTextColor, setDateTextColor] = useState(false);
  const [iconColor, setIconColor] = useState(false);

  const [selectedChildStartDate, setSelectedChildStartDate] = useState(null);
  const [selectedChildDate, setSelectedChildDate] = useState(null);
  const [showChildCalender, setShowChildCalender] = useState(false);
  const [dateChildTextColor, setDateChildTextColor] = useState(false);
  const [iconChildColor, setChildIconColor] = useState(false);
  const [childdata, setChildData] = useState([]);

  const dispatch = useDispatch();

  const handleSubmit = () => {
    console.log("Length isssdjkfljsdkfj",);
    const params = {
        // myFamily: familyData,

    //   myFamily: {
    //     partner: {
    //         name: familyData.partner.name,
    //         dateOfBirth: familyData.partner.dateOfBirth
    //     },
    //     children: [
    //         {
    //             name: familyData.children.name,
    //             dateOfBirth: familyData.children.dateOfBirth
    //         },
    //         {
    //             name: familyData.children.name,
    //             dateOfBirth: familyData.children.dateOfBirth
    //         }
    //     ]
    // }

 

    myFamily: {
      partner: {
                name: familyData.partner.name,
                dateOfBirth: familyData.partner.dateOfBirth
            },
            children: familyData.children[0].name.length == 0 ? [] : familyData.children
            
            // [
            //     // {
            //     //     "name": "child1",
            //     //     "dateOfBirth": "2022-10-04T06:43:50.525+00:00"
            //     // },
            //     // {
            //     //     "name": "child2",
            //     //     "dateOfBirth": "2022-10-04"
            //     // }
            // ]
        }
    
    };
   
      
    console.log("kjcsdckwgcbawuiabcbwcwg",familyData)
    console.log("params-1", params)
    dispatch(
      myFamilyProfileDetailsAction(params, result => {
        Toast.show({
          type: 'customToast',
          text1: result.message
            ? result.message.toString()
            : 'Something Went wrong---',
        });
        if (result.type !== 'error') {
          updateUserData();
        }
      }),
    );
    
  };

  const updateUserData = () => {
    getAsyncStorage('User_data').then(userTokenFromStorage => {
      if (userTokenFromStorage != null && userTokenFromStorage != undefined) {
        const setData = {
          ...userTokenFromStorage,
          profileCompleted: true,
        };
        setAsyncStorage('User_data', setData).then(data => {
          dispatch(updateUser(setData));
        });
      }
    });
  };

  const listHeaderComponent = () => {
    return (
      <View>
        <Text style={styles.colorSelectionText}>
          {t('MyFamily.MyFamilyLabel')}
        </Text>
      </View>
    );
  };

  const handlePressCalender = () => {
    setShowChildCalender(true);
    setDateTextColor(true);
    setIconColor(true);
    setDateChildTextColor(false);
    setChildIconColor(false);
  };

  const onDateChildChange = date => {
    let tempData = {...familyData};
    const formattedDate = moment(date).format('YYYY-MM-DD');

    const start_date = moment();
    setSelectedDate(formattedDate);
    const Dob = start_date.diff(date, 'years')
    if (Dob >= 1) {

      if (dateTextColor) {
        tempData.partner.dateOfBirth = formattedDate;
        setFamilyData(tempData);
      } else {
        let itemCopy = {
          ...tempData.children[setIndex],
        };
        itemCopy.dateOfBirth = formattedDate;
        tempData.children[setIndex] = itemCopy;
      }
      setFamilyData(tempData);
      setSelectedChildDate(formattedDate);
      setSelectedChildStartDate(date);
      setShowChildCalender(false);
    }


    else {
      alert("Sorry your selected age does not meet minimum age requirement.")
    }


  }

  //   if (dateTextColor) {
  //     tempData.partner.dateOfBirth = formattedDate;
  //     setFamilyData(tempData);
  //   } else {
  //     let itemCopy = {
  //       ...tempData.children[setIndex],
  //     };
  //     itemCopy.dateOfBirth = formattedDate;
  //     tempData.children[setIndex] = itemCopy;
  //   }
  //   setFamilyData(tempData);
  //   setSelectedChildDate(formattedDate);
  //   setSelectedChildStartDate(date);
  //   setShowChildCalender(false);
  // };

  const handleChildPressCalender = index => {
    setNewIndex(index);
    setShowChildCalender(true);
    setDateChildTextColor(true);
    setChildIconColor(true);
    setDateTextColor(false);
    setIconColor(false);

  };

  const setPartnerName = (val, index) => {
    let tempData = {...familyData};
    tempData.partner.name = val;
    setFamilyData(tempData);
  };

  const renderItem = ({item, index}) => {
    return (
      <View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Inputfield
            testID="@PartnerInput"
            style={styles.inputStyle}
            onChangeText={val => {
              setPartnerName(val, index);
            }}
            value={familyData.partner.name}
            labelText={t('MyFamily.Partner')}
            autoCapitalize="none"
          />
          <View>
            <View
              style={[
                styles.calenderInputContainer,
                {marginTop: selectedDate ? hp('1.5%') : hp('4%')},
              ]}>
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
                    ? {borderColor: themeColor}
                    : {borderColor: theme.PRIMARY_BORDER_COLOR},
                ]}>
                <View style={{justifyContent: 'center'}}>
                  <Text
                    style={{
                      color: dateTextColor
                        ? themeColor
                        : theme.PRIMARY_BORDER_COLOR,
                      fontFamily: FONT_FAMILY_NETTO_PRO,
                      fontSize: FONT_SIZE_EXTRA_SMALL,
                    }}>
                    {familyData.partner.dateOfBirth
                      ? familyData.partner.dateOfBirth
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
          </View>
        </View>

        <FlatList
          data={familyData.children}
          keyExtractor={(item, index) => `list-item-${index}`}
          renderItem={renderChildren}
        />
      </View>
    );
  };

  const openChildCalendar = () => {

    if (showChildCalender) {
      return (
        <View style={styles.calenderContainer}>
          <CalendarPicker


            onDateChange={date => onDateChildChange(date)}
            selectedDayColor={themeColor}
            selectedDayTextColor={
              themeColor == theme.YELLOW_VENUS
                ? theme.TEXT_COLOR_FOR_YELLOW_BUTTON
                : theme.WHITE_DARK
            }
            todayBackgroundColor={'transparent'}
            selectedStartDate={selectedChildStartDate}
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
      );
    } else {
      return null;
    }
  };

  const setInputValue = (val, index) => {
    let tempData = {...familyData};
    let itemCopy = {
      ...tempData.children[index],
    };
    itemCopy.name = val;
    tempData.children[index] = itemCopy;
    setFamilyData(tempData);
  };

  const renderChildren = ({item, index}) => {
    return (
      <View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Inputfield
            testID="@ChildInput"
            style={styles.inputStyle}
            value={item.name}
            onChangeText={val => {
              setInputValue(val, index);
            }}
            labelText={t('MyFamily.Children')}
            autoCapitalize="none"
          />
          <View>
            <View
              style={[
                styles.calenderInputContainer,
                {
                  marginTop:
                    index == setIndex && selectedChildDate
                      ? hp('2%')
                      : hp('4%'),
                },
              ]}>
              {index == setIndex && selectedChildDate && (
                <Text style={styles.inputParagraphText}>
                  {t('ColorSelection.DobPlaceholder')}
                </Text>
              )}
              <TouchableOpacity
                onPress={() => handleChildPressCalender(index)}
                style={[
                  styles.calenderInputContainer1,
                  index == setIndex && dateChildTextColor
                    ? {borderColor: themeColor}
                    : {borderColor: theme.PRIMARY_BORDER_COLOR},
                ]}>
                <View style={{justifyContent: 'center'}}>
                  <Text
                    style={{
                      color:
                        index == setIndex && dateChildTextColor
                          ? themeColor
                          : theme.PRIMARY_BORDER_COLOR,
                      fontFamily: FONT_FAMILY_NETTO_PRO,
                      fontSize: FONT_SIZE_EXTRA_SMALL,
                    }}>
                    {item.dateOfBirth
                      ? item.dateOfBirth
                      : t('ColorSelection.DobPlaceholder')}
                  </Text>
                </View>
                <View
                  style={{
                    justifyContent: 'center',
                    paddingBottom: Platform.OS === 'ios' ? hp('0.5%') : 0,
                  }}>
                  <Image
                    source={
                      index == setIndex && iconChildColor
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
          </View>
        </View>
      </View>
    );
  };

  const addAnotherChild = () => {
    let data = {...familyData};
    data.children.push({name: '', dateOfBirth: ''});

    setFamilyData(data);
  };

  const listFooterComponent = () => {
    return (
      <View testID="@Footer">
        {openChildCalendar()}

        <View style={styles.buttonContainer} testID="@Button">
          <Button
            backgroundColor={theme.TERTIARY_TEXT_COLOR}
            btnTitle={`+ ${t('MyFamily.AddAnother').toUpperCase()}`}
            navigation={navigation}
            onPressData={() => addAnotherChild()}
            btnTextColor={
              themeColor == theme.YELLOW_VENUS
                ? theme.TEXT_COLOR_FOR_YELLOW_BUTTON
                : theme.WHITE_DARK
            }
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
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
    );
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

  return (
    <SafeAreaView style={styles.safeArea} testID="@MyFamilyScreen">
      <View style={styles.headerContainer}>
        <FlatList
          testID="@FlatList"
          data={[0]}
          keyExtractor={(item, index) => `list-item-${index}`}
          ListHeaderComponent={listHeaderComponent}
          renderItem={renderItem}
          ListFooterComponent={listFooterComponent}
        />
      </View>
    </SafeAreaView>
  );
}
