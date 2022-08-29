import React, { useState, useRef } from "react";
import {
    View,
    TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import Icon from 'react-native-vector-icons/dist/Ionicons';
import Icons from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import Video from 'react-native-video';
import { getStyles } from "./styles";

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
    const samplevideo = require('resources/longVideo.mp4');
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
    
    // getTime = t => {
    //     const digit = n => n < 10 ? `0${n}` : `${n}`;
    //     // const t = Math.round(time);
    //     const sec = digit(Math.floor(t % 60));
    //     const min = digit(Math.floor((t / 60) % 60));
    //     const hr = digit(Math.floor((t / 3600) % 60));
    //     return hr + ':' + min + ':' + sec; // this will convert sec to timer string
    //     // 33 -> 00:00:33
    //     // this is done here
    //     // ok now the theme is good to look
    // }
    const load = ({ duration }) => setDuration(duration)

    // const fullScreenFunc = () => {
    //     Orientation.getOrientation((err, orientation) => {
    //         if (orientation == 'LANDSCAPE') {
    //             setOrientation('PORTRAIT')
    //             Orientation.lockToPortrait();
    //         } else {
    //             setOrientation('LANDSCAPE')
    //             Orientation.lockToLandscape();
    //         }
    //     });

    // }
    return (
        <View style={styles.SafeArea}>
            <TouchableOpacity
                style={styles.touchContainer}
                onPress={() => { parentBtn() }}
            >
                {
                    disableFocus1 &&
                    <View style={styles.videoFunctionContainer}>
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
                <Video source={samplevideo}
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
                    <View style={styles.fullScreenContainer}>
                        <TouchableOpacity
                            onPress={() => setFullScreen(!fullScreen) }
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
