import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import {MyAppBar} from '../../components/MyAppBar';
import {
  BALTIC_SEA,
  EBONY,
  DARK_BACKGROUND,
} from '../../resources/styles/colours';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_12,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';
import {getAsyncStorage} from '../../util/StorageHelper';
import {getSymbolUrl} from './util/CalculationUtil';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import moment from "moment";

export function ProfileScreen({navigation}) {
  // const { investorProfile } = route.params;
  const [investorProfile, setInvestorProfile] = useState(null);
  const [srriProfile, setSrriProfile] = useState(null);
  const [esgProfile, setEsgProfile] = useState(null);
  const [riskOneColourTone, setRiskOneColourTone] = useState(1);
  const [riskTwoColourTone, setRiskTwoColourTone] = useState(1);
  const [riskThreeColourTone, setRiskThreeColourTone] = useState(1);
  const [riskFourColourTone, setRiskFourColourTone] = useState(1);
  const [riskFiveColourTone, setRiskFiveColourTone] = useState(1);
  const [srriZeroColourTone, setSrriZeroColourTone] = useState(1);
  const [srriOneColourTone, setSrriOneColourTone] = useState(1);
  const [srriTwoColourTone, setSrriTwoColourTone] = useState(1);
  const [srriThreeColourTone, setSrriThreeColourTone] = useState(1);
  const [srriFourColourTone, setSrriFourColourTone] = useState(1);
  const [srriFiveColourTone, setSrriFiveColourTone] = useState(1);
  const [srriSixColourTone, setSrriSixColourTone] = useState(1);
  const [symbol, setSymbol] = useState(null);
  const [portfolioList, setPortfolioList] = useState([]);
  const [riskProfileScore, setRiskProfileScore] = useState('-');
  const [esgProfileScore, setEsgProfileScore] = useState('-');
  const [isLoading, setLoading] = useState(false);
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const [userData, setUserData] = useState();
  const [date, setDate] = useState()
  const [friendsList, setFriendsList] = useState([
    {
      id: 1,
      userName: 'Gregory Lewis',
      counter: {sustainability: 2, risk: 5},
      avtartUrl: 'https://randomuser.me/api/portraits/men/99.jpg',
    },
    {
      id: 6,
      userName: 'Sue Nelson',
      counter: {sustainability: 1, risk: 7},
      avtartUrl: 'https://randomuser.me/api/portraits/women/0.jpg',
    },
    {
      id: 2,
      userName: 'Dylan Long',
      counter: {sustainability: 2, risk: 3},
      avtartUrl: 'https://randomuser.me/api/portraits/men/91.jpg',
    },
    {
      id: 3,
      userName: 'Veronica Jennings',
      counter: {sustainability: 1, risk: 2},
      avtartUrl: 'https://randomuser.me/api/portraits/men/56.jpg',
    },
  ]);


  

  useEffect(() => {
    getAsyncStorage("User_data").then((user) => {
      setUserData(user);
      setDate(moment(user.dateOfBirth).format("YYYY-MM-DD"))
      
      if (user && user.isBiometrySet && user.isBiometrySet === "Yes") {
        setFaceIdEnabled(true);
      }
    });
    getAsyncStorage("themeMode").then((theme) => {
      if (theme == "Light") {
        setThemeEnabled(false);
      } else {
        setThemeEnabled(true);
      }
    });
  },[]);


  const fetchDatarisk = async () => {
      await getAsyncStorage('srrProfile').then(riskScore => {
                console.log("scroessss",riskScore )
                if (riskScore === null || riskScore === '') {
                  setRiskProfileScore('-');
                } else {
          
                  setRiskProfileScore(`${riskScore}`);
          
                }
              })
  };

  const fetchDataimpact = async () => {
    await getAsyncStorage('ESGRate').then(esgProfileScore => {
          console.log("esgScore1-", esgProfileScore)
          if (esgProfileScore === null || esgProfileScore === '') {
            setEsgProfileScore('-')
          } else {
            setEsgProfileScore(`${esgProfileScore}`)
          }
        });
};

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDatarisk();
      fetchDataimpact();
    });
  
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    getAsyncStorage('investorProfile').then(investorProfileFromStorage => {
      setInvestorProfile(investorProfileFromStorage);
      setInvestorProfile(investorProfileFromStorage);
      if (investorProfileFromStorage === 1) {
        setRiskOneColourTone(1);
        setRiskTwoColourTone(2);
        setRiskThreeColourTone(3);
        setRiskFourColourTone(3);
        setRiskFiveColourTone(3);
      } else if (investorProfileFromStorage === 2) {
        setRiskOneColourTone(2);
        setRiskTwoColourTone(1);
        setRiskThreeColourTone(2);
        setRiskFourColourTone(3);
        setRiskFiveColourTone(3);
      } else if (investorProfileFromStorage === 3) {
        setRiskOneColourTone(3);
        setRiskTwoColourTone(2);
        setRiskThreeColourTone(1);
        setRiskFourColourTone(2);
        setRiskFiveColourTone(3);
      } else if (investorProfileFromStorage === 4) {
        setRiskOneColourTone(3);
        setRiskTwoColourTone(3);
        setRiskThreeColourTone(2);
        setRiskFourColourTone(1);
        setRiskFiveColourTone(2);
      } else if (investorProfileFromStorage != null) {
        setRiskOneColourTone(3);
        setRiskTwoColourTone(3);
        setRiskThreeColourTone(3);
        setRiskFourColourTone(2);
        setRiskFiveColourTone(1);
      }
      getAsyncStorage('srriProfile').then(srriProfileFromStorage => {
        setSrriProfile(srriProfileFromStorage);
        // setLoading(true);
        if (srriProfileFromStorage === 0) {
          setSrriZeroColourTone(1);
          setSrriOneColourTone(2);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage === 1) {
          setSrriZeroColourTone(2);
          setSrriOneColourTone(1);
          setSrriTwoColourTone(2);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage === 2) {
          setSrriZeroColourTone(3);
          setSrriOneColourTone(2);
          setSrriTwoColourTone(1);
          setSrriThreeColourTone(1);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage === 3) {
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(2);
          setSrriThreeColourTone(1);
          setSrriFourColourTone(2);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage === 4) {
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(2);
          setSrriFourColourTone(1);
          setSrriFiveColourTone(2);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage === 5) {
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(2);
          setSrriFiveColourTone(1);
          setSrriSixColourTone(2);
        } else if (srriProfileFromStorage != null) {
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(2);
          setSrriSixColourTone(1);
        }
        // setLoading(false);
        getAsyncStorage('esgProfile').then(esgProfileFromStorage => {
          setEsgProfile(esgProfileFromStorage);
          setSymbol(
            getSymbolUrl(investorProfileFromStorage, esgProfileFromStorage),
          );
          getAsyncStorage('portfolioList').then(portfolioListFromStorage => {
            if (portfolioListFromStorage != null) {
              setPortfolioList(portfolioListFromStorage);
            }
            setLoading(false);
          });
        });
      });
    });
  });

  // 5 (Risk Profile) and 7 (SRRI Profile) classes for risks
  return (
    <SafeAreaView style={{flex: 1}} testID="@ProfileScreen">
      <View style={styles.container} testID="@Profile">
        <MyAppBar
          imageLeftStyle={{marginLeft: wp('2%')}}
          titleName={'Profile'}
          leftImage={require('../../resources/img/ic-logo-1.png')}
          onLeftImagePress={() => navigation.openDrawer()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        {isLoading ? (
          <ActivityIndicator size="large" style={styles.activityIndicator} />
        ) : (
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.container}>
              <View style={styles.profileTopMainContainerView}>
                <View style={styles.topContainer}>
                  <TouchableOpacity style={styles.avatarIconViewStyle}>
                    <Image
                      source={{
                        uri: 'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50',
                      }}
                      style={styles.profilePictureImg}
                    />
                  </TouchableOpacity>
                  <View style={styles.counterMainViewStyle}>
                    {/* <Text style={styles.whiteTextStyle}>Max Mustermann</Text> */}
                    <Text style={styles.whiteTextStyle1}>{`${userData && userData.first_name ? userData.first_name : ''
            } ${userData && userData.last_name ? userData.last_name : ''}`}</Text>
                    {/* <Text style={styles.whiteTextStyle}>
                      {' '}
                      Software Engineer
                    </Text> */}
                    <Text style={[styles.whiteTextStyle]}>{`${userData && userData.email ? userData.email : ''
            }`}</Text>
                  </View>
                </View>

                <View style={styles.secondViewContainer}>
                  <View
                    style={[
                      styles.secondViewStyle,
                      {backgroundColor: theme.PRIMARY_BORDER_COLOR},
                    ]}>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Text style={styles.whiteTextStyle}>
                        {t('Profile.Risk.header')}
                      </Text>
                      <View
                        testID="@LinearBG"
                        style={[
                          styles.roundDotViewStyle,
                          { marginLeft: wp('1%') },
                        ]}>
                        <LinearGradient
                          style={styles.linearGradientContainer}
                          angle={180}
                          colors={[BALTIC_SEA, EBONY]}>
                          <Text
                            style={[
                              styles.countTextStyle,
                              {
                                position: 'absolute',
                                alignSelf: 'center',

                                top: 2,
                                left: 8.5
                              },
                            ]}>
                            {riskProfileScore}
                          </Text>
                        </LinearGradient>
                      </View>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Text style={styles.whiteTextStyle}>
                        {t('Profile.sustainabilityProfile')}
                      </Text>
                      <View
                        style={[
                          styles.roundDotViewStyle,
                          {marginLeft: wp('1%')},
                        ]}>
                        <LinearGradient
                          style={styles.linearGradientContainer}
                          angle={180}
                          colors={[BALTIC_SEA, EBONY]}>
                          <Text
                            style={[
                              styles.countTextStyle,
                              {
                                position: 'absolute',
                                alignSelf: 'center',
                                top: 2,
                                left: 8.5

                              },
                            ]}>
                            {esgProfileScore}
                          </Text>
                        </LinearGradient>
                      </View>
                    </View>
                  </View>
                  <View style={styles.secondViewStyle}>
                    <Text style={styles.whiteTextStyle}>
                      {t('Profile.dateOfBirth')}
                    </Text>
                    <Text style={styles.orangeTextStyle}>{date?date:'1964-04-24'}</Text>
                  
                    {/* <Text style={[styles.orangeTextStyle]}>{`${userData && userData.dateOfBirth ? userData.dateOfBirth : ''
            }`}</Text> */}
                  </View>
                  <View style={styles.secondViewStyle}>
                    <Text style={styles.whiteTextStyle}>
                      {t('Profile.status')}
                    </Text>
                    <Text style={styles.orangeTextStyle}>Sun</Text>
                  </View>
                </View>
              </View>
              <Image
                source={require('resources/img/profile-planets.png')}
                style={styles.planetPictureImg}
              />

              <View style={styles.profileTopSecondContainerView}>
                <View style={styles.starViewStyle}>
                  <Text style={styles.starTextStyle}>
                    {t('Profile.collectedStarText')}
                    <Text style={styles.starTotalStyle}>{` 255*`}</Text>
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.buttonViewStyle}
                  // onPress={() => navigation.navigate('ESG Profiling')}>
                  onPress={() => navigation.navigate('OptimiseProfileScreen')}>
                  <Text style={styles.buttonTextStyle}>
                    {t('Profile.collectMoreStarText')}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.friendListContainer}>
                <Text style={styles.friendHintStyle}>
                  {t('Profile.friends')}
                </Text>
                <FlatList
                  contentContainerStyle={styles.flatListStyle}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  data={friendsList}
                  renderItem={({ item }) => (
                    <View style={styles.flatListContainer}>
                      <View style={styles.itemViewStyle}>
                        <LinearGradient
                          style={styles.linearGradientContainer}
                          colors={[BALTIC_SEA, EBONY]}>
                          <View style={styles.avtartItemIconViewStyle}>
                            <Image
                              source={{
                                uri: item.avtartUrl,
                              }}
                              style={styles.profilePictureImg}
                            />
                          </View>
                          <View style={styles.flatListSubContainer}>
                            <View style={styles.esgViewContainer}>
                              <View style={styles.roundDotViewStyle}>
                                <LinearGradient
                                  style={styles.linearGradientContainer}
                                  colors={[BALTIC_SEA, EBONY]}>
                                  <Text
                                    style={[
                                      styles.countTextStyle,
                                      {
                                        position: 'absolute',
                                        alignSelf: 'center',
                                        top: 2,
                                      },
                                    ]}>
                                    {item.counter.sustainability}
                                  </Text>
                                </LinearGradient>
                              </View>
                              <Text style={styles.esgHintStyle}>
                                {t('Profile.esgText')}
                              </Text>
                            </View>

                            <View style={styles.esgViewContainer}>
                              <View style={styles.roundDotViewStyle}>
                                <LinearGradient
                                  style={styles.linearGradientContainer}
                                  colors={[BALTIC_SEA, EBONY]}>
                                  <Text
                                    style={[
                                      styles.countTextStyle,
                                      {
                                        position: 'absolute',
                                        alignSelf: 'center',
                                        top: 2,
                                      },
                                    ]}>
                                    {item.counter.sustainability}
                                  </Text>
                                </LinearGradient>
                              </View>
                              <Text style={styles.esgHintStyle}>
                                {t('Profile.riskText')}
                              </Text>
                            </View>
                          </View>
                        </LinearGradient>
                      </View>
                      <Text style={styles.userNameStyle}>{item.userName}</Text>
                    </View>
                  )}
                />
              </View>

              <TouchableOpacity
                testID="@Button"
                style={styles.investmentButtonViewStyle}
                onPress={() =>
                  navigation.navigate('CompleteProfileQueAnsScreen')
                }>
                <Text style={styles.investmentButtonTextStyle}>
                  {t('Profile.OptimiseProfile.completeProfileBTN')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.investmentButtonViewStyle}
                onPress={() =>
                  console.log('On Press Your Sustainability Investments')
                }>
                <Text style={styles.investmentButtonTextStyle}>
                  {t('Profile.yourSustainabilityInvestmentsText')}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollContainer: {
      paddingBottom: hp('2%'),
    },
    topContainer: {
      width: wp('95%'),
      alignItems: 'center',
      flexDirection: 'row',
      // backgroundColor: DARK_BACKGROUND,
      backgroundColor: theme.TERTIARY_BACKGROUND_COLOR,
      // borderRadius: 15,
      borderColor: theme.GREDIENT_GREY_BORDER,
    },

    profilePictureImg: {
      flex: 1,
      width: null,
      height: null,
      resizeMode: 'contain',
    },
    planetPictureImg: {
      width: wp('100%'),
      resizeMode: 'cover',
      height: hp('12%'),
    },

    buttonViewStyle: {
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
      padding: wp('2%'),
      paddingHorizontal: wp('4%'),
    },
    buttonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },

    // TODO Revised
    profileTopMainContainerView: {
      width: wp('95%'),
      alignSelf: 'center',
      flexDirection: 'column',
      borderColor: theme.TERTIARY_BACKGROUND_COLOR,
      borderRadius: 15,
      borderWidth: wp('0.4%'),
      overflow: 'hidden',
    },
    avatarIconViewStyle: {
      borderRadius: 10,
      borderWidth: wp('0.3%'),
      borderColor: theme.WHITE,
      width: wp('15%'),
      height: wp('15%'),
      overflow: 'hidden',
      margin: wp('2%'),
      left: wp('3%'),
      position: 'relative',
    },
    counterMainViewStyle: {
      alignItems: 'center',
      paddingHorizontal: wp('3%'),
    },
    countTextStyle: {
      color: theme.ORANGE_SUN,
      fontSize: FONT_SIZE_SMALL_15,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },

    secondViewStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: wp('3%'),
      paddingVertical: hp('1%'),
    },
    whiteTextStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      marginHorizontal: wp('1%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    whiteTextStyle1: {
      color: theme.SECONDARY_TEXT_COLOR,
      marginHorizontal: wp('1%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontSize:17
    },
    orangeTextStyle: {
      color: theme.ORANGE_SUN,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },

    profileTopSecondContainerView: {
      width: wp('95%'),
      alignSelf: 'center',
      flexDirection: 'row',
      backgroundColor: theme.PRIMARY_BORDER_COLOR,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderRadius: 15,
      borderWidth: wp('0.3%'),
      marginBottom: hp('1.4%'),
      padding: wp('3%'),
    },
    starViewStyle: {
      flex: 1,
      alignSelf: 'center',
    },
    starTextStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    starTotalStyle: {
      color: theme.ORANGE_SUN,
      fontSize: FONT_SIZE_SMALL_15,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },

    userNameStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      alignSelf: 'center',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    esgViewContainer: {
      flexDirection: 'column',
      paddingHorizontal: wp('1%'),
      alignItems: 'center',
    },
    esgHintStyle: {
      color: theme.GREY_TEXT,
      fontSize: FONT_SIZE_SMALL_12,
      marginVertical: hp('0.5%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    avtartItemIconViewStyle: {
      borderRadius: 10,
      borderWidth: wp('0.3%'),
      borderColor: theme.WHITE,
      width: wp('12%'),
      height: wp('12%'),
      overflow: 'hidden',
      marginVertical: hp('1.4%'),
    },
    roundDotViewStyle: {
      borderRadius: 15,
      borderWidth: wp('0.4%'),
      borderColor: theme.PRIMARY_BORDER_COLOR,
      overflow: 'hidden',
    },
    itemViewStyle: {
      alignSelf: 'center',
      // borderColor: theme.PRIMARY_BORDER_COLOR,
      borderRadius: 15,
      borderWidth: wp('0.4%'),
      alignItems: 'center',
      overflow: 'hidden',
      marginVertical: hp('1%'),
      
    },
    investmentButtonViewStyle: {
      width: wp('93%'),
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
      padding: wp('3.5%'),
      marginVertical: hp('1.5%'),
    },
    investmentButtonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },

    friendHintStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL,
      marginLeft: wp('3%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    linearGradientContainer: { padding: wp('3%'), alignItems: 'center' },
    secondViewContainer: {
      paddingVertical: hp('0%'),
    },
    friendListContainer: {
      flexDirection: 'column',
      marginTop: hp('0.5%'),


      // alignItems: 'center',
      // padding: wp('3.5%'),
      // marginVertical: hp('1.5%'),

    },
    flatListStyle: {
      marginHorizontal: wp('2%'),
      paddingRight: '7%'
    },
    flatListContainer: {
      width: wp('25%'),
      marginHorizontal: wp('1.5%'),
      
    },
    flatListSubContainer: {
      flexDirection: 'row',
    },
  });
