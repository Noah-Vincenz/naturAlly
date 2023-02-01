import React, { useState } from 'react';
import { Text, Image, View, FlatList, Platform } from 'react-native';
import { FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';
import { WHITE } from 'resources/styles/colours';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/dist/Ionicons';
import Icons from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import { Videosdata } from '../dummydata/Data';
import { VideoList } from '../ListComponent';
import VideoComponentAndroid from '../VideoComponent/android/';
import { VideoComponentIOS } from '../VideoComponent/ios';
import { getStyles } from './styles';

/// passing props to VideoComponentAndroid because directly it is not getting navigation
export const VideoStream = ({ route, navigation }) => {
  const { videoId, item } = route.params;

  console.log(")))))))))))))++++++", videoId)
  const theme = useSelector(state => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);
  const [disableFocus1, setDisableFocus1] = useState(false);
  const [orientationType, setOrientation] = useState('PORTRAIT');
  function videoBuffer(isBuffer) {
    //here you could set the isBuffer value to the state and then do something with it
    //such as show a loading icon
  }
  const parentBtn = () => {
    setDisableFocus1(!disableFocus1);
    setTimeout(() => {
      if (disableFocus1) {
        setDisableFocus1(false);
      }
    }, 5000);
  };

  return (
    <View style={styles.SafeArea}>
      {Platform.OS == 'android' ? (
        <VideoComponentAndroid
          props={props}
          videoId={videoId}
          orientationCheck={val => setOrientation(val)}
        />
      ) : (
        <VideoComponentIOS videoId={videoId} />
      )}
      {orientationType === 'PORTRAIT' && (
        <>
          <View style={styles.bottomContainer}>
            <View style={styles.bottomVideoTextContainer}>
              <View>
                {/* this texts are dynamic when data comes form api */}
                <Text style={styles.videoTitleText}>
                  {item.snippet.title}
                </Text>
                <Text style={styles.videoViewDateText}>
                  19,210,251 views | 20, Nov 2022
                </Text>
              </View>
              <View>
                <Icon
                  name="chevron-down-sharp"
                  color={theme.PRIMARY_TEXT_COLOR}
                  size={FONT_SIZE_STANDARD_SMALL}
                />
              </View>
            </View>
            <View style={styles.likeDislikeContainer}>
              <View style={styles.likeDislikeInnerContainer}>
                <Icons
                  name="thumb-up-outline"
                  size={30}
                  color={theme.PRIMARY_BUTTON_COLOR}
                />
                <Text style={styles.likeDislikeText}>25.6K</Text>
                <Icons name="thumb-down-outline" size={30} color={WHITE} />
                <Text style={styles.likeDislikeText}>6K</Text>
              </View>
              <View style={styles.videoShareContainer}>
                <Image
                  source={require('resources/img/share.png')}
                  style={styles.videoShareImage}
                />
                <Text style={styles.videoShareText}>{t('Home.postBTN')}</Text>
              </View>
            </View>
          </View>
          <View style={styles.recomendationContainer}>
            <Text style={styles.recomendationText}>
              {t('Home.Recommended')}
            </Text>
            <FlatList
              data={Videosdata}
              renderItem={data => {
                return <VideoList item={data.item} onPress={() => { }} />;
              }}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recommendationsData}
            />
          </View>
        </>
      )}
    </View>
  );
};
