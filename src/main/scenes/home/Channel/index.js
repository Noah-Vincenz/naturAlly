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

export const Channel = ({ navigation }) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const [videoId, setVideoId] = useState(null);
  const [miniCardData, setMiniCardData] = useState([])
  const [value, setValue] = useState("")
  const styles = getStyles(theme);


  //https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=songs&type=video&key=AIzaSyBe33XsgrLmrPXSvB1qII-0mvnNXfLEDs0
  useEffect(() => {
    fetchData()
  }, [])


  const fetchData = () => {
    fetch(`https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=${value}&type=video&key=AIzaSyAwjQUcOGVP7MppUW5gukxpLwOGy_EaYeM`).then(res => res.json()).then(data => {
      alert('onPress')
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
          renderItem={data => {
            return (
              <TopicSuggestion
                item={data.item}
                selected={videoId}
                onPress={id => setVideoId(id)}
              />
            );
          }}
          showsHorizontalScrollIndicator={false}
        />
      </View>
      <View style={{ flex: 1 }}>
        {/* <FlatList
          testID="@TestFlatList"
          data={Videosdata}
          renderItem={data => {

            return (
              <VideoList
                item={data.item}
                onPress={() => navigation.navigate('VideoStream')}
              />
            );
          }}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainerStyle}
        /> */}
        <FlatList
          testID="@TestFlatList"
          data={miniCardData}
          renderItem={({ item, index }) => {
            // console.log("item y9out----", item.id.videoId)
            return (
              <VideoList
                // vedioID={item.id.vedioID}
                // title={item.snippet.title}

                item={item}
                onPress={() => {
                  console.log("vidioID()()()()()", item.id.videoId)
                  navigation.navigate('VideoStream', {
                    videoId: item.id.videoId,
                    item: item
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
