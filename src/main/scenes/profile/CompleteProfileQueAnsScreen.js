//import liraries
import React, { useCallback, useRef, useState } from 'react';
import { FlatList, Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Carousel from 'react-native-snap-carousel';
import StepIndicator from 'react-native-step-indicator';
import { useSelector } from 'react-redux';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';

// create a component
export function CompleteProfileQueAnsScreen({ route, navigation }) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const sliderWidth = wp('93%');
  const itemWidth = wp('93%');
  const styles = getStyles(theme);
  const [stepperCurrentIndex, setSteperCurrentIndex] = useState(0);

  const [completeProfileArrayList, setCompleteProfileArrayList] = useState([
    {
      id: 1,
      title: '1. Education qualification',
      question: 'What is your Education qualification?',
      options: [
        {
          id: 1,
          name: 'No degree',
          isSelected: true,
        },
        {
          id: 2,
          name: 'School-leaving qualification / University entrance qualification',
          isSelected: false,
        },
        {
          id: 3,
          name: 'Study',
          isSelected: false,
        },
        {
          id: 4,
          name: 'Promotion',
          isSelected: false,
        },
      ],
    },
    {
      id: 2,
      title: '2. Professional Experience',
      question: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
      options: [
        {
          id: 1,
          name: 'No degree',
          isSelected: true,
        },
        {
          id: 2,
          name: 'School-leaving qualification / University entrance qualification',
          isSelected: false,
        },
        {
          id: 3,
          name: 'Study',
          isSelected: false,
        },
        {
          id: 4,
          name: 'Promotion',
          isSelected: false,
        },
      ],
    },

    {
      id: 3,
      title: '3. Education qualification',
      question: 'What is your Education qualification?',
      options: [
        {
          id: 1,
          name: 'No degree',
          isSelected: true,
        },
        {
          id: 2,
          name: 'School-leaving qualification / University entrance qualification',
          isSelected: false,
        },
        {
          id: 3,
          name: 'Study',
          isSelected: false,
        },
        {
          id: 4,
          name: 'Promotion',
          isSelected: false,
        },
      ],
    },
    // {
    //   id: 4,
    //   title: 'Education qualification',
    //   question: 'What is your Education qualification?',
    //   options: [
    //     {
    //       id: 1,
    //       name: 'No degree',
    //       isSelected: true,
    //     },
    //     {
    //       id: 2,
    //       name: 'School-leaving qualification / University entrance qualification',
    //       isSelected: false,
    //     },
    //     {
    //       id: 3,
    //       name: 'Study',
    //       isSelected: false,
    //     },
    //     {
    //       id: 4,
    //       name: 'Promotion',
    //       isSelected: false,
    //     },
    //   ],
    // },
    // {
    //   id: 5,
    //   title: 'Education qualification',
    //   question: 'What is your Education qualification?',
    //   options: [
    //     {
    //       id: 1,
    //       name: 'No degree',
    //       isSelected: true,
    //     },
    //     {
    //       id: 2,
    //       name: 'School-leaving qualification / University entrance qualification',
    //       isSelected: false,
    //     },
    //     {
    //       id: 3,
    //       name: 'Study',
    //       isSelected: false,
    //     },
    //     {
    //       id: 4,
    //       name: 'Promotion',
    //       isSelected: false,
    //     },
    //   ],
    // },
  ]);

  const customStyles = {
    stepIndicatorSize: 25,
    currentStepIndicatorSize: 35,
    separatorStrokeWidth: 2,
    currentStepStrokeWidth: 2,
    stepStrokeCurrentColor: theme.PRIMARY_BUTTON_COLOR,
    stepStrokeWidth: 2,
    separatorStrokeFinishedWidth: 4,
    stepStrokeFinishedColor: theme.PRIMARY_BUTTON_COLOR,
    stepStrokeUnFinishedColor: '#aaaaaa',
    separatorFinishedColor: theme.PRIMARY_BUTTON_COLOR,
    separatorUnFinishedColor: '#aaaaaa',
    stepIndicatorFinishedColor: theme.PRIMARY_BUTTON_COLOR,
    stepIndicatorUnFinishedColor: '#ffffff',
    stepIndicatorCurrentColor: '#ffffff',
    stepIndicatorLabelFontSize: 13,
    currentStepIndicatorLabelFontSize: 15,
    stepIndicatorLabelCurrentColor: 'aqua',
    stepIndicatorLabelFinishedColor: '#ffffff',
    stepIndicatorLabelUnFinishedColor: '#aaaaaa',
    labelColor: theme.PRIMARY_BACKGROUND_COLOR,
    labelSize: 12,
    currentStepLabelColor: theme.PRIMARY_BUTTON_COLOR,
  };

  const flatListRef = useRef();

  const setclickableItem = (itemList, subItem) => {

    var tempList = itemList;

    var get = tempList.find(item => {
      if (item.id == subItem.id) {
        // return item;
        subItem.isSelected = true;
      } else {
        subItem.isSelected = false;
      }
    });

  };

  // const onPressSelectedItem = item => {
  // var tempOrderList = orderDetailList;
  //
  // for (let i = 1; i <= tempOrderList.length; i++) {
  // if (i == item.id) {
  // item.isSelected = !item.isSelected;
  // }
  // }
  //
  // setOrderDetailList([...tempOrderList]);
  // };


  const renderItem = ({ item }) => {
    return (
      <View
        style={{
          width: wp('96%'),
          height: hp('40%'),
        }}>
        <Text style={styles.questionTextStyle}>{item.title}</Text>
        <View style={styles.modalContainer}>
          <Text style={[styles.questionTextStyle, { height: hp('6%') }]}>
            {item.question}
          </Text>

          {item.options.map(subItem => {

            return (
              <View style={styles.selectionContainer}>
                <TouchableOpacity
                  onPress={() => setclickableItem(item.options, subItem)}>
                  <Image
                    source={
                      subItem.isSelected === true
                        ? require('../../resources/img/ic_radio_checked.png')
                        : require('../../resources/img/ic_radio_unchecked.png')
                    }
                    style={styles.radioIconStyle}
                  />
                </TouchableOpacity>

                <Text style={styles.selectionTextStyle}>{subItem.name}</Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  const onViewableItemsChanged = useRef(({ viewableItems, changed }) => {
    if (changed && changed.length > 0) {
      setSteperCurrentIndex(changed[0].index);
    }
  })

  const viewabilityConfig = {
    viewAreaCoveragePercentThreshold: 50,
    waitForInteraction: false,
  };

  const scrollFlatlistToPostion = (position) => {
    setSteperCurrentIndex(position)
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({ animated: true, index: position });
    }
  }

  return (
    <View style={styles.container}>
      <View >
        <View style={styles.subContainer}>
          <Text style={styles.whiteTextStyle}>
            Complete your profile and participate
          </Text>
          <Text style={styles.subHeaderTextStyle}>
            {`Education, Knowledge & Experience`}
          </Text>
          <View
            style={{
              width: '100%',
              marginVertical: 15,
            }}>
            <StepIndicator
              customStyles={customStyles}
              // labels={labels}
              currentPosition={stepperCurrentIndex}
              direction="horizontal"
              stepCount={completeProfileArrayList.length}
            />
          </View>
        </View>


        <FlatList
          ref={flatListRef}
          style={{
            marginHorizontal: wp('2%')
          }}
          persistentScrollbar={true}
          onViewableItemsChanged={onViewableItemsChanged.current}
          viewabilityConfig={viewabilityConfig}
          horizontal={true}
          scrollEventThrottle={0}
          pagingEnabled={true}
          data={completeProfileArrayList}
          renderItem={renderItem}
        />

        {/* <View
          style={{
            width: wp('95%'),
            height: hp('38%'),
          }}>
          <Carousel
            data={completeProfileArrayList}
            sliderWidth={sliderWidth}
            itemWidth={itemWidth}
            onSnapToItem={item => changeItem(item)}
            renderItem={renderItem}
          />
        </View> */}

        <View style={{ flexDirection: 'row', width: '100%' }}>
          {stepperCurrentIndex === 0 ? <View
            style={[
              styles.nextButtonViewStyle,
              { backgroundColor: 'translucent' },
            ]}>
          </View> : <TouchableOpacity
            onPress={() => {
              scrollFlatlistToPostion(stepperCurrentIndex - 1)
            }}
            style={[
              styles.nextButtonViewStyle,
              { backgroundColor: theme.SECONDARY_TEXT_COLOR },
            ]}>
            <Text style={styles.nextButtonTextStyle}>Back</Text>
          </TouchableOpacity>}
          {stepperCurrentIndex === completeProfileArrayList.length - 1 ?
            <TouchableOpacity
              style={[styles.nextButtonViewStyle, { marginLeft: 10 }]}>
              <Text style={styles.nextButtonTextStyle}>Save</Text>
            </TouchableOpacity> :
            <TouchableOpacity
              onPress={() => {
                scrollFlatlistToPostion(stepperCurrentIndex + 1)
              }}
              style={[styles.nextButtonViewStyle, { marginLeft: 10 }]}>
              <Text style={styles.nextButtonTextStyle}>Next</Text>
            </TouchableOpacity>
          }

        </View>
      </View>
    </View>
  );
}

// define your styles
const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    subContainer: {
      padding: '3.5%',
    },
    whiteTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL,
      //   fontWeight: '500',
      marginVertical: '1%',
    },
    subHeaderTextStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
    },
    modalContainer: {
      borderRadius: 10,
      borderColor: theme.SECONDARY_TEXT_COLOR,
      height: hp('35%'),
      backgroundColor: theme.PRIMARY_BORDER_COLOR,
      padding: 5,
    },
    nextButtonViewStyle: {
      flex: 1,
      //   alignSelf: 'flex-end',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
      padding: '3.5%',
      marginVertical: 15,
    },
    nextButtonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
    },
    selectionContainer: {
      flexDirection: 'row',
      padding: 5,
    },
    radioIconStyle: {
      width: 40,
      height: 40,
    },
    selectionTextStyle: {
      color: theme.WHITE,
      marginHorizontal: 10,
      alignSelf: 'center',
    },
    questionTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL,
      marginVertical: 4,
      padding: 5,

      // height: '10%',
      // flex: 1,
    },
    modalSubContainer: {
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      height: 190,
      width: wp('100%'),
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      paddingTop: 10,
    },
    viewPagerTextStyle: {
      width: wp('100%'),
      textAlign: 'center',
    },
  });
