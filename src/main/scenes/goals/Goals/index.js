import React, { useState, useEffect, useCallback, useReducer } from "react";
import { Text, View, ScrollView, TouchableOpacity, RefreshControl, Image } from "react-native";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./styles";
import { getAsyncStorage, setAsyncStorage } from 'src/util/StorageHelper';
import Button from "../../components/Button";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { WHITE_DARK, PINK } from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { FONT_SIZE_SMALL,BORDER_RADIUS_1 } from "resources/styles/typography";
import SpinnerBarCard from "../../components/SpinnerBarCard";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChangesModal, SafeExplanationModalAlertLetsGo, PensionExplanationModalAlertLetsGo, PropertyExplanationModalAlertLetsGo, SafeExplanationModalAlertOK, PropertyExplanationModalAlertOK, PensionExplanationModalAlertOK } from '../util/GoalsScreenModalAlert';
import { goalsReducer, initialState } from '../util/GoalsReducer';

const safeData = {
  labels: [], // optional, not being used currently
  data: [0.25]
}
const eigentumData = {
  labels: [], // optional, not being used currently
  data: [0]
}
const renteData = {
  labels: [], // optional, not being used currently
  data: [0]
}

const resetForDemo = () => { // for resetting for demo purpose
  // setAsyncStorage('currentSrriStatus', null)
  // .then(_ => {
  //   setAsyncStorage('currentOtherStatus', null)
  //   .then(_ => {
  //     setAsyncStorage('srriRecommendations', null)
  //     .then(_ => {
  //       setAsyncStorage('propertyRecommendations', null)
  //       .then(_ => {
  //         setAsyncStorage('pensionRecommendations', null)
  //         .then(_ => {
  //           setAsyncStorage('personalGoals', null)
  //           .then(_ => {
  //             return;
  //           })
  //         })
  //       })
  //     })
  //   })
  // })
}

export function Goals({ navigation }) {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);
  // const [changesModalAlertEnabled, setChangesModalAlertEnabled] = useState(false);
  // const [changesModalAlertNextScreen, setChangesModalAlertNextScreen] = useState(null);
  // const [safeExplanationModalAlertEnabled, setSafeExplanationModalAlertEnabled] = useState(false);
  // const [propertyExplanationModalAlertEnabled, setPropertyExplanationModalAlertEnabled] = useState(false);
  // const [pensionExplanationModalAlertEnabled, setPensionExplanationModalAlertEnabled] = useState(false);
  // const [safeInitialExplanationModalAlertEnabled, setSafeInitialExplanationModalAlertEnabled] = useState(false);
  // const [propertyInitialExplanationModalAlertEnabled, setPropertyInitialExplanationModalAlertEnabled] = useState(false);
  // const [pensionInitialExplanationModalAlertEnabled, setPensionInitialExplanationModalAlertEnabled] = useState(false);
  const [state, dispatch] = useReducer(goalsReducer, initialState);
  const [personalGoals, setPersonalGoals] = useState(null);
  const [srriRecommendations, setSrriRecommendations] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [changesModalAlertEnabled, setChangesModalAlertEnabled] = useState(false);
  const [changesModalAlertNextScreen, setChangesModalAlertNextScreen] = useState(null);
  const [safeExplanationModalAlertEnabled, setSafeExplanationModalAlertEnabled] = useState(false);
  const [propertyExplanationModalAlertEnabled, setPropertyExplanationModalAlertEnabled] = useState(false);
  const [pensionExplanationModalAlertEnabled, setPensionExplanationModalAlertEnabled] = useState(false);
  const [safeInitialExplanationModalAlertEnabled, setSafeInitialExplanationModalAlertEnabled] = useState(false);
  const [propertyInitialExplanationModalAlertEnabled, setPropertyInitialExplanationModalAlertEnabled] = useState(false);
  const [pensionInitialExplanationModalAlertEnabled, setPensionInitialExplanationModalAlertEnabled] = useState(false);
  
  const onRefreshControlPulled = useCallback(() => {
    dispatch({ type: 'REFRESH' }) // sets refreshing to true
    unloadRecommendations(); // for demo purposes
    // loadRecommendations(); 
  }, []);

  const loadRecommendations = () => {
    console.log('loading Recommendations');
    getAsyncStorage('srriRecommendations')
    .then((srriRecommendationsFromStorage) => {
      setSrriRecommendations(srriRecommendationsFromStorage);
      getAsyncStorage('personalGoals')
      .then((personalGoalsFromStorage) => {
        setPersonalGoals(personalGoalsFromStorage);
        dispatch({ type: 'LOAD_RECOMMENDATIONS', srriRecommendations: srriRecommendationsFromStorage, personalGoals: personalGoalsFromStorage }); // sets loading to false and sets states
      });
    });
  }

  const unloadRecommendations = () => {
    console.log('unloading Recommendations');
    resetForDemo(); // to be removed
    dispatch({ type: 'UNLOAD_RECOMMENDATIONS'}); // sets loading to false and sets states
  }
  
  useEffect(() => {
    // to run whenever screen is loading
    const unsubscribe = navigation.addListener('focus', () => {
      loadRecommendations()
    });
    return unsubscribe;
  }, [navigation]);
  
  
  return (
    <View style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}} 
        keyboardShouldPersistTaps='handled' 
        refreshControl={
          <RefreshControl
            tintColor={WHITE_DARK}
            refreshing={state.isRefreshing}
            value={state.srriRecommendations}
            onRefresh={onRefreshControlPulled}
          />
        } 
      >
      
      
        <View style={styles.headingTextContainer}>
          <Text style={styles.headingText}>My active goals</Text>
        </View>
       
       
        <View style={styles.cardHeadingContainer}>
          <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>Secure future:</Text>
        </View>
       
       
        <View style={styles.spinnerCardContainer}>
          <ScrollView horizontal={true}>
            <TouchableOpacity style={{ width: wp("43%")}}>
              <TouchableOpacity style={styles.infoContainer} onPress={() => {
                  setSafeInitialExplanationModalAlertEnabled(true);
              }}>
                <Text style={{color:PINK,textAlign:'center'}}>i</Text>
              </TouchableOpacity>
              <SpinnerBarCard
                statusText="7500€"
                savingContributionText="700€"
                percentValue="100"
                percentTitle="Safe"
                data={safeData}
                // onSpinnerPress={()=>{
                //   setChangesModalAlertNextScreen(t("Goals.Screens.Safe"));
                //   setChangesModalAlertEnabled(true);
                // }}
                onSpinnerPress={()=>{
                    if (state.srriRecommendations == null) {
                      setSafeExplanationModalAlertEnabled(true);
                    } else {
                      setChangesModalAlertNextScreen(t("Goals.Screens.Safe"));
                      setChangesModalAlertEnabled(true);
                    }
                }}
              />
            </TouchableOpacity>
            <View style={{marginLeft:hp('1%')}}></View>
            <TouchableOpacity style={{ width: wp("43%") }}>
              <TouchableOpacity style={styles.infoContainer} onPress={() => {
                 setPropertyInitialExplanationModalAlertEnabled(true);
              }}>
                <Text style={{color:PINK,textAlign:'center'}}>i</Text>
              </TouchableOpacity>
              <SpinnerBarCard
                statusText="7500€"
                savingContributionText="700€"
                percentValue="75"
                percentTitle="Property"
                data={eigentumData}
                onSpinnerPress={()=>{
                  if (state.srriRecommendations == null) {
                    setPropertyExplanationModalAlertEnabled(true);
                  } else {
                    setChangesModalAlertNextScreen(t("Goals.Screens.Property"));
                    setChangesModalAlertEnabled(true);
                  }
                }}
              />
            </TouchableOpacity>
            <View style={{marginLeft:hp('1%')}}></View>
            <TouchableOpacity style={{ width: wp("43%") }}>
              <TouchableOpacity style={styles.infoContainer} onPress={() => {
                  setPensionInitialExplanationModalAlertEnabled(true);
              }}>
                <Text style={{color:PINK,textAlign:'center'}}>i</Text>
              </TouchableOpacity>
              <SpinnerBarCard
                statusText="7500€"
                savingContributionText="700€"
                percentValue="75"
                percentTitle="Pension"
                data={renteData}
                onSpinnerPress={()=>{
                  if (state.srriRecommendations == null) {
                    setPensionExplanationModalAlertEnabled(true);
                  } else {
                    setChangesModalAlertNextScreen(t("Goals.Screens.Pension"));
                    setChangesModalAlertEnabled(true);
                  }
                }}
              />
            </TouchableOpacity>
          </ScrollView>
        </View>
        <View style={[styles.cardHeadingContainer, { marginTop: hp("4%") }]}>
          <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>Other:</Text>
        </View>
        <View style={styles.spinnerCardContainer}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View style={{ width: wp("43%") }}>
              <TouchableOpacity style={styles.infoContainer}>
                <Text style={{color:PINK,textAlign:'center'}}>i</Text>
              </TouchableOpacity>
              <SpinnerBarCard
                statusText="7500€"
                savingContributionText="700€"
                percentValue="35"
                percentTitle="Boat"
                data={renteData}
                onSpinnerPress={()=>{
                  if (state.srriRecommendations == null) {
                    setPensionExplanationModalAlertEnabled(true);
                  } else {
                    setChangesModalAlertNextScreen(t("Goals.Screens.Pension"));
                    setChangesModalAlertEnabled(true);
                  }
                }}
              />
            </View>
            <View 
              style={{ 
                width: wp("43%"),
                borderColor: theme.SECONDARY_BACKGROUND_COLOR,
                borderWidth: 1,
                borderRadius: BORDER_RADIUS_1,
                backgroundColor:'#141414',
                justifyContent:'center'
              }}
            >
              <TouchableOpacity 
                style={{alignSelf:'center',width:wp('14%')}}
                onPress={() => {
                  navigation.navigate("Additional Goal", {
                  });
                }}
              >
                <Image 
                  source={require("resources/img/plus-icon.png")}
                  style={{
                    width:wp('14%'),
                    height:wp('14%'),
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={{width:wp('90%'),alignSelf:'center',marginTop:hp('4%')}}>
          <Text style={{color:theme.PRIMARY_TEXT_COLOR}}>Overall View:</Text>
        </View>

        <View style={styles.inputSubButtonContainer}>
          <View style={styles.inputSubContainer1}>
            <Text style={styles.text1}>
             Optimum: Start all targets
            </Text>
          </View>
          <View style={styles.inputSubContainer2}>
            <Text style={styles.text2}>
              665€
            </Text>
          </View>
        </View>

        <View style={styles.inputSubButtonContainer}>
          <View style={styles.inputSubContainer1}>
            <Text style={styles.text1}>
            Safe
            </Text>
          </View>
          <View style={styles.inputSubContainer2}>
            <Text style={styles.text2}>
            7,500€
            </Text>
          </View>
        </View>

        <View style={styles.inputSubButtonContainer}>
          <View style={styles.inputSubContainer1}>
            <Text style={styles.text1}>
            Property
            </Text>
          </View>
          <View style={styles.inputSubContainer2}>
            <Text style={styles.text2}>
            5,000€
            </Text>
          </View>
        </View>

        <View style={styles.inputSubButtonContainer}>
          <View style={styles.inputSubContainer1}>
            <Text style={styles.text1}>
            Pension
            </Text>
          </View>
          <View style={styles.inputSubContainer2}>
            <Text style={styles.text2}>
            1,500€
            </Text>
          </View>
        </View>

        <View style={styles.inputSubButtonContainer}>
          <View style={styles.inputSubContainer1}>
            <Text style={styles.text1}>
            Safe & Property
            </Text>
          </View>
          <View style={styles.inputSubContainer2}>
            <Text style={styles.text2}>
            12,500€
            </Text>
          </View>
        </View>

        <View style={{marginTop:wp('20%')}}>
        </View>
        
        <View style={styles.buttonContainer}>
          <Button
            backgroundColor={PINK}
            btnTitle="COMPLETE"
            navigation={navigation}
            //onPressData={()=>c}
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
          </View>

      </ScrollView>

      {changesModalAlertEnabled && (
            <ChangesModal
              navigation={navigation} 
              modalAlertEnabled={changesModalAlertEnabled} 
              setModalAlertEnabled={setChangesModalAlertEnabled} 
              modalAlertNextScreen={changesModalAlertNextScreen}
            />
          )}
          {safeExplanationModalAlertEnabled && (
            <SafeExplanationModalAlertLetsGo 
              navigation={navigation} 
              modalAlertEnabled={safeExplanationModalAlertEnabled} 
              setModalAlertEnabled={setSafeExplanationModalAlertEnabled} 
            />
          )}
          {propertyExplanationModalAlertEnabled && (
            <PropertyExplanationModalAlertLetsGo 
              navigation={navigation} 
              modalAlertEnabled={propertyExplanationModalAlertEnabled} 
              setModalAlertEnabled={setPropertyExplanationModalAlertEnabled} 
            />
          )}
          {pensionExplanationModalAlertEnabled && (
            <PensionExplanationModalAlertLetsGo
              navigation={navigation} 
              modalAlertEnabled={pensionExplanationModalAlertEnabled} 
              setModalAlertEnabled={setPensionExplanationModalAlertEnabled} 
            />
          )}
          {safeInitialExplanationModalAlertEnabled && (
            <SafeExplanationModalAlertOK
              modalAlertEnabled={safeInitialExplanationModalAlertEnabled} 
              setModalAlertEnabled={setSafeInitialExplanationModalAlertEnabled} 
            />
          )}
          {propertyInitialExplanationModalAlertEnabled && (
            <PropertyExplanationModalAlertOK
              modalAlertEnabled={propertyInitialExplanationModalAlertEnabled} 
              setModalAlertEnabled={setPropertyInitialExplanationModalAlertEnabled} 
            />
          )}
          {pensionInitialExplanationModalAlertEnabled && (
            <PensionExplanationModalAlertOK
              modalAlertEnabled={pensionInitialExplanationModalAlertEnabled} 
              setModalAlertEnabled={setPensionInitialExplanationModalAlertEnabled} 
            />
          )}
    </View>
  );
}












// import React, { useState } from "react";
// import { Text, View, ScrollView, TouchableOpacity } from "react-native";

// import { useTranslation } from "react-i18next";
// import { useSelector } from "react-redux";
// import { getStyles } from "./style";

// import CheckboxSmallCard from "../../components/CheckboxCard/CheckboxSmallCard";
// import Button from "../../components/Button";
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from "react-native-responsive-screen";
// import { WHITE_DARK, PINK } from "resources/styles/colours";
// import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
// import { FONT_SIZE_SMALL } from "resources/styles/typography";
// import SpinnerBarCard from "../../components/SpinnerBarCard";
// import { SafeAreaView } from "react-native-safe-area-context";

// export function Goals({ navigation }) {
//   const theme = useSelector((state) => state.ThemeReducer.theme);
//   const { t } = useTranslation();
//   const styles = getStyles(theme);
  
//   return (
//     <View style={styles.safeArea}>
//       <ScrollView>
//         <View style={styles.headingTextContainer}>
//           <Text style={styles.headingText}>{t('Goals.summaryGoals.headingText')}</Text>
//         </View>
//         <View style={styles.cardHeadingContainer}>
//           <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>{t('Goals.summaryGoals.textHeadingOne')}</Text>
//         </View>
//         <View style={styles.spinnerCardContainer}>
//           <ScrollView>
//           <View
//             style={{ flexDirection: "row", justifyContent: "space-between" }}
//           >
//             <View style={{ width: wp("43%") }}>
//               <SpinnerBarCard
//                 statusText="7500€"
//                 savingContributionText="700€"
//                 percentValue="100"
//                 percentTitle="Safe"
//               />
//             </View>
//             <View style={{ width: wp("43%") }}>
//               <SpinnerBarCard
//                 statusText="7500€"
//                 savingContributionText="700€"
//                 percentValue="75"
//                 percentTitle="Property"
//               />
//             </View>
//           </View>
//           </ScrollView>
//         </View>
//         <View style={[styles.cardHeadingContainer, { marginTop: hp("4%") }]}>
//           <Text style={{ color: theme.PRIMARY_TEXT_COLOR }}>{t('Goals.summaryGoals.textHeadingTwo')}</Text>
//         </View>
//         <View style={styles.spinnerCardContainer}>
//           <View
//             style={{ flexDirection: "row", justifyContent: "space-between" }}
//           >
//             <View style={{ width: wp("43%") }}>
//               <SpinnerBarCard
//                 statusText="7500€"
//                 savingContributionText="700€"
//                 percentValue="35"
//                 percentTitle="Moritz"
//               />
//             </View>
//           </View>
//         </View>
//         <TouchableOpacity onPress={()=>navigation.navigate('MyFamily')} style={{backgroundColor:'grey',alignSelf:'center'}}><Text>next</Text></TouchableOpacity>
//         <View style={{ marginTop: hp("2%") }}></View>
//       </ScrollView>
//     </View>
//   );
// }


