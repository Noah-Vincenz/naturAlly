import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { getAsyncStorage } from 'src/util/StorageHelper';
import {
  FONT_SIZE_LARGE,
  FONT_SIZE_SMALL,
  FONT_SIZE_SMALL_12,
  FONT_SIZE_SMALL_15,
  FONT_SIZE_STANDARD_SMALL,
} from '../../resources/styles/typography';
import { getSymbolUrl } from './util/CalculationUtil';
const screenWidth = Dimensions.get('window').width;

export function ProfileScreen({ route, navigation }) {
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
  const [isLoading, setLoading] = useState(true);
  const { t } = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const [friendsList, setFriendsList] = useState([
    {
      id: 1,
      userName: 'Gregory Lewis',
      counter: { esg: 2, risk: 5 },
      avtartUrl: 'https://randomuser.me/api/portraits/men/99.jpg',
    },
    {
      id: 6,
      userName: 'Sue Nelson',
      counter: { esg: 0, risk: 7 },
      avtartUrl: 'https://randomuser.me/api/portraits/women/0.jpg',
    },
    {
      id: 2,
      userName: 'Dylan Long',
      counter: { esg: 2, risk: 3 },
      avtartUrl: 'https://randomuser.me/api/portraits/men/91.jpg',
    },
    {
      id: 3,
      userName: 'Veronica Jennings',
      counter: { esg: 1, risk: 0 },
      avtartUrl: 'https://randomuser.me/api/portraits/men/56.jpg',
    },
  ]);

  useEffect(() => {
    getAsyncStorage('investorProfile').then(investorProfileFromStorage => {
      setInvestorProfile(investorProfileFromStorage);
      setInvestorProfile(investorProfileFromStorage);
      if (investorProfileFromStorage == 1) {
        setRiskOneColourTone(1);
        setRiskTwoColourTone(2);
        setRiskThreeColourTone(3);
        setRiskFourColourTone(3);
        setRiskFiveColourTone(3);
      } else if (investorProfileFromStorage == 2) {
        setRiskOneColourTone(2);
        setRiskTwoColourTone(1);
        setRiskThreeColourTone(2);
        setRiskFourColourTone(3);
        setRiskFiveColourTone(3);
      } else if (investorProfileFromStorage == 3) {
        setRiskOneColourTone(3);
        setRiskTwoColourTone(2);
        setRiskThreeColourTone(1);
        setRiskFourColourTone(2);
        setRiskFiveColourTone(3);
      } else if (investorProfileFromStorage == 4) {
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
        if (srriProfileFromStorage == 0) {
          setSrriZeroColourTone(1);
          setSrriOneColourTone(2);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 1) {
          setSrriZeroColourTone(2);
          setSrriOneColourTone(1);
          setSrriTwoColourTone(2);
          setSrriThreeColourTone(3);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 2) {
          setSrriZeroColourTone(3);
          setSrriOneColourTone(2);
          setSrriTwoColourTone(1);
          setSrriThreeColourTone(1);
          setSrriFourColourTone(3);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 3) {
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(2);
          setSrriThreeColourTone(1);
          setSrriFourColourTone(2);
          setSrriFiveColourTone(3);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 4) {
          setSrriZeroColourTone(3);
          setSrriOneColourTone(3);
          setSrriTwoColourTone(3);
          setSrriThreeColourTone(2);
          setSrriFourColourTone(1);
          setSrriFiveColourTone(2);
          setSrriSixColourTone(3);
        } else if (srriProfileFromStorage == 5) {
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

  const getRiskProfileName = number => {
    if (number == 1) return t('Profile.Risk.RiskOut.ProfileTypes.n1');
    else if (number == 2) return t('Profile.Risk.RiskOut.ProfileTypes.n2');
    else if (number == 3) return t('Profile.Risk.RiskOut.ProfileTypes.n3');
    else if (number == 4) return t('Profile.Risk.RiskOut.ProfileTypes.n4');
    else return t('Profile.Risk.RiskOut.ProfileTypes.n5');
  };

  // 5 (Risk Profile) and 7 (SRRI Profile) classes for risks
  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.container}>
            <View style={styles.profileTopMainContainerView}>
              <View style={styles.topContainer}>
                <TouchableOpacity style={styles.avtartIconViewStyle}>
                  <Image
                    source={{
                      uri: 'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50',
                    }}
                    style={styles.profilePictureImg}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.counterMainViewStyle}
                  // onPress={() => navigation.navigate('Risk Profiling')}>
                  onPress={() => navigation.navigate('Risk New Profiling')}>
                  {/* onPress={() => navigation.navigate('CompleteProfileQueAnsScreen')}> */}
                  <Text style={styles.whiteTextStyle}>Risk Profile</Text>
                  <View style={styles.roundDotViewStyle}>
                    <Text style={styles.countTextStyle}>5</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.counterMainViewStyle}
                  // onPress={() => navigation.navigate('CompleteProfileQueAnsScreen')}>
                  // onPress={() => navigation.navigate('ESG Profiling')}>
                  onPress={() => navigation.navigate('ESG New Profiling')}>
                  <Text style={styles.whiteTextStyle}>
                    Sustainability Profile
                  </Text>
                  <View style={styles.roundDotViewStyle}>
                    <Text style={styles.countTextStyle}>5</Text>
                  </View>
                </TouchableOpacity>
              </View>
              <View style={{ paddingVertical: 10 }}>
                <View style={styles.secondViewStyle}>
                  <Text style={styles.whiteTextStyle}>Date of birth</Text>
                  <Text style={styles.orangeTextStyle}>21-12-1998</Text>
                </View>
                <View style={styles.secondViewStyle}>
                  <Text style={styles.whiteTextStyle}>Status</Text>
                  <Text style={styles.orangeTextStyle}>Sun</Text>
                </View>
              </View>
            </View>
            <View>
              <Image
                source={require('resources/img/profile-planets.png')}
                style={styles.planetPictureImg}
              /></View>
            <View style={styles.profileTopSecondContainerView}>
              <View style={styles.starViewStyle}>
                <Text style={styles.starTextStyle}>
                  Collected Stars:
                  <Text style={styles.starTotalStyle}>{` 255*`}</Text>
                </Text>
              </View>
              <TouchableOpacity
                style={styles.buttonViewStyle}
                // onPress={() => navigation.navigate('ESG Profiling')}>
                onPress={() => navigation.navigate('OptimiseProfileScreen')}>
                <Text style={styles.buttonTextStyle}>Collect More Stars</Text>
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'column', marginVertical: 15 }}>
              <Text style={styles.friendHintStyle}>Friends</Text>
              <FlatList
                contentContainerStyle={{
                  marginTop: 10,
                }}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                data={friendsList}
                renderItem={({ item, index }) => (
                  <View style={{ width: 100 }}>
                    <View style={styles.itemViewStyle}>
                      <View style={styles.avtartItemIconViewStyle}>
                        <Image
                          source={{
                            uri: item.avtartUrl,
                          }}
                          style={styles.profilePictureImg}
                        />
                      </View>
                      <View style={{ flexDirection: 'row' }}>
                        <View style={styles.esgViewContainer}>
                          <View style={styles.roundDotViewStyle}>
                            <Text style={styles.countTextStyle}>
                              {item.counter.esg}
                            </Text>
                          </View>
                          <Text style={styles.esgHintStyle}>ESG</Text>
                        </View>

                        <View style={styles.esgViewContainer}>
                          <View style={styles.roundDotViewStyle}>
                            <Text style={styles.countTextStyle}>
                              {item.counter.risk}
                            </Text>
                          </View>
                          <Text style={styles.esgHintStyle}>RISK</Text>
                        </View>
                      </View>
                    </View>
                    <Text style={styles.userNameStyle}>{item.userName}</Text>
                  </View>
                )}
              />
            </View>
            <TouchableOpacity style={styles.inventsmentBbuttonViewStyle}
              onPress={() => navigation.navigate('ESG Profiling')}
            >
              <Text style={styles.inventsmentButtonTextStyle}>
                Your Sustainability Investments
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollContainer: {
      paddingBottom: '10%',
    },
    topContainer: {
      width: '100%',
      justifyContent: 'center',
      flexDirection: 'row',
      backgroundColor: theme.PRIMARY_BORDER_COLOR,
      padding: '3.5%',
      borderRadius: 15,
    },
    profilePictureContainer: {
      flex: 1,
      backgroundColor: 'transparent',
      height: '100%',
      padding: '1%',
    },
    profilePictureImg: {
      flex: 1,
      width: null,
      height: null,
      resizeMode: 'contain',
    },
    planetPictureImg: {
      flex: 1,
      resizeMode: 'contain',
    },
    nameContainer: {
      flex: 4,
      width: '100%',
      alignItems: 'flex-start',
      paddingLeft: '2%',
    },
    name: {
      color: theme.PRIMARY_TEXT_COLOR,
    },
    job: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_STANDARD_SMALL,
    },
    symbolPictureContainer: {
      flex: 1,
      backgroundColor: 'transparent',
      height: '70%',
      marginRight: '2%',
    },
    symbolPictureImg: {
      flex: 1,
      width: null,
      height: null,
      resizeMode: 'contain',
    },
    riskProfile: {
      color: theme.PRIMARY_TEXT_COLOR,
    },
    middleContainer: {
      padding: '2%',
    },
    profileSection: {
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderBottomWidth: 1,
      paddingBottom: 0,
    },
    assessButton: {
      alignSelf: 'center',
      borderRadius: 10,
      width: '60%',
      alignItems: 'center',
      marginVertical: screenWidth * 0.05,
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
    },
    assessButtonText: {
      color: theme.BUTTON_TEXT_COLOR,
      fontSize: FONT_SIZE_LARGE,
    },
    viewHeaderStyle: {
      marginVertical: screenWidth * 0.01,
      flexDirection: 'row',
    },
    textHeaderNameStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
    },
    textHeaderValueStyle: {
      marginLeft: '2%',
      color: theme.PRIMARY_TEXT_COLOR,
    },
    textHeaderRiskProfileValueStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      marginBottom: '2%',
    },

    buttonViewStyle: {
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
      padding: '2.5%',
      paddingHorizontal: '5%',
    },
    buttonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
    },

    // TODO Revised
    profileTopMainContainerView: {
      width: '95%',
      alignSelf: 'center',
      flexDirection: 'column',
      borderColor: theme.RADIO_BUTTON_BACKGROUND_COLOR,
      borderRadius: 15,
      borderWidth: 1,
      marginVertical: 10,
      overflow: 'hidden',
    },
    avtartIconViewStyle: {
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.WHITE,
      width: 50,
      height: 50,
      overflow: 'hidden',
    },
    roundDotViewStyle: {
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderRadius: 100,
      borderWidth: 0,
      height: 25,
      width: 25,
      alignItems: 'center',
      alignContent: 'center',
      alignSelf: 'center',
      marginHorizontal: '3%',
    },
    counterMainViewStyle: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
    },
    countTextStyle: {
      color: theme.ORANGE_SUN,
      fontSize: FONT_SIZE_SMALL_15
    },
    hintTextStyle: {
      color: theme.WHITE,
    },
    secondViewStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: '3%',
      paddingVertical: '2%',
    },
    whiteTextStyle: { color: theme.WHITE },
    orangeTextStyle: { color: theme.ORANGE_SUN },

    profileTopSecondContainerView: {
      width: '95%',
      alignSelf: 'center',
      flexDirection: 'row',
      backgroundColor: theme.PRIMARY_BORDER_COLOR,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderRadius: 15,
      borderWidth: 1,
      marginVertical: 10,
      padding: '3%',
    },
    starViewStyle: {
      flex: 1,
      alignSelf: 'center',
    },
    starTextStyle: {
      color: theme.WHITE,
    },
    starTotalStyle: {
      color: theme.ORANGE_SUN,
      fontSize: FONT_SIZE_SMALL_15,
    },
    hintTextStyle: {
      color: theme.ORANGE_SUN,
      fontSize: FONT_SIZE_SMALL_15,
    },
    userNameStyle: {
      color: theme.WHITE,
      alignSelf: 'center',
    },
    esgViewContainer: {
      flexDirection: 'column',
      paddingHorizontal: '5%',
      alignItems: 'center',
    },
    esgHintStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_12,
      marginVertical: 5,
    },
    avtartItemIconViewStyle: {
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.WHITE,
      width: 50,
      height: 50,
      overflow: 'hidden',
      marginVertical: 10,
    },
    itemViewStyle: {
      alignSelf: 'center',
      backgroundColor: theme.PRIMARY_BORDER_COLOR,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderRadius: 15,
      borderWidth: 1,
      alignItems: 'center',
      marginVertical: 5,
      padding: '5%',
    },
    inventsmentBbuttonViewStyle: {
      width: '93%',
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.PRIMARY_BUTTON_COLOR,
      padding: '3.5%',
      marginVertical: 50,
    },
    inventsmentButtonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
    },
    buttonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL,
    },
    friendHintStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL,
      marginLeft: '3%',
    },
  });
