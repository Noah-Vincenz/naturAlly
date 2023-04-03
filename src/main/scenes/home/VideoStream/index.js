import React, { useState,useEffect } from 'react';
import { Button, Text, Image, View, FlatList, Platform, TouchableOpacity, Pressable } from 'react-native';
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
import { longPressHandlerName } from 'react-native-gesture-handler/lib/typescript/handlers/LongPressGestureHandler';
import { MyAppBar } from '../../../components/MyAppBar';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/// passing props to VideoComponentAndroid because directly it is not getting navigation
export const VideoStream = ({ route, navigation }) => {
  const { videoId, item, data } = route.params;
  console.log("kwugedugdkwugdwbkjed",route.params)


  const [like, setlike] = useState('')
  const [dislike, setdislike] = useState('')
  const [view, setView] = useState('')
  const [value, setValue] = useState("")
  const [miniCardData, setMiniCardData] = useState(null);

  const [likeactive, setlikeactive] = useState(false)
  const [dislikeactive, setdislikeactive] = useState(false)

  // const[likecolor , setlikecolor] = useState()
  const [thumbcolor, setthumbcolor] = useState(false)
  const [thumbcolor1, setthumbcolor1] = useState(false)


  const [likeCount, setLikeCount] = useState(0);
  const [dislikeCount, setDislikeCount] = useState(0);


  // function likef() {
  //   setthumbcolor(!thumbcolor)
  //   if (likeactive) {
  //     setlikeactive(false)
  //     setlike(like - 1)
  //   }
  //   else {
  //     setlikeactive(true)
  //     setlike(like + 1)
  //     if (dislikeactive) {
  //       setdislikeactive(false)
  //       setlike(like + 1)
  //       setdislike(dislike - 1)
  //       setthumbcolor1(!thumbcolor1)

  //     }
  //   }
  // }

  // function dislikef() {
  //   setthumbcolor1(!thumbcolor1)

  //   if (dislikeactive) {
  //     setdislikeactive(false)
  //     setdislike(dislike - 1)
  //   }
  //   else {
  //     setdislikeactive(true)
  //     setdislike(dislike + 1)
  //     if (likeactive) {
  //       setlikeactive(false)
  //       setdislike(dislike + 1)
  //       setlike(like - 1)
  //       setthumbcolor(!thumbcolor)

  //     }
  //   }
  // }


  console.log("data.id.videoID", videoId)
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

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (videoId !== "") {
      fetchStats();
  }
  }, [videoId])
  

  const fetchData = () => {
    fetch(`https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=${value}&type=video&key=AIzaSyDkUDuNaYq_WoWvxlhVWdACZKUbhqeeS_A`).then(res => res.json()).then(data => {
      console.log("you tube", data.items)
      setMiniCardData(data.items)

    })

  };

  const formatNumber = (value) => {
    if (value >= 10000000) {
         return (value/10000000) + 'M';
    } else if (value >= 10000) {
        return (value/10000) + 'K';
    } else {
    
       return value.toString();
      
    }
  }

    const fetchStats = async () => {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoId}&key=AIzaSyDkUDuNaYq_WoWvxlhVWdACZKUbhqeeS_A`
        );
        const json = await response.json();
        
        const likeCount = parseInt(json.items[0].statistics.likeCount)
        const dislikeCount = parseInt(json.items[0].statistics.commentCount)
        const viewCount = parseInt(json.items[0].statistics.viewCount)

        // const formattedLikeCount = formatNumber(likeCount);
        // const formatteddisLikeCount = formatNumber(dislikeCount);


        // setLikeCount(parseInt(json.items[0].statistics.likeCount));
        // setDislikeCount(parseInt(json.items[0].statistics.commentCount));
        setLikeCount(likeCount)
        setDislikeCount(dislikeCount)
        setView(viewCount)
        console.log("like++++",likeCount);
       

       
      } catch (error) {
        console.error(error);
      }
    };
    

  // const likef = () => {
  //   setLikeCount(likeCount + 1);
  //   updateStats('likeCount', likeCount + 1);
  // };

  // const dislikef = () => {
  //   setDislikeCount(dislikeCount + 1);
  //   updateStats('dislikeCount', dislikeCount + 1);
  // };

  // const handleUndoLike = () => {
  //   setLikeCount(likeCount - 1);
  //   updateStats('likeCount', likeCount - 1);
  // };

  // const handleUndoDislike = () => {
  //   setDislikeCount(dislikeCount - 1);
  //   updateStats('dislikeCount', dislikeCount - 1);
  // };




  function likef() {
    setthumbcolor(!thumbcolor)
    if (likeactive) {
      setlikeactive(false)
      setLikeCount(likeCount - 1)
    }
    else {
      setlikeactive(true)
      setLikeCount(likeCount + 1)
      if (dislikeactive) {
        setdislikeactive(false)
        setLikeCount(likeCount + 1)
        setDislikeCount(dislikeCount - 1)
        setthumbcolor1(!thumbcolor1)

      }
    }
  }

  function dislikef() {
    setthumbcolor1(!thumbcolor1)

    if (dislikeactive) {
      setdislikeactive(false)
      setDislikeCount(dislikeCount - 1)
    }
    else {
      setdislikeactive(true)
      setDislikeCount(dislikeCount + 1)
      if (likeactive) {
        setlikeactive(false)
        setDislikeCount(dislikeCount + 1)
        setLikeCount(likeCount - 1)
        setthumbcolor(!thumbcolor)

      }
    }
  }

  


  // const formatNumber = (value) => {
  //   if (value >= 1000000) {
  //        return (value/1000000).toFixed(1) + 'M';
  //   } else if (value >= 1000) {
  //       return (value/1000).toFixed(1) + 'K';
  //   } else {
  //     return value.toString();
  //   }
  // }

  // function increaseCount(count, amount) {
  //   return count + amount;
  // }
  
  // function decreaseCount(count, amount) {
  //   return Math.max(count - amount, 0);
  // }

  
  // function likef(){
  //   alert("like")
  // }

  // function dislikef(){
  //   alert("dis like")
  // }

  // const fetchLike = () => {
  //   fetch(`https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoId}&key=AIzaSyDkUDuNaYq_WoWvxlhVWdACZKUbhqeeS_A`).then(res => res.json()).then(data => {
  //     console.log("like----",data.items)
  //      //setlike(data.items[0].statistics.likeCount)

     
  //       const likeCount = data.items[0].statistics.likeCount
  //       const formattedLikeCount = formatNumber(likeCount);
  //       setlike(formattedLikeCount)

  //       const dislikeCount = data.items[0].statistics.commentCount
  //       const formatteddisLikeCount = formatNumber(dislikeCount);
  //       setdislike(formatteddisLikeCount)

  //       const increasedLikeCount = increaseCount(likeCount, 1);
  //       const decreasedDislikeCount = decreaseCount(dislikeCount, 1);


  //   console.log(`After increasing the like count by 1000 and decreasing the dislike count by 500, the video has ${formatNumber(increasedLikeCount)} likes and ${formatNumber(decreasedDislikeCount)} dislikes.`);

  //      //setdislike(data.items[0].statistics.commentCount)
  //      setCount(data.items[0].statistics.viewCount)
  //   })
  // }

  return (
    <View style={styles.SafeArea}>
      

       
      {Platform.OS == 'android' ? (
        <VideoComponentAndroid
          // props={props}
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
                {formatNumber(view)} views |   {item.snippet.publishedAt}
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

                <Pressable onPress={likef}>
                  <Icons
                    name="thumb-up-outline"
                    size={30}
                    // color={theme.PRIMARY_BUTTON_COLOR}
                    color={thumbcolor ? theme.PRIMARY_BUTTON_COLOR : "white"}
                  />
                </Pressable>
                <Text style={styles.likeDislikeText}>{formatNumber(likeCount)}</Text>


                <Pressable onPress={dislikef}>
                  <Icons name="thumb-down-outline"
                    size={30}
                    // color={WHITE}
                    color={thumbcolor1 ? theme.PRIMARY_BUTTON_COLOR : "white"}

                  />
                </Pressable>
                <Text style={styles.likeDislikeText}>{formatNumber(dislikeCount)}</Text>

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
          testID="@TestFlatList"
          data={miniCardData}
          renderItem={({ item, index }) => {
            // console.log("item y9out----", item.id.videoId)
            return (
              <VideoList
                // vedioID={item.id.vedioID}
                // title={item.snippet.title}
                   likeCount= {likeCount}
                   dislikeCount= {dislikeCount}
                item={item}
                onPress={() => {
                  console.log("vidioID()()()()()", item.id.videoId)
                  navigation.navigate(' Video ', {
                    videoId: item.id.videoId,
                    item: item,
                    data: miniCardData,
                    likeCount:likeCount,
                    dislikeCount:dislikeCount
                    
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
        </>
      )}
    </View>
  );
};
