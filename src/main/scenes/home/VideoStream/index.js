import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  Image,
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Platform,
} from "react-native";
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL,
  FONT_SIZE_STANDARD,
  FONT_SIZE_EXTRA_SMALL_2,
  FONT_SIZE_STANDARD_SMALL
} from "resources/styles/typography";
import {
  WHITE_DARK,
  PRIMARY_ORANGE_DARK,
  GREY_DARK,
  GREY_EXTRA_DARK_1
} from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { OpenModalTwoButton } from '../util/GoalsScreenModalAlert';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from 'react-native-responsive-screen';
import SearchBar from "react-native-dynamic-search-bar";
import Icon from 'react-native-vector-icons/dist/Ionicons';
import Icons from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import { Videosdata, suggestions } from "../dummydata/Data";
import { VideoList, TopicSuggestion } from "../ListComponent";
import Video from 'react-native-video';
import VideoPlayer from "react-native-video-player";
import Orientation from 'react-native-orientation';
import VideoComponentAndroid, { VideoComponentIOS } from "../VideoComponent/";



export const VideoStream = (props,{ navigation }) => {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const [videoPlayPause, setVideoPlayPause] = useState(true)
  const styles = getStyles(theme);
  const player = useRef('')
  const [disableFocus1, setDisableFocus1] = useState(false)
  const [fullScreen, setFullScreen] = useState(false)
  const [orientationType, setOrientation] = useState('PORTRAIT')
  function videoBuffer(isBuffer) {
    // console.log(isBuffer)
    //here you could set the isBuffer value to the state and then do something with it
    //such as show a loading icon
  }
  function videoError(error) {
    console.log('qwertyu', error);
  }
  const parentBtn = () => {
    setDisableFocus1(!disableFocus1)
    setTimeout(() => {
      if (disableFocus1) {
        setDisableFocus1(false)
      }
    }, 5000);
  }
  const childBtn = () => {
    alert('hello')
  }
  const childBtn1 = () => {
    alert('qwerty')

    player.play
  }
  // useEffect(()=>{
  //     if (fullScreen === true) {
  //         setTimeout(() => {

  //             setFullScreen(false)
  //         }, 2000);
  //     }
  // },[fullScreen])

  const fullScreenFunc = () => {
    Orientation.getOrientation((err, orientation) => {
      if (orientation == 'LANDSCAPE') {
        setOrientation('PORTRAIT')
        Orientation.lockToPortrait();
      } else {
        setOrientation('LANDSCAPE')
        Orientation.lockToLandscape();
      }
    });

  }
  return (
    <View style={styles.SafeArea}>
      {Platform.OS == 'android' ?
        <VideoComponentAndroid
        props={props}
        orientationCheck={(val)=>setOrientation(val)}
        />
        :
        <VideoComponentIOS />
      }
      {orientationType === 'PORTRAIT' &&
        <>
          <View style={{ width: '100%', height: '18%' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginTop: 10 }}>
              <View>
                <Text
                  style={{
                    color: theme.PRIMARY_TEXT_COLOR,
                    fontFamily: FONT_FAMILY_NETTO_PRO,
                    fontSize: FONT_SIZE_STANDARD_SMALL
                  }}>
                  naturAlly explanatory #Shorts
                </Text>
                <Text
                  style={{
                    color: theme.SECONDARY_TEXT_COLOR,
                    fontFamily: FONT_FAMILY_NETTO_PRO,
                    fontSize: FONT_SIZE_SMALL,
                    marginTop: 8
                  }}>
                  19,210,251 views  |  20, Nov 2022
                </Text>
              </View>
              <View>
                <Icon name="chevron-down-sharp" color={theme.PRIMARY_TEXT_COLOR} size={FONT_SIZE_STANDARD_SMALL} />
              </View>
            </View>
            <View style={{ flexDirection: 'row', marginTop: 10 }}>
              <View style={{ flexDirection: "row", justifyContent: 'space-evenly', minWidth: '50%', alignItems: 'center' }}>
                <Text>
                  <Icons name="thumb-up-outline" size={30} color={theme.PRIMARY_BUTTON_COLOR} />
                  25.6K
                </Text>
                <Text>
                  <Icons name="thumb-down-outline" size={30} color="white" />
                  6K
                </Text>
              </View>
              <View style={{ flexDirection: "row", width: '50%', alignItems: 'center' }}>
                <Image source={require('../../../resources/img/share.png')} style={{ width: 40, height: 20, marginVertical: 5 }} />
                <Text style={{ color: theme.PRIMARY_TEXT_COLOR, marginLeft: 20 }}>Share</Text>
              </View>
            </View>
          </View>
          <View style={{ flex: 1, marginTop: wp('1%') }}>
            <Text style={{ color: 'white', fontSize: 25 }}>Recommended</Text>
            <FlatList
              data={Videosdata}
              renderItem={(data) => { return <VideoList item={data.item} /> }}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: wp('5%') }}
            />
          </View>
        </>
      }
    </View>
  )
}

const getStyles = (theme) =>
  StyleSheet.create({
    SafeArea: {
      flex: 1,
    },
    HeaderContainer: {
      marginTop: Platform.OS === 'ios' ? hp('8%') : hp('3%'),
      width: wp('90%'),
      alignSelf: 'center'
    },
    TextAreaContainer: {
      marginTop: hp('3%'),
      width: wp('90%'),
      alignSelf: 'center'
    },
    TextArea: {
      borderWidth: 1,
      borderColor: GREY_DARK,
      color: theme.PRIMARY_TEXT_COLOR,
      borderRadius: 10,
      height: hp('15%'),
      paddingLeft: 10
    },
    buttonToggleContainer: {
      width: wp('90%'),
      marginTop: hp('3%'),
      //flexDirection:'row',
      alignSelf: 'center'
    },
    CHANNELContainer: {
      backgroundColor: theme.ORANGE,
      height: hp('8%'),
      justifyContent: 'center',
      borderRadius: 10,
    },
    CHANNELText: {
      textAlign: 'center',
      color: WHITE_DARK,
      fontFamily: 'nettoPro',
      fontSize: FONT_SIZE_SMALL
    },
    EVENTContainer: {
      backgroundColor: theme.ORANGE,
      // width:wp('45%'),
      marginTop: hp('1.5%'),
      height: hp('8%'),
      justifyContent: 'center',
      borderRadius: 10,
    },
    EVENTText: {
      textAlign: 'center',
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: 'nettoPro',
      fontSize: FONT_SIZE_SMALL
    },
    cardContainer: {
      marginTop: hp('3%'),
      width: wp('90%'),
      borderWidth: 1,
      borderColor: GREY_DARK,
      alignSelf: 'center',
      borderRadius: 10
    },
    InnerCardContainer: {
      flexDirection: 'row',
      backgroundColor: GREY_EXTRA_DARK_1,
      padding: wp('3%'),
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10
    },
    ImageContainer: {
      justifyContent: 'center'
    },
    image: {
      width: wp('8%'),
      height: wp('8%')
    },
    sideContentContainer: {
      justifyContent: 'center'
    },
    sideInnerContainer: {
      marginLeft: wp('3%')
    },
    InnerCardContainerTwo: {
      padding: wp('3%')
    },
    backgroundVideo: {
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
      height: '100%',
      width: '100%',
    },
    fadingContainer: {
      paddingVertical: 5,
      paddingHorizontal: 25,
      backgroundColor: "lightseagreen"
    },
  });