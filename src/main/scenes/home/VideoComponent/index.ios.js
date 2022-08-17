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



export const VideoComponentIOS = ({ navigation }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme);
    const { t } = useTranslation();
    const [videoPlayPause, setVideoPlayPause] = useState(true)
    const styles = getStyles(theme);
    const player = useRef('')
    const [duration, setDuration] = useState(0.1)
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
    getTime = t => {
        const digit = n => n < 10 ? `0${n}` : `${n}`;
        // const t = Math.round(time);
        const sec = digit(Math.floor(t % 60));
        const min = digit(Math.floor((t / 60) % 60));
        const hr = digit(Math.floor((t / 3600) % 60));
        return hr + ':' + min + ':' + sec; // this will convert sec to timer string
        // 33 -> 00:00:33
        // this is done here
        // ok now the theme is good to look
    }
    const load = ({ duration }) => setDuration(duration)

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
            <TouchableOpacity
                style={{
                    marginTop: wp('3%'),
                    height: '100%',
                    width: '100%',
                    backgroundColor: 'rgba(32,32,32, 0.5)',
                }}
                onPress={() => { parentBtn() }}
            >
                {
                    disableFocus1 &&
                    <View style={{
                        flex: 1,
                        width: '100%',
                        backgroundColor: 'rgba(32,32,32, 0.5)',
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                        alignItems: 'center',
                        zIndex: 1
                    }}>
                        <TouchableOpacity
                            onPress={() => setVideoPlayPause(true)}>
                            <Icon name='ios-play-skip-back-sharp'
                                color={theme.PRIMARY_TEXT_COLOR}
                                size={30}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setVideoPlayPause(!videoPlayPause)}>
                            <Icon name={videoPlayPause ? 'play' : 'pause'}
                                color={theme.PRIMARY_TEXT_COLOR}
                                size={30}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setVideoPlayPause(false)}
                        >
                            <Icon name='ios-play-skip-forward-sharp'
                                color={theme.PRIMARY_TEXT_COLOR}
                                size={30}
                            />
                        </TouchableOpacity>
                    </View>
                }
                <Video source={{ uri: 'http://techslides.com/demos/sample-videos/small.mp4' }}
                // <Video source={require('../../../resources/longVideo.mp4')}
                    ref={player}
                    style={styles.backgroundVideo}
                    onBuffer={videoBuffer()}
                    paused={videoPlayPause}
                    accessible={true}
                    onError={videoError}
                    fullscreen={fullScreen}
                    onLoad={load}
                    resizeMode="cover"
                    fullscreenOrientation="landscape"
                />
                {/* <VideoPlayer
                    video={require('../../../resources/longVideo.mp4') }
                    videoWidth={1600}
                    videoHeight={500}
                    hideControlsOnStart
                    // thumbnail={{ uri: 'https://i.picsum.photos/id/866/1600/900.jpg' }}
                /> */}
                {disableFocus1 &&
                    <View style={{ flexDirection: 'row-reverse', backgroundColor: 'rgba(32,32,32, 0.5)', }}>
                        <TouchableOpacity
                            onPress={() => Platform.OS === "android" ? fullScreenFunc() : setFullScreen(!fullScreen)}
                        >
                            <Icons name='fullscreen'
                                color={theme.PRIMARY_TEXT_COLOR}
                                size={30}
                            />
                        </TouchableOpacity>
                    </View>
                }
            </TouchableOpacity>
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
            ...StyleSheet.absoluteFill
        },
        fadingContainer: {
            paddingVertical: 5,
            paddingHorizontal: 25,
            backgroundColor: "lightseagreen"
        },
    });