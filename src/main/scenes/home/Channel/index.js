import React, { useState, useEffect } from "react";
import {
    View,
    FlatList
} from "react-native";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp
} from 'react-native-responsive-screen';
import SearchBar from "react-native-dynamic-search-bar";
import { Videosdata, suggestions } from "../dummydata/Data";
import { getStyles } from "./style";
import { VideoList, TopicSuggestion } from "../ListComponent";



export const Channel = ({ navigation }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme);
    const { t } = useTranslation();
    const [videoId, setVideoId] = useState(null)
    const styles = getStyles(theme);


    return (
        <View style={styles.SafeArea}>
            <View style={{ marginTop: wp('5%') }}>
                <SearchBar
                    placeholder={t("Preference.Main.Search")}
                    onPress={() => alert("onPress")}
                    cancelIconColor={theme.WHITE}
                    onChangeText={(text) => console.log(text)}
                    textInputStyle={styles.textInputStyle}
                    placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
                    darkMode
                />
            </View>
            <View style={{ marginTop: wp('8%') }}>
                <FlatList
                    data={suggestions}
                    horizontal
                    renderItem={(data) => {
                        return (
                            <TopicSuggestion
                                item={data.item}
                                selected={videoId}
                                onPress={(id)=>setVideoId(id)}
                            />
                        )
                    }
                    }
                    showsHorizontalScrollIndicator={false}
                />
            </View>
            <View style={{ flex: 1 }}>
                <FlatList
                    data={Videosdata}
                    renderItem={(data) => { return <VideoList item={data.item} onPress={()=>navigation.navigate('VideoStream')} /> }}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.contentContainerStyle}
                />
            </View>
        </View>
    )
}
