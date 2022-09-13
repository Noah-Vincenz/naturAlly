import React, {useEffect, useState, useCallback, useReducer} from 'react';
import {
  RefreshControl,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  TextInput,
} from 'react-native';
import {WHITE_DARK} from 'resources/styles/colours';
import {getAsyncStorage, setAsyncStorage} from 'src/util/StorageHelper';
import {GoalsProgressChart} from '../util/components/GoalProgressChart';
import {ScrollView} from 'react-native-gesture-handler';
import {
  ChangesModal,
  SafeExplanationModalAlertLetsGo,
  PensionExplanationModalAlertLetsGo,
  PropertyExplanationModalAlertLetsGo,
  SafeExplanationModalAlertOK,
  PropertyExplanationModalAlertOK,
  PensionExplanationModalAlertOK,
} from '../util/GoalsScreenModalAlert';
import {goalsReducer, initialState} from '../util/GoalsReducer';
import {useSelector} from 'react-redux';
import {getStyles} from './styles';
import {useTranslation} from 'react-i18next';
import {goalEnum} from '../util/GoalsCalculationUtil';

// TODO: the below need to be retrieved from storage
const safeData = {
  labels: [], // optional, not being used currently
  data: [0.25],
};
const eigentumData = {
  labels: [], // optional, not being used currently
  data: [0],
};
const renteData = {
  labels: [], // optional, not being used currently
  data: [0],
};
const additionalGoalData = {
  labels: [], // optional, not being used currently
  data: [0],
};

const resetForDemo = () => {
  // for resetting for demo purpose
  setAsyncStorage('currentSrriStatus', null).then(_ => {
    setAsyncStorage('currentOtherStatusAssets', null).then(_ => {
      setAsyncStorage('srriRecommendations', null).then(_ => {
        setAsyncStorage('safeRecommendations', null).then(_ => {
          setAsyncStorage('propertyRecommendations', null).then(_ => {
            setAsyncStorage('pensionRecommendations', null).then(_ => {
              rsetAsyncStorage('additionalGoals', null).then(_ => {
                return;
              });
            });
          });
        });
      });
    });
  });
};

export function Goals({navigation}) {
  const isNewDesign = true;
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const [state, dispatch] = useReducer(goalsReducer, initialState);
  const [additionalGoals, setAdditionalGoals] = useState(null);
  const [srriRecommendations, setSrriRecommendations] = useState(null);
  const [safeRecommendations, setSafeRecommendations] = useState(null);
  const [propertyRecommendations, setPropertyRecommendations] = useState(null);
  const [pensionRecommendations, setPensionRecommendations] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [changesModalAlertEnabled, setChangesModalAlertEnabled] =
    useState(false);
  const [changesModalAlertNextScreen, setChangesModalAlertNextScreen] =
    useState(null);
  const [
    safeExplanationModalAlertEnabled,
    setSafeExplanationModalAlertEnabled,
  ] = useState(false);
  const [
    propertyExplanationModalAlertEnabled,
    setPropertyExplanationModalAlertEnabled,
  ] = useState(false);
  const [
    pensionExplanationModalAlertEnabled,
    setPensionExplanationModalAlertEnabled,
  ] = useState(false);
  const [
    safeInitialExplanationModalAlertEnabled,
    setSafeInitialExplanationModalAlertEnabled,
  ] = useState(false);
  const [
    propertyInitialExplanationModalAlertEnabled,
    setPropertyInitialExplanationModalAlertEnabled,
  ] = useState(false);
  const [
    pensionInitialExplanationModalAlertEnabled,
    setPensionInitialExplanationModalAlertEnabled,
  ] = useState(false);
  const [implementModalAlertEnabled, setImplementModalAlertEnabled] =
    useState(false);

  const onRefreshControlPulled = useCallback(() => {
    dispatch({type: 'REFRESH'}); // sets refreshing to true
    unloadRecommendations(); // for demo purposes
    // loadRecommendations();
  }, []);

  const secureGoalsData = [
    {
      name: t('Goals.Screens.Safe'),
      goalAmount: 20000,
      balance: 5,
      monthlyContribution: 500,
    },
    {
      name: t('Goals.Screens.Property'),
      goalAmount: 50000,
      balance: 25,
      monthlyContribution: 100,
    },
    {
      name: t('Goals.Screens.Pension'),
      goalAmount: 40000,
      balance: 65,
      monthlyContribution: 300,
    },
  ];

  const prioritiesData = [
    {
      name: t('Goals.GoalScreen.optimum'),
      value: '37,500€',
      isSelected: false,
    },
    {
      name: t('Goals.Screens.Safe'),
      value: '7,500€',
      isSelected: false,
    },
    {
      name: t('Goals.Screens.Property'),
      value: '5,000€',
      isSelected: false,
    },
    {
      name: t('Goals.Screens.Pension'),
      value: '7,500€',
      isSelected: false,
    },
    {
      name: `${t('Goals.Screens.Safe')} & ${t('Goals.Screens.Property')}`,
      value: '12,500€',
      isSelected: false,
    },
    {
      name: `${t('Goals.Screens.Property')} & ${t('Goals.Screens.Pension')}`,
      value: '12,500€',
      isSelected: false,
    },
    {
      name: `${t('Goals.Screens.Safe')} & ${t('Goals.Screens.Pension')}`,
      value: '15,000€',
      isSelected: false,
    },
    {
      name: t('Goals.GoalScreen.otherGoals'),
      value: '17,500€',
      isSelected: false,
    },
  ];

  const onPressIcon = name => {
    if (name == t('Goals.Screens.Pension')) {
      setPensionExplanationModalAlertEnabled(true);
    } else if (name == t('Goals.Screens.Property')) {
      setPropertyExplanationModalAlertEnabled(true);
    } else {
      setSafeExplanationModalAlertEnabled(true);
    }
  };

  const onPressGoal = name => {
    if (name == t('Goals.Screens.Pension')) {
      setChangesModalAlertNextScreen(t('Goals.Screens.Pension'));
    } else if (name == t('Goals.Screens.Property')) {
      setChangesModalAlertNextScreen(t('Goals.Screens.Property'));
    } else {
      setChangesModalAlertNextScreen(t('Goals.Screens.Safe'));
    }
    setChangesModalAlertEnabled(true);
  };

  const loadRecommendations = () => {
    console.log('loading Recommendations');
    getAsyncStorage('srriRecommendations').then(
      srriRecommendationsFromStorage => {
        setSrriRecommendations(srriRecommendationsFromStorage);
        getAsyncStorage('safeRecommendations').then(
          safeRecommendationsFromStorage => {
            setSafeRecommendations(safeRecommendationsFromStorage);
            getAsyncStorage('pensionRecommendations').then(
              pensionRecommendationsFromStorage => {
                setPensionRecommendations(pensionRecommendationsFromStorage);
                getAsyncStorage('propertyRecommendations').then(
                  propertyRecommendationsFromStorage => {
                    setPropertyRecommendations(
                      propertyRecommendationsFromStorage,
                    );
                    getAsyncStorage('additionalGoals').then(
                      additionalGoalsFromStorage => {
                        console.debug('additionalGoalsFromStorage');
                        let additionalGoalsParsed = JSON.parse(
                          additionalGoalsFromStorage,
                        );
                        let tempData = []; // Make a new array
                        if (additionalGoalsParsed != null)
                          tempData = [...additionalGoalsParsed]; // Copy elements if array is not null
                        setAdditionalGoals(tempData);
                        console.debug(tempData);
                        dispatch({
                          type: 'LOAD_RECOMMENDATIONS',
                          srriRecommendations: srriRecommendationsFromStorage,
                          pensionRecommendations:
                            pensionRecommendationsFromStorage,
                          propertyRecommendations:
                            propertyRecommendationsFromStorage,
                          additionalGoals: tempData,
                        }); // sets loading to false and sets states
                      },
                    );
                  },
                );
              },
            );
          },
        );
      },
    );
  };

  const unloadRecommendations = () => {
    console.log('unloading Recommendations');
    resetForDemo(); // to be removed
    dispatch({type: 'UNLOAD_RECOMMENDATIONS'}); // sets loading to false and sets states
  };

  useEffect(() => {
    // to run whenever screen is loading
    const unsubscribe = navigation.addListener('focus', () => {
      loadRecommendations();
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <ScrollView
      contentContainerStyle={{flexGrow: 1}}
      keyboardShouldPersistTaps="handled"
      refreshControl={
        <RefreshControl
          tintColor={WHITE_DARK}
          refreshing={state.isRefreshing}
          value={state.srriRecommendations}
          onRefresh={onRefreshControlPulled}
        />
      }>
      {false ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : !isNewDesign ? (
        <View style={styles.mainContainer}>
          {state.srriRecommendations == null ? (
            <View>
              <Text style={styles.textHeader}>{t('Goals.noActiveGoals')}</Text>
              <View style={styles.viewInitialExplanation}>
                <Text style={styles.textInitialExplanation}>
                  {t('Goals.initialExplanationNoGoals')}
                </Text>
              </View>
            </View>
          ) : (
            <View>
              <Text style={styles.textHeader}>
                {t('Goals.yourActiveGoals')}
              </Text>
              <View style={styles.viewInitialExplanation}>
                <Text style={styles.textInitialExplanation}>
                  {t('Goals.initialExplanationGoals')}
                </Text>
                <Text style={styles.textInitialExplanation}>
                  1) {t('Goals.initialExplanationGoalsPart1')}
                </Text>
                <Text style={styles.textInitialExplanation}>
                  2) {t('Goals.initialExplanationGoalsPart2')}
                </Text>
                <Text style={styles.textInitialExplanation}>
                  3) {t('Goals.initialExplanationGoalsPart3')}
                </Text>
                <Text style={styles.textInitialExplanation}>
                  {t('Goals.initialExplanationGoalsFinalRemarks')}
                </Text>
              </View>
            </View>
          )}
          <View>
            <View style={styles.zieleView}>
              <View style={styles.topZieleView}>
                <Text style={styles.sichereZukunftTextHeader}>
                  {t('Goals.secureFuture')}
                </Text>
                <View style={styles.pieChartsContainer}>
                  <View style={styles.pieChartContainer}>
                    <TouchableOpacity
                      onPress={() => {
                        console.debug(`---state---`);
                        console.debug(state);
                        if (state.srriRecommendations == null) {
                          setSafeExplanationModalAlertEnabled(true);
                        } else {
                          setChangesModalAlertNextScreen(
                            t('Goals.Screens.Safe'),
                          );
                          setChangesModalAlertEnabled(true);
                        }
                      }}>
                      <GoalsProgressChart data={safeData}></GoalsProgressChart>
                    </TouchableOpacity>
                    <View style={styles.subtitleView}>
                      <Text style={styles.subTitleText}>{t('Goals.safe')}</Text>
                      <TouchableOpacity
                        style={styles.infoButton}
                        onPress={() => {
                          setSafeInitialExplanationModalAlertEnabled(true);
                        }}>
                        <Text style={styles.infoButtonText}>i</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View style={styles.pieChartContainer}>
                    <TouchableOpacity
                      onPress={() => {
                        if (state.srriRecommendations == null) {
                          setPropertyExplanationModalAlertEnabled(true);
                        } else {
                          setChangesModalAlertNextScreen(
                            t('Goals.Screens.Property'),
                          );
                          setChangesModalAlertEnabled(true);
                        }
                      }}>
                      <GoalsProgressChart
                        data={eigentumData}></GoalsProgressChart>
                    </TouchableOpacity>
                    <View style={styles.subtitleView}>
                      <Text style={styles.subTitleText}>
                        {t('Goals.property')}
                      </Text>
                      <TouchableOpacity
                        style={styles.infoButton}
                        onPress={() => {
                          setPropertyInitialExplanationModalAlertEnabled(true);
                        }}>
                        <Text style={styles.infoButtonText}>i</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View style={styles.pieChartContainer}>
                    <TouchableOpacity
                      onPress={() => {
                        if (state.srriRecommendations == null) {
                          setPensionExplanationModalAlertEnabled(true);
                        } else {
                          setChangesModalAlertNextScreen(
                            t('Goals.Screens.Pension'),
                          );
                          setChangesModalAlertEnabled(true);
                        }
                      }}>
                      <GoalsProgressChart data={renteData}></GoalsProgressChart>
                    </TouchableOpacity>
                    <View style={styles.subtitleView}>
                      <Text style={styles.subTitleText}>
                        {t('Goals.pension')}
                      </Text>
                      <TouchableOpacity
                        style={styles.infoButton}
                        onPress={() => {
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
                  <Text style={styles.sichereZukunftTextHeader}>
                    {t('Goals.other')}:
                  </Text>
                  {state.additionalGoals.map((item, index) => (
                    <View style={styles.pieChartContainer} key={index}>
                      <TouchableOpacity onPress={() => {}}>
                        <GoalsProgressChart
                          data={additionalGoalData}></GoalsProgressChart>
                      </TouchableOpacity>
                      <View style={styles.subtitleView}>
                        <Text style={styles.subTitleText}>{item.goalName}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}
              {state.srriRecommendations != null && (
                <TouchableOpacity
                  style={styles.addGoalButton}
                  onPress={() => {
                    navigation.navigate(t('Goals.Screens.AdditionalGoal'));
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
              setModalAlertEnabled={
                setPropertyInitialExplanationModalAlertEnabled
              }
            />
          )}
          {pensionInitialExplanationModalAlertEnabled && (
            <PensionExplanationModalAlertOK
              modalAlertEnabled={pensionInitialExplanationModalAlertEnabled}
              setModalAlertEnabled={
                setPensionInitialExplanationModalAlertEnabled
              }
            />
          )}
        </View>
      ) : (
        <View style={styles.mainContainer}>
          <Text style={styles.label}>
            {t('Goals.GoalScreen.naturAllyRecommend')}:
          </Text>
          <View style={[styles.block, styles.height10]}>
            <View style={styles.rawContainer}>
              <Text style={styles.labelText}>
                {t('Goals.GoalScreen.liquidAsset')}
              </Text>
              <View style={styles.underLine}>
                <TextInput
                  style={[styles.labelText, styles.marsTextColor]}
                  value={`7500\u20AC`}
                />
                {/* <Text style={[styles.labelText, styles.marsTextColor]}>
                  7500{'\u20AC'}
                </Text> */}
              </View>
            </View>

            <View style={styles.rawContainer}>
              <Text style={styles.labelText}>
                {t('Goals.GoalScreen.plannsbleAsset')}
              </Text>
              <View style={styles.underLine}>
                <TextInput
                  style={[styles.labelText, styles.marsTextColor]}
                  value={`15,000\u20AC`}
                />
              </View>
            </View>
          </View>

          <Text style={[styles.label, {textAlign: 'center'}]}>
            {t('Goals.GoalScreen.my')}
            <Text style={[styles.marsTextColor, {textTransform: 'lowercase'}]}>
              {' '}
              {t('Preference.Names.Security')}
            </Text>{' '}
            {t('Goals.GoalScreen.moneyValues')}
          </Text>

          <View style={[styles.block, styles.height]}>
            <View style={styles.rawContainer}>
              <Text style={styles.labelText}>
                {t('Goals.GoalScreen.securitiesAccount')}
              </Text>
              <View style={styles.underLine}>
                <TextInput
                  style={[styles.labelText, styles.marsTextColor]}
                  value={`97,500\u20AC`}
                />
              </View>
            </View>
          </View>

          <Text style={[styles.label, {textAlign: 'center'}]}>
            {t('Goals.GoalScreen.my')}{' '}
            <Text style={styles.marsTextColor}>
              {t('Goals.GoalScreen.opportunities')}
            </Text>{' '}
            {t('Goals.GoalScreen.productiveValues')}
          </Text>

          <View style={styles.separator} />

          <Text style={styles.label}>{t('Goals.GoalScreen.activeGoals')}:</Text>
          <Text style={[styles.label, styles.fontSmall]}>
            {t('Goals.GoalScreen.secureFuture')}:
          </Text>

          <FlatList
            data={secureGoalsData}
            horizontal
            extraData={secureGoalsData}
            contentContainerStyle={{flexGrow: 1}}
            keyExtractor={(item, index) => `list-item-${index}`}
            renderItem={({item, index}) => {
              return (
                <TouchableOpacity
                  key={index}
                  style={styles.progressBlock}
                  onPress={() => onPressGoal(item.name)}>
                  <View style={styles.progressContainer}>
                    <GoalsProgressChart
                      onPress={() => onPressIcon(item.name)}
                      data={safeData}
                      title={index != 0 ? item.name : ''}
                    />
                  </View>

                  <View style={styles.dataContainer}>
                    <View style={[styles.rawView, styles.line]}>
                      <Text style={styles.labelText}>
                        {t('Goals.Status.goalEnum.goalAmount')}
                      </Text>
                      <Text style={[styles.labelText, styles.primaryTextColor]}>
                        {`${item.goalAmount}€`}
                      </Text>
                    </View>
                    <View style={[styles.rawView, styles.line]}>
                      <Text style={styles.labelText}>
                        {t('Goals.GoalScreen.balance')}
                      </Text>
                      <Text style={[styles.labelText, styles.primaryTextColor]}>
                        {`${item.balance}€`}
                      </Text>
                    </View>
                    <View style={styles.rawView}>
                      <Text style={styles.labelText}>
                        {t('Goals.MarsLoadingScreen.MonthlyContribution')}
                      </Text>
                      <Text style={[styles.labelText, styles.primaryTextColor]}>
                        {`${item.monthlyContribution}€`}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
          />

          {/* <View style={styles.progressBlock}>
            <View style={styles.progressContainer}>
              <GoalsProgressChart
                onPress={() => onPressIcon()}
                data={safeData}
              />
            </View>

            <View style={styles.dataContainer}>
              <View style={[styles.rawView, styles.line]}>
                <Text style={styles.labelText}>
                  {t('Goals.Status.goalEnum.goalAmount')}
                </Text>
                <Text style={[styles.labelText, styles.primaryTextColor]}>
                  55,000€
                </Text>
              </View>
              <View style={[styles.rawView, styles.line]}>
                <Text style={styles.labelText}>
                  {t('Goals.GoalScreen.balance')}
                </Text>
                <Text style={[styles.labelText, styles.primaryTextColor]}>
                  0€
                </Text>
              </View>
              <View style={styles.rawView}>
                <Text style={styles.labelText}>
                  {t('Goals.MarsLoadingScreen.MonthlyContribution')}
                </Text>
                <Text style={[styles.labelText, styles.primaryTextColor]}>
                  7,500€
                </Text>
              </View>
            </View>
          </View> */}

          <Text style={[styles.label, styles.fontSmall]}>
            {t('Goals.other')}:
          </Text>

          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View>
              <View style={styles.progressBlock}>
                <View style={styles.progressContainer}>
                  <GoalsProgressChart
                    onPress={() => onPressIcon()}
                    data={safeData}
                  />
                </View>

                <View style={styles.dataContainer}>
                  <View style={[styles.rawView, styles.line]}>
                    <Text style={styles.labelText}>
                      {t('Goals.Status.goalEnum.goalAmount')}
                    </Text>
                    <Text style={[styles.labelText, styles.primaryTextColor]}>
                      55,000€
                    </Text>
                  </View>
                  <View style={[styles.rawView, styles.line]}>
                    <Text style={styles.labelText}>
                      {t('Goals.GoalScreen.balance')}
                    </Text>
                    <Text style={[styles.labelText, styles.primaryTextColor]}>
                      0€
                    </Text>
                  </View>
                  <View style={styles.rawView}>
                    <Text style={[styles.labelText]}>
                      {t('Goals.MarsLoadingScreen.MonthlyContribution')}
                    </Text>
                    <Text style={[styles.labelText, styles.primaryTextColor]}>
                      7,500€
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View>
              <View
                style={[
                  styles.progressBlock,
                  styles.progressContainer,
                  styles.centerView,
                ]}>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate(t('Goals.Screens.AdditionalGoal'))
                  }
                  style={styles.ringView}>
                  <View style={styles.roundView}>
                    <View style={styles.plusContainer}>
                      <Text style={styles.plusText}>+</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {state.additionalGoals != null && (
            <View style={styles.bottomZieleView}>
              <FlatList
                data={state.additionalGoals}
                numColumns={2}
                extraData={state.additionalGoals}
                scrollEnabled={false}
                contentContainerStyle={{flexGrow: 1}}
                keyExtractor={(item, index) => `list-item-${index}`}
                renderItem={({item, index}) => {
                  const isEnd = index === state.additionalGoals.length - 1;
                  return (
                    <View
                      style={[
                        styles.progressBlock,
                        isEnd
                          ? {
                              flex: 0.4,
                            }
                          : {},
                      ]}>
                      <View style={styles.progressContainer}>
                        <GoalsProgressChart
                          onPress={() => onPressIcon()}
                          data={safeData}
                        />
                      </View>

                      <View style={styles.dataContainer}>
                        <View style={[styles.rawView, styles.line]}>
                          <Text style={styles.labelText}>
                            {t('Goals.Status.goalEnum.goalAmount')}
                          </Text>
                          <Text
                            style={[styles.labelText, styles.primaryTextColor]}>
                            {item.goalAmount}
                          </Text>
                        </View>
                        <View style={[styles.rawView, styles.line]}>
                          <Text style={styles.labelText}>
                            {t('Goals.GoalScreen.balance')}
                          </Text>
                          <Text
                            style={[styles.labelText, styles.primaryTextColor]}>
                            0€
                          </Text>
                        </View>
                        <View style={styles.rawView}>
                          <Text style={[styles.labelText]}>
                            {t('Goals.MarsLoadingScreen.MonthlyContribution')}
                          </Text>
                          <Text
                            style={[styles.labelText, styles.primaryTextColor]}>
                            7,500€
                          </Text>
                        </View>
                      </View>
                    </View>
                  );
                }}
              />
            </View>
          )}
          <View style={styles.separator} />
          <Text style={styles.label}>
            {t('Goals.GoalScreen.prioritiseGoals')}:
          </Text>

          <FlatList
            data={prioritiesData}
            extraData={prioritiesData}
            scrollEnabled={false}
            style={{marginVertical: 10}}
            keyExtractor={(item, index) => `list-item-${index}`}
            renderItem={({item, index}) => (
              <TouchableOpacity
                key={index.toString()}
                onPress={() => setSelectedIndex(index)}
                style={[
                  styles.block,
                  styles.height,
                  {
                    marginVertical: 5,
                    borderColor: selectedIndex == index ? theme.RED_MARS : null,
                  },
                ]}>
                <View style={styles.rawContainer}>
                  <Text style={styles.labelText}>{item.name}</Text>
                  <Text style={styles.labelText}>{item.value}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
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
          <TouchableOpacity
            style={styles.buttonView}
            onPress={() => {
              // setChangesModalAlertNextScreen(
              //   t('Goals.Screens.Pension'),
              // );
              // setChangesModalAlertEnabled(true);
              // setChangesModalAlertEnabled(true);
              // navigation.navigate('Status', {
              //   nextScreen: changesModalAlertNextScreen,
              // })
            }}>
            <Text style={[styles.label, styles.upperCase]}>
              {t('Goals.GoalScreen.implement')}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}
