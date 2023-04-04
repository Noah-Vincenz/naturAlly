import React, { useState, useEffect } from 'react';
import { View, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SearchBar from 'react-native-dynamic-search-bar';
import { Videosdata, suggestions } from '../dummydata/Data';
import { getStyles } from './style';
import { VideoList, TopicSuggestion } from '../ListComponent';
import { getVideos } from "../../../../main/state/home/action-creator.js"

import { getAsyncStorage, setAsyncStorage } from '../../../util/StorageHelper';
 import '../../../../../__tests__/UnitTest/setup'

export const Channel = ({ navigation }) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const [videoId, setVideoId] = useState(null);
  const [miniCardData, setMiniCardData] = useState([])
  const [value, setValue] = useState("")
  const styles = getStyles(theme);
  const [Data, setData] = useState("")


  const [faceIdEnabled, setFaceIdEnabled] = useState(false);
  const toggleThemeSwitch = () =>
    setThemeEnabled((previousState) => !previousState);
  const toggleFaceIdSwitch = () =>
    setFaceIdEnabled((previousState) => !previousState);
  const themeColor = useSelector((state) => state.ThemeReducer.color);


  useEffect(() => {
    fetchData()

  }, [])


  const fetchData = () => {
    fetch(`https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=${value}&type=video&key=AIzaSyDkUDuNaYq_WoWvxlhVWdACZKUbhqeeS_A`).then(res => res.json()).then(data => {
      console.log("you tube", data.items)
      setMiniCardData(data.items)

    })

  }





  return (
    <View style={styles.SafeArea} testID="@ChannelScreen">
      <View style={{ marginTop: wp('5%') }} testID="@Channel">
        <SearchBar
          placeholder={t('Preference.Main.Search')}
          onPress={() => fetchData()}
          cancelIconColor={theme.WHITE}
          value={value}
          onChangeText={(text) => setValue(text)}
          textInputStyle={styles.textInputStyle}
          placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
          darkMode

        />
      </View>
      <View style={{ marginTop: wp('8%') }}>
        <FlatList
          testID="@FlatList"
          data={suggestions}
          horizontal
          renderItem={(data,index) => {
            const isSelected = index === 0 ? true : data.id
            return (
              <TopicSuggestion
                 item={data.item}
                // selected={isSelected}
                onPress={id => setVideoId(id)}
                selected={1}
              />
            );
          }}
          showsHorizontalScrollIndicator={false}
        />
      </View>
      <View style={{ flex: 1 }}>
        <FlatList
          testID="@TestFlatList"
          data={miniCardData}
          renderItem={({ item, index }) => {
            
            return (
              <VideoList
                

                item={item}
                onPress={() => {
                  console.log("vidioID()()()()()", item.id.videoId)
                  navigation.navigate('Video', {
                    videoId: item.id.videoId,
                    item: item,
                    data: miniCardData
                  })
                }
                }
              />
            );
          }}
          keyExtractor={item => item.id.videoId}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainerStyle}
        />
      </View>
    </View>
  );
};
