import React, { useEffect, useState, useCallback, useReducer } from 'react';
import { RefreshControl, Text, View, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native';
import { WHITE_DARK } from 'resources/styles/colours';
import { getAsyncStorage, setAsyncStorage } from 'src/util/StorageHelper';
import { GoalsProgressChart } from '../util/components/GoalProgressChart';
import { ScrollView } from 'react-native-gesture-handler';
import { ChangesModal, SafeExplanationModalAlertLetsGo, PensionExplanationModalAlertLetsGo, PropertyExplanationModalAlertLetsGo, SafeExplanationModalAlertOK, PropertyExplanationModalAlertOK, PensionExplanationModalAlertOK } from '../util/GoalsScreenModalAlert';
import { goalsReducer, initialState } from '../util/GoalsReducer';
import { useSelector } from 'react-redux';
import { getStyles } from "./styles";
import { useTranslation } from 'react-i18next';
import { goalEnum } from '../util/GoalsCalculationUtil';

// TODO: the below need to be retrieved from storage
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
const additionalGoalData = {
  labels: [], // optional, not being used currently
  data: [0]
}

const resetForDemo = () => { // for resetting for demo purpose
  setAsyncStorage('currentSrriStatus', null)
  .then(_ => {
    setAsyncStorage('currentOtherStatusAssets', null)
    .then(_ => {
      setAsyncStorage('srriRecommendations', null)
      .then(_ => {
        setAsyncStorage('safeRecommendations', null)
        .then(_ => {
          setAsyncStorage('propertyRecommendations', null)
          .then(_ => {
            setAsyncStorage('pensionRecommendations', null)
            .then(_ => {
              rsetAsyncStorage('additionalGoals', null)
              .then(_ => {
                return;
              })
            })
          })
        })
      })
    })
  })
}

export function Goals({ navigation }) {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(goalsReducer, initialState);
  const [additionalGoals, setAdditionalGoals] = useState(null);
  const [srriRecommendations, setSrriRecommendations] = useState(null);
  const [safeRecommendations, setSafeRecommendations] = useState(null);
  const [propertyRecommendations, setPropertyRecommendations] = useState(null);
  const [pensionRecommendations, setPensionRecommendations] = useState(null);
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
      getAsyncStorage('safeRecommendations')
      .then((safeRecommendationsFromStorage) => {
        setSafeRecommendations(safeRecommendationsFromStorage);
        getAsyncStorage('pensionRecommendations')
        .then((pensionRecommendationsFromStorage) => {
          setPensionRecommendations(pensionRecommendationsFromStorage);
          getAsyncStorage('propertyRecommendations')
          .then((propertyRecommendationsFromStorage) => {
            setPropertyRecommendations(propertyRecommendationsFromStorage);
            getAsyncStorage('additionalGoals')
            .then((additionalGoalsFromStorage) => {
              console.debug('additionalGoalsFromStorage');
              let additionalGoalsParsed = JSON.parse(additionalGoalsFromStorage);
              let tempData = []; // Make a new array
              if (additionalGoalsParsed != null) tempData = [...additionalGoalsParsed]; // Copy elements if array is not null
              setAdditionalGoals(tempData);
              console.debug(tempData);
              dispatch({ 
                type: 'LOAD_RECOMMENDATIONS', 
                srriRecommendations: srriRecommendationsFromStorage, 
                pensionRecommendations: pensionRecommendationsFromStorage, 
                propertyRecommendations: propertyRecommendationsFromStorage, 
                additionalGoals: tempData 
              }); // sets loading to false and sets states
            });
          });
        });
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
    {state.isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <View style={styles.mainContainer}>
          {state.srriRecommendations == null ? (
            <View>
              <Text style={styles.textHeader}>{t("Goals.noActiveGoals")}</Text>
              <View style={styles.viewInitialExplanation}>
                <Text style={styles.textInitialExplanation}>{t("Goals.initialExplanationNoGoals")}</Text>
              </View>
            </View>
          ) : (
            <View>
              <Text style={styles.textHeader}>{t("Goals.yourActiveGoals")}</Text>
              <View style={styles.viewInitialExplanation}>
                <Text style={styles.textInitialExplanation}>{t("Goals.initialExplanationGoals")}</Text>
                <Text style={styles.textInitialExplanation}>1) {t("Goals.initialExplanationGoalsPart1")}</Text>
                <Text style={styles.textInitialExplanation}>2) {t("Goals.initialExplanationGoalsPart2")}</Text>
                <Text style={styles.textInitialExplanation}>3) {t("Goals.initialExplanationGoalsPart3")}</Text>
                <Text style={styles.textInitialExplanation}>{t("Goals.initialExplanationGoalsFinalRemarks")}</Text>
              </View>
            </View>
          )}
          <View>
            <View style={styles.zieleView}>
              <View style={styles.topZieleView}>
                <Text style={styles.sichereZukunftTextHeader}>{t("Goals.secureFuture")}</Text>
                <View style={styles.pieChartsContainer}>
                  <View style={styles.pieChartContainer}>
                    <TouchableOpacity onPress={() => {
                      console.debug(`---state---`);
                      console.debug(state);
                      if (state.srriRecommendations == null) {
                        setSafeExplanationModalAlertEnabled(true);
                      } else {
                        setChangesModalAlertNextScreen(t("Goals.Screens.Safe"));
                        setChangesModalAlertEnabled(true);
                      }
                    }}>
                      <GoalsProgressChart data={safeData}></GoalsProgressChart>
                    </TouchableOpacity>
                    <View style={styles.subtitleView}>
                      <Text style={styles.subTitleText}>{t("Goals.safe")}</Text>
                      <TouchableOpacity style={styles.infoButton} onPress={() => {
                        setSafeInitialExplanationModalAlertEnabled(true);
                      }}>
                        <Text style={styles.infoButtonText}>i</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View style={styles.pieChartContainer}>
                    <TouchableOpacity onPress={() => {
                      if (state.srriRecommendations == null) {
                        setPropertyExplanationModalAlertEnabled(true);
                      } else {
                        setChangesModalAlertNextScreen(t("Goals.Screens.Property"));
                        setChangesModalAlertEnabled(true);
                      }
                    }}>
                      <GoalsProgressChart data={eigentumData}></GoalsProgressChart>
                    </TouchableOpacity>
                    <View style={styles.subtitleView}>
                      <Text style={styles.subTitleText}>{t("Goals.property")}</Text>
                      <TouchableOpacity style={styles.infoButton} onPress={() => {
                        setPropertyInitialExplanationModalAlertEnabled(true);
                      }}>
                        <Text style={styles.infoButtonText}>i</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View style={styles.pieChartContainer}>
                    <TouchableOpacity onPress={() => {
                      if (state.srriRecommendations == null) {
                        setPensionExplanationModalAlertEnabled(true);
                      } else {
                        setChangesModalAlertNextScreen(t("Goals.Screens.Pension"));
                        setChangesModalAlertEnabled(true);
                      }
                    }}>
                      <GoalsProgressChart data={renteData}></GoalsProgressChart>
                    </TouchableOpacity>
                    <View style={styles.subtitleView}>
                      <Text style={styles.subTitleText}>{t("Goals.pension")}</Text>
                      <TouchableOpacity style={styles.infoButton} onPress={() => {
                        setPensionInitialExplanationModalAlertEnabled(true);
                      }}>
                        <Text style={styles.infoButtonText}>i</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
              {state.additionalGoals != null && (
                <View style={styles.bottomZieleView}>
                  <Text style={styles.sichereZukunftTextHeader}>{t("Goals.other")}:</Text>
                  {
                    state.additionalGoals.map((item, index) => 
                      <View style={styles.pieChartContainer} key={index}>
                        <TouchableOpacity onPress={() => {
                        }}>
                          <GoalsProgressChart data={additionalGoalData}></GoalsProgressChart>
                        </TouchableOpacity>
                        <View style={styles.subtitleView}>
                          <Text style={styles.subTitleText}>{item.goalName}</Text>
                        </View>
                      </View>
                    )
                  }
                </View>
              )}
              {state.srriRecommendations != null && (
                <TouchableOpacity style={styles.addGoalButton} onPress={() => {
                  navigation.navigate(t("Goals.Screens.AdditionalGoal"));
                }}>
                  <Text style={styles.addGoalButtonText}>+</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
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
      )}
    </ScrollView>
  );
}