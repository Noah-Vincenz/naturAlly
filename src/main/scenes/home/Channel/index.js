import React, { useState, useEffect } from "react";
import {
    Text,
    Image,
    View,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    FlatList
} from "react-native";
import {
    FONT_SIZE_EXTRA_SMALL,
    FONT_SIZE_SMALL,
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
import Icon from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import { Videosdata, suggestions } from "../dummydata/Data";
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
                    placeholder="Search"
                    onPress={() => alert("onPress")}
                    cancelIconColor="#fdfdfd"
                    onChangeText={(text) => console.log(text)}
                    textInputStyle={{ color: theme.ORANGE, fontFamily: FONT_FAMILY_NETTO_PRO }}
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
                    contentContainerStyle={{ paddingBottom: wp('5%') }}
                />
            </View>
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
        }
    });