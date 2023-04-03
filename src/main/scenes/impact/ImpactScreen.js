import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Platform,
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
import {BottomSheet} from '../../components/BottomSheet';
import {MyAppBar} from '../../components/MyAppBar';
import {
  BALTIC_SEA,
  EBONY,
  EBONY_CLAY,
  GRAY_5,
  SWAMP,
  RED_ERROR,
  BLUE_NEPTUNE_DARK
} from '../../resources/styles/colours';
import {
  FONT_SIZE_SMALL_10,
  FONT_SIZE_SMALL_11,
  FONT_SIZE_SMALL_13,
  FONT_SIZE_SMALL_15,
} from '../../resources/styles/typography';
import {getAsyncStorage, setAsyncStorage} from '../../util/StorageHelper';
import {ProgressChart} from 'react-native-chart-kit';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import {GOLD_IMPACT_DARK} from '../../resources/styles/colours';
import Timer from './Timer';




export function ImpactScreen({route, navigation}) {
  const [isLoading, setLoading] = useState(false);
  const [isReassessClick, setIsReassessClick] = useState(false);
  const [isSuccessModalVisible, setSuccessModalVisible] = useState(false);
  const [selectedCount, setSelectedCount] = useState('-');
  const [progressList, setProgressList] = useState([]);
  const [amountList, setAmountList] = useState([]);
  const [dataList, setDataList] = useState([]);
  const [chartData, setChartData] = useState(null);
  const [portfolioList, setPortfolioList] = useState([]);
  const [investorProfile, setInvestorProfile] = useState(null);
  const [esgProfileScore, setEsgProfileScore] = useState('-');
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const [ScoreText , setScoreText] = useState()
  const [ESGText, setESGText] = useState()




  useEffect(()=>{

    getAsyncStorage('ESGRate').then(esgProfileScore => {
      console.log("esgScore1-", esgProfileScore)
      if (esgProfileScore === null || esgProfileScore === 'null') {
        setEsgProfileScore('-')
      } else {
        setEsgProfileScore(`${esgProfileScore}`)
        
       
      }
    });
  }, [])

  useEffect(() => {
    console.log("chart--",chartData)
    makeData();
    getAsyncStorage('esgScore').then(esgScore => {
      getAsyncStorage('portfolioList').then(portfolioList => {
        if (portfolioList){
          let tempAmount = [];
          let tempLabel = [];
          let themeColorsList = [

           
            theme.BLUE_EARTH,
            theme.GREEN_MERCURY,
            theme.YELLOW_SATURN,
            theme.BLUE_NEPTUNE,
            theme.GREEN_URANUS,

             theme.ORANGE_SUN,

            
             theme.GREEN_URANUS,
             theme.YELLOW_VENUS,
           
             theme.RED_MARS,
          

          ];
          setPortfolioList(portfolioList);
          for (let i = 0; i < portfolioList.length; i++) {
            const element = portfolioList[i];
            let amountData = element.amount / 100;
            tempAmount.push(amountData);
            tempLabel.push(element.name);
          }
          setAmountList(tempAmount);
          setDataList(tempLabel);
          let tempChartData = {
            labels: tempLabel,
            data: tempAmount,
            colors: themeColorsList,
          };
          console.log("tempChart",tempChartData)
          setChartData(tempChartData);
          
        }
      });
      if (esgScore === null || esgScore === 'null') {
        setEsgProfileScore('-');
      } else {
        if (esgScore < 9) {
          setEsgProfileScore(1);
        } else if (esgScore < 17) {
          setEsgProfileScore(2);
        } else if (esgScore < 25) {
          setEsgProfileScore(3);
        } else {
          setEsgProfileScore(4);
        }
      }
    });
    if (route.params !== undefined) {
      if (route.params.esgScore !== undefined) {
        const {esgScore, portfolioList} = route.params;
        console.log("nkcimpact",route.params)
        let esgProfileMeaning = '';
        setAsyncStorage('portfolioList', portfolioList).then(_ => {
          if (esgScore < 9) {
            esgProfileMeaning = 'RENDITE';
            setEsgProfileScore(1);
            setScoreText(t('Profile.ESG.ESGProfileMeaning.RENDITE'))
            setESGText(t('Profile.ESG.ESGout.successMSG'))
         
          } else if (esgScore < 17) {
            esgProfileMeaning = 'AUSSCHLUSS';
            setEsgProfileScore(2);
            setScoreText(t('Profile.ESG.ESGProfileMeaning.AUSSCHLUSS'))
            setESGText(t('Profile.ESG.ESGout.ausschluss'))
           
          } else if (esgScore < 25) {
            esgProfileMeaning = 'ERFOLG';
            setEsgProfileScore(3);
            setScoreText(t('Profile.ESG.ESGProfileMeaning.ERFOLG'))
            setESGText(t('Profile.ESG.ESGout.erfolg'))
           
          } else {
            esgProfileMeaning = 'IMPACT';        
            setEsgProfileScore(4);
            setScoreText(t('Profile.ESG.ESGProfileMeaning.IMPACT'))
            setESGText(t('Profile.ESG.ESGout.rendite'))
         
          }
          setAsyncStorage('esgScore', esgScore);
          setAsyncStorage('ESGRate', esgProfileScore)
          setAsyncStorage('esgProfile', esgProfileMeaning).then(() => {
            setSuccessModalVisible(true);
          });
        });
      }
    }
  }, [route.params, investorProfile, esgProfileScore]);

  const makeData = () => {
    var arr = [];
    for (let i = 1; i <= 4; i++) {
      let object = {
        id: i,
      };
      arr.push(object);
    }
    setProgressList(arr);
  };

  const renderProgessView = () => {
    let FinalRating = esgProfileScore;
    return progressList.map((item, index) => {
      return (
        <TouchableOpacity
          disabled
          key={index.toString()}
          style={styles.progressContainerStyle}
          onPress={() => setSelectedCount(index + 1)}>
          <View
            style={
              item.id <= FinalRating
                ? styles.filViewStyle
                : styles.emptyViewStyle
            }
            key={index.toString()}
          />
        </TouchableOpacity>
      );
    });
  };

  const checkAndOpen = () => {
    navigation.navigate('ImpactProfileScreen');
  };
  const getValueFromPercentage = item => {
    let amountData = item * 100;
    return Number(amountData).toFixed(0);
  };

  const renderItem = ({item, index}) => {
    const key = `${index}`;
    return (
      <View key={key} style={{flexDirection: 'row', marginBottom: 8}}>
        <View
          style={[
            styles.legendIconStyle,
            {
              backgroundColor: chartData.colors[index],
            },
          ]}
        />

        <Text style={styles.labelStyle}>{`${getValueFromPercentage(item)}% ${chartData.labels[index]
          }`}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={{flex: 1}} testID="@ImpactScreen">
      <View style={styles.container} testID="@Impact">
        <MyAppBar
          imageLeftStyle={{marginLeft: wp('2%')}}
          titleName={t('EarthScreen.impact')}
          titleNameStyle={styles.headerTextStyle}
          leftImage={require('../../resources/img/naturAlly-logo-dark.png')}
          onLeftImagePress={() => navigation.openDrawer()}
          rightFirstImage={require('../../resources/img/ic-chat.png')}
        />
        {isLoading ? (
          <ActivityIndicator size="large" style={styles.activityIndicator} />
        ) : (
          <View style={styles.container}>
            <LinearGradient
              style={styles.topContainer}
              angle={180}
              colors={[BALTIC_SEA, EBONY]}>
              <View style={styles.profileContainer}>
                <View style={styles.counterMainViewStyle}>
                  <Text style={styles.whiteTextStyle}>
                    {t('EarthScreen.sustainabilityProfile')}
                  </Text>
                  <View style={styles.roundDotViewStyle}>
                    <LinearGradient
                      style={styles.linearGradientContainer}
                      angle={180}
                      colors={[BALTIC_SEA, EBONY]}>
                      <Text style={[styles.countTextStyle, styles.countStyle]}>
                        {esgProfileScore}
                      </Text>
                    </LinearGradient>
                  </View>
                </View>
              </View>
            </LinearGradient>

            {esgProfileScore !== '-' ? (
              <Text style={styles.reassessMsgStyle}>
                {t('EarthScreen.reassessMsg')}
              </Text>
            ) : null}
            <TouchableOpacity
              testID="@Button"
              style={[styles.assessButtonViewStyle]}
              onPress={() => checkAndOpen()}>
              <Text
                style={[
                  styles.investmentButtonTextStyle,
                  {color: theme.WHITE},
                ]}>
                {esgProfileScore !== '-'
                  ? t('EarthScreen.ReAssess')
                  : t('EarthScreen.Assess')}
              </Text>
            </TouchableOpacity>
            
{/* <Timer/> */}

            <TouchableOpacity
              style={[styles.investmentButtonViewStyle, styles.buttonDisabled]}
              activeOpacity={1}
              disabled={true}
              onPress={() => { }}>
              <Text style={styles.investmentButtonTextStyle}>
                {t('EarthScreen.CompleteSustainabilityProfile')}
              </Text>
            </TouchableOpacity>
            {chartData && (
              <View style={styles.chartContainer} testID="@ProgressContainer">
                <ProgressChart
                  data={chartData}
                  width={Dimensions.get('window').width / 2}
                  height={200}
                  strokeWidth={6}
                  radius={22}
                  withCustomBarColorFromData={true}
                  chartConfig={{
                    backgroundColor: 'transparent',
                    backgroundGradientFrom: theme.BG_BLACK,
                    backgroundGradientTo: theme.BG_BLACK,
                    decimalPlaces: 2, // optional, defaults to 2dp
                    propsForLabels: {fill: theme.WHITE},
                    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`, // dark RED_MARS
                    style: {},
                  }}
                  style={{margin: 2}}
                  hasLegend={false}
                  hideLegend={true}
                />

                <FlatList
                  style={styles.flatListStyle}
                  horizontal={false}
                  scrollEnabled={true}
                  pagingEnabled={false}
                  data={chartData.data}
                  renderItem={renderItem}
                />
              </View>
            )}
          </View>
        )}
      </View>
      {isSuccessModalVisible && (
        <BottomSheet
          show={isSuccessModalVisible}
          onOuterClick={() => setSuccessModalVisible(false)}>
          <LinearGradient
            colors={[EBONY_CLAY, SWAMP, GRAY_5]}
            style={styles.modalView}>
            <View style={styles.socialContainer}>
              <View style={styles.successMsgContainer}>
                <Image
                  testID="@Image"
                  source={require('../../resources/img/image_blue_bg_border.png')}
                  style={styles.imgRoundStyle}
                />
                <Text style={styles.successMsgStyle}>
                  {t('EarthScreen.successSustainbilityProfile')}
                  {/* {ESGText} */}
                </Text>
              </View>
            </View>
            <Text style={styles.bottomSheetRiskText}>
              {t('EarthScreen.sustainabilityProfile')}
            </Text>
            <View style={styles.conservativeContainer}>
              <Text style={styles.conservativeTextStyle}>
                {`${esgProfileScore} - ${ScoreText}`}
              </Text>
              <Text style={styles.outOfMsgStyle}>
                {`${esgProfileScore} ${t('EarthScreen.outOf')} 4`}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
              }}>
              {renderProgessView()}
            </View>
            <Text style={styles.reassessBottomMsgStyle}>
              {t('EarthScreen.reassessMsg')}
            </Text>

            <TouchableOpacity
              style={styles.investmentButtonViewStyle}
              onPress={() => setSuccessModalVisible(!isSuccessModalVisible)}>
              <Text
                style={[
                  styles.investmentButtonTextStyle,
                  { color: theme.WHITE },
                ]}>
                {t('EarthScreen.done')}
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </BottomSheet>
      )}
    </SafeAreaView>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    flatListStyle: {
      marginHorizontal: wp('1%'),
    },
    chartContainer: {
      alignSelf: 'center',
      borderRadius: 8,
      backgroundColor: theme.BG_BLACK,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: wp('92%'),
      marginVertical: hp('1%'),
    },
    legendIconStyle: {
      height: 15,
      width: 15,
      borderRadius: 15,
    },
    scrollContainer: {
      paddingBottom: hp('2%'),
    },
    activityIndicator: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    profileTopMainContainerView: {
      width: wp('95%'),
      alignSelf: 'center',
      flexDirection: 'column',
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderRadius: 15,
      borderWidth: wp('0.4%'),
      overflow: 'hidden',
    },
    topContainer: {
      width: wp('95%'),
      flexDirection: 'row',
      backgroundColor: theme.PRIMARY_BORDER_COLOR,
      borderRadius: 10,
      borderColor: theme.GREDIENT_GREY_BORDER,
      padding: hp('2%'),
      alignSelf: 'center',
    },
    whiteTextStyle: {
      color: theme.WHITE,
      marginHorizontal: wp('1%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    linearGradientContainer: {
      padding: wp('3%'),
      alignItems: 'center',
    },
    roundDotViewStyle: {
      borderRadius: 15,
      borderWidth: wp('0.4%'),
      borderColor: theme.PRIMARY_BORDER_COLOR,
      overflow: 'hidden',
    },
    counterMainViewStyle: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    countTextStyle: {
      color: theme.BLUE_EARTH,
      fontSize: FONT_SIZE_SMALL_15,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    countStyle: {
      position: 'absolute',
      alignSelf: 'center',
      top: 2,
    },
    assessButtonViewStyle: {
      width: wp('93%'),
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.BLUE_EARTH,
      padding: wp('3.5%'),
      marginBottom: hp('1.5%'),
      marginTop: hp('3%'),
    },
    investmentButtonViewStyle: {
      width: wp('93%'),
      alignSelf: 'center',
      borderRadius: 8,
      alignItems: 'center',
      backgroundColor: theme.BLUE_EARTH,
      padding: wp('3.5%'),
      marginVertical: hp('1.5%'),
    },
    labelStyle: {
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_11,
      marginHorizontal: 4,
      flex: 1,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    investmentButtonTextStyle: {
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    buttonDisabled: {
      backgroundColor: theme.SECONDARY_BUTTON_COLOR,
    },

    reassessMsgStyle: {
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_SMALL_13,
      marginHorizontal: wp('4%'),
      marginVertical: hp('2%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    modalView: {
      width: wp('100%'),
      position: 'absolute',
      bottom: 0,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      padding: wp('4%'),
      alignItems: 'center',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 10,
    },
    shareTextStyle: {
      alignSelf: 'flex-start',
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
    },
    socialContainer: {
      flexDirection: 'column',
      width: wp('92%'),
      marginVertical: hp('0.7%'),
    },
    imgRoundStyle: {
      width: wp('10%'),
      height: wp('10%'),
    },
    bottomSheetRiskText: {
      alignSelf: 'flex-start',
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      marginVertical: hp('1%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    reassessBottomMsgStyle: {
      color: theme.GREY_TEXT,
      fontSize: FONT_SIZE_SMALL_13,
      marginVertical: hp('0.5%'),
      width: wp('92%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    outOfMsgStyle: {
      alignSelf: 'flex-start',
      color: theme.BLUE_EARTH,
      fontSize: FONT_SIZE_SMALL_15,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    conservativeTextStyle: {
      alignSelf: 'flex-start',
      color: theme.GREY_TEXT,
      fontSize: FONT_SIZE_SMALL_15,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    conservativeContainer: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      width: wp('92%'),
      marginVertical: hp('1%'),
    },
    successMsgContainer: {
      flexDirection: 'row',
      width: wp('92%'),
    },
    successMsgStyle: {
      flex: 1,
      marginLeft: wp('3%'),
      alignSelf: 'flex-start',
      color: theme.WHITE,
      fontSize: FONT_SIZE_SMALL_15,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    filViewStyle: {
      width: wp('18%'),
      borderRadius: wp('10%'),
      height: hp('2%'),
      backgroundColor: theme.BLUE_EARTH,
      marginHorizontal: wp('0.5%'),
    },
    emptyViewStyle: {
      width: wp('18%'),
      borderRadius: wp('10%'),
      borderWidth: wp('0.4%'),
      borderColor: theme.SECONDARY_BUTTON_COLOR,
      height: hp('2%'),
      alignSelf: 'center',
      marginHorizontal: wp('0.5%'),
    },
    progressContainerStyle: {
      marginVertical: hp('1.5%'),
      width: wp('92%'),
      flex: 1,
    },
    headerTextStyle: {
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    profileContainer: {
      flex: 1,
      alignSelf: 'center',
    },
  });
