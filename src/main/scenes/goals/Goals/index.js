import React, {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import {FlatList, Linking, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {getAsyncStorage, setAsyncStorage} from 'src/util/StorageHelper';
import {GoalsProgressChart} from '../util/components/GoalProgressChart';
import {ScrollView} from 'react-native-gesture-handler';
import {
  ChangesGoalModal,
  ChangesModal,
  PensionExplanationModalAlertLetsGo,
  PensionExplanationModalAlertOK,
  PropertyExplanationModalAlertLetsGo,
  PropertyExplanationModalAlertOK,
  SafeExplanationModalAlertLetsGo,
  SafeExplanationModalAlertOK,
} from '../util/GoalsScreenModalAlert';
import {goalsReducer, initialState} from '../util/GoalsReducer';
import {useSelector} from 'react-redux';
import {getStyles} from './styles';
import {useTranslation} from 'react-i18next';
import {formatAmount} from 'src/util/HelperFunctions';
import {useFocusEffect} from '@react-navigation/native';
import {
  getAllPensionRecommendationData,
  getAllPropertyRecommendationData,
  getAllSafeRecommendationData,
} from '../../../database/DatabaseConfig';
import Toast from 'react-native-toast-message';

const resetForDemo = () => {
  // for resetting for demo purpose
  setAsyncStorage('currentSrriStatus', null).then(_ => {
    setAsyncStorage('currentOtherStatusAssets', null).then(_ => {
      setAsyncStorage('srriRecommendations', null).then(_ => {
        setAsyncStorage('safeRecommendations', null).then(_ => {
          setAsyncStorage('propertyRecommendations', null).then(_ => {
            setAsyncStorage('pensionRecommendations', null).then(_ => {
              setAsyncStorage('additionalGoals', null).then(_ => {
                return;
              });
            });
          });
        });
      });
    });
  });
};

const getValueTextInputChange = numberAsText => {
  let numberWithoutCommas = numberAsText.toString().split(',').join('');
  return formatAmount(numberWithoutCommas);
};

const NUM_OF_LINES = 1;

const comingSoonToast = () => {
  return Toast.show({
    type: 'customToast',
    text1: 'Coming Soon',
  });
};

export function Goals({navigation}) {
  const scrollViewRef = useRef();
  const [index, setIndex] = useState();

  const [isNewDesign, setIsNewD] = useState(true);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const [state, dispatch] = useReducer(goalsReducer, initialState);
  const [additionalGoals, setAdditionalGoals] = useState(null);
  const [userData, setUserData] = useState(null);
  const [srriRecommendations, setSrriRecommendations] = useState(null);
  const [safeRecommendations, setSafeRecommendations] = useState(null);
  const [propertyRecommendations, setPropertyRecommendations] = useState(null);
  const [pensionRecommendations, setPensionRecommendations] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewHight, setViewHeight] = useState(250);
  const [changesModalAlertEnabled, setChangesModalAlertEnabled] =
    useState(false);
  const [goalModelAlertEnabled, setGoalModelAlertEnabled] = useState(false);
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

  const [flatListPosition, setFlatListPosition] = useState(0);

  const handleFlatListScroll = event => {
    setFlatListPosition(event.nativeEvent.contentOffset.x);
  };

  const onRefreshControlPulled = useCallback(() => {
    dispatch({type: 'REFRESH'}); // sets refreshing to true
    // unloadRecommendations(); // for demo purposes
    // loadRecommendations();
  }, []);

  // TODO: the below need to be retrieved from storage
  const safeData = {
    labels: [], // optional, not being used currently
    data: [0.25],
    colors: [theme.RED_MARS],
  };
  const eigentumData = {
    labels: [], // optional, not being used currently
    data: [0],
    colors: [theme.RED_MARS],
  };
  const renteData = {
    labels: [], // optional, not being used currently
    data: [0],
    colors: [theme.RED_MARS],
  };
  const additionalGoalData = {
    labels: [], // optional, not being used currently
    data: [0],
    colors: [theme.RED_MARS],
  };

  const secureGoalsData = [
    {
      name: t('Goals.Screens.Safe'),
      goalAmount: safeRecommendations ? safeRecommendations.GOAL_AMOUNT : 0,
      balance: 0, // TODO: figure out where to retrieve balance from
      monthlyContribution: safeRecommendations
        ? Number(safeRecommendations.SAVINGS_RATE_MONTHLY.toFixed(2))
        : 0,
    },
    {
      name: t('Goals.Screens.Property'),
      goalAmount: propertyRecommendations
        ? propertyRecommendations.GOAL_AMOUNT
        : 0,
      balance: 0, // TODO: figure out where to retrieve balance from
      monthlyContribution: propertyRecommendations
        ? Number(propertyRecommendations.SAVINGS_RATE_MONTHLY.toFixed(2))
        : 0,
    },
    {
      name: t('Goals.Screens.Pension'),
      goalAmount: pensionRecommendations
        ? pensionRecommendations.CAPITAL_REQUIRED
        : 0,
      balance: 0, // TODO: figure out where to retrieve balance from
      monthlyContribution: pensionRecommendations
        ? Number(pensionRecommendations.SAVINGS_RATE_MONTHLY.toFixed(2))
        : 0,
    },
  ];

  const prioritiesData = [
    {
      name: t('Goals.GoalScreen.optimum'),
      value:
        (safeRecommendations ? safeRecommendations.GOAL_AMOUNT : 0) +
        (pensionRecommendations ? pensionRecommendations.CAPITAL_REQUIRED : 0) +
        (propertyRecommendations ? propertyRecommendations.GOAL_AMOUNT : 0) +
        (additionalGoals && additionalGoals.length > 0
          ? additionalGoals
              .filter(goal => goal.loginEmail === userData.email)
              .map(amount)
              .reduce(sum)
          : 0),
      isSelected: false,
    },
    {
      name: t('Goals.Screens.Safe'),
      value: safeRecommendations ? safeRecommendations.GOAL_AMOUNT : 0,
      isSelected: false,
    },
    {
      name: t('Goals.Screens.Property'),
      value: propertyRecommendations ? propertyRecommendations.GOAL_AMOUNT : 0,
      isSelected: false,
    },
    {
      name: t('Goals.Screens.Pension'),
      value: pensionRecommendations ? pensionRecommendations.CAPITAL_REQUIRED : 0,
      isSelected: false,
    },
    {
      name: `${t('Goals.Screens.Safe')} & ${t('Goals.Screens.Property')}`,
      value:
        (safeRecommendations ? safeRecommendations.GOAL_AMOUNT : 0) +
        (propertyRecommendations ? propertyRecommendations.GOAL_AMOUNT : 0),
      isSelected: false,
    },
    {
      name: `${t('Goals.Screens.Property')} & ${t('Goals.Screens.Pension')}`,
      value:
        (pensionRecommendations ? pensionRecommendations.CAPITAL_REQUIRED : 0) +
        (propertyRecommendations ? propertyRecommendations.GOAL_AMOUNT : 0),
      isSelected: false,
    },
    {
      name: `${t('Goals.Screens.Safe')} & ${t('Goals.Screens.Pension')}`,
      value:
        (safeRecommendations ? safeRecommendations.GOAL_AMOUNT : 0) +
        (pensionRecommendations ? pensionRecommendations.CAPITAL_REQUIRED : 0),
      isSelected: false,
    },
    {
      name: t('Goals.GoalScreen.otherGoals'),
      value:
        additionalGoals && additionalGoals.length > 0
          ? additionalGoals.filter(goal => goal.loginEmail === userData.email).map(amount).reduce(sum)
          : 0,
      isSelected: false,
    },
  ];

  function amount(item) {
    return Number(item.goalAmount.split(',').join('')); // additional goal .goalAmount comes as formatted String so we want to remove commas and convert to Nummber
  }

  function sum(prev, next) {
    return prev + next;
  }

  const onPressIcon = name => {
    console.log('onpress');
    if (name === t('Goals.Screens.Pension')) {
      setPensionExplanationModalAlertEnabled(true);
    } else if (name === t('Goals.Screens.Propert-0y')) {
      setPropertyExplanationModalAlertEnabled(true);
    } else {
      setSafeExplanationModalAlertEnabled(true);
    }
  };

  const onPressGoal = name => {
    if (name === t('Goals.Screens.Pension')) {
      setChangesModalAlertNextScreen(t('Goals.Screens.Pension'));
    } else if (name === t('Goals.Screens.Property')) {
      setChangesModalAlertNextScreen(t('Goals.Screens.Property'));
    } else {
      setChangesModalAlertNextScreen(t('Goals.Screens.Safe'));
    }
    setChangesModalAlertEnabled(true);
  };

  const loadRecommendations = () => {
    getAsyncStorage('srriRecommendations').then(
      srriRecommendationsFromStorage => {
        setSrriRecommendations(srriRecommendationsFromStorage);
        getAsyncStorage('additionalGoals').then(additionalGoalsFromStorage => {
          getAsyncStorage('User_data').then(userData => {
            // TODO: issue is that we receive goals even from other user (see loginEmail), so sum is using all, but view is only using the ones with correct loginEmail
            console.debug('User_data', userData);
            console.debug('additionalGoals---', additionalGoalsFromStorage);
            setUserData(userData);
            let additionalGoalsParsed = JSON.parse(additionalGoalsFromStorage);
            let tempData = []; // Make a new array
            if (additionalGoalsParsed != null) {
              tempData = [...additionalGoalsParsed];
            } // Copy elements if array is not null
            console.debug('new additionalGoals---', tempData);
            setAdditionalGoals(tempData);
            const safe = getAllSafeRecommendationData();
            if (safe && safe.length > 0) {
              const safeRecommendationsFromStorage = safe[0];
              console.debug(safeRecommendationsFromStorage);
              setSafeRecommendations(safeRecommendationsFromStorage);
            }
            const property = getAllPropertyRecommendationData();
            if (property && property.length > 0) {
              const propertyRecommendationsFromStorage = property[0];
              console.debug(propertyRecommendationsFromStorage);
              setPropertyRecommendations(propertyRecommendationsFromStorage);
            }
            const pension = getAllPensionRecommendationData();
            if (pension && pension.length > 0) {
              const pensionRecommendationsFromStorage = pension[0];
              console.debug(pensionRecommendationsFromStorage);
              setPensionRecommendations(pensionRecommendationsFromStorage);
            }
            dispatch({
              type: 'LOAD_RECOMMENDATIONS',
              srriRecommendations: srriRecommendationsFromStorage,
              pensionRecommendations: pensionRecommendations,
              propertyRecommendations: propertyRecommendations,
              additionalGoals: tempData,
            }); // sets loading to false and sets states
          });
        });
      },
    );
  };

  const unloadRecommendations = () => {
    // resetForDemo(); // to be removed
    dispatch({type: 'UNLOAD_RECOMMENDATIONS'}); // sets loading to false and sets states
  };

  // useFocusEffect(
  //   React.useCallback(() => {
  //     loadRecommendations();
  //   }, [loadRecommendations]),
  // );

  useEffect(() => {
    // to run whenever screen is loading
    return navigation.addListener('focus', () => {
      loadRecommendations();
    });
  }, [loadRecommendations, navigation]);

  const renderActiveGoals = ({item, index}) => {
    return (
      <TouchableOpacity
        key={index}
        style={styles.progressBlock}
        onPress={() => onPressGoal(item.name)}>
        <View style={styles.progressContainer}>
          <GoalsProgressChart
            onPress={() => onPressIcon(item.name)}
            data={safeData}
            title={index !== 0 ? item.name : ''}
          />
        </View>

        <View style={styles.dataContainer}>
          <View style={[styles.rawView, styles.line]}>
            <Text style={[styles.labelText, {flex: 0.5}]}>
              {t('Goals.Status.goalEnum.goalAmount')}
            </Text>
            <Text
              style={[
                styles.labelText,
                styles.primaryTextColor,
                {flex: 0.5, textAlign: 'right'},
              ]}>
              {`${formatAmount(item.goalAmount)}€`}
            </Text>
          </View>
          <View style={[styles.rawView, styles.line]}>
            <Text style={styles.labelText}>
              {t('Goals.GoalScreen.balance')}
            </Text>
            <Text style={[styles.labelText, styles.primaryTextColor]}>
              {`${formatAmount(item.balance)}€`}
            </Text>
          </View>
          <View style={styles.rawView}>
            <View style={styles.monthlyRowStyle}>
              <Text style={[styles.labelText, {flex: 0.5}]}>
                {t('Goals.MarsLoadingScreen.MonthlyContribution')}
              </Text>
              <Text
                numberOfLines={NUM_OF_LINES}
                style={[
                  styles.labelText,
                  styles.primaryTextColor,
                  {
                    flex: 0.5,
                    textAlign: 'right',
                  },
                ]}>
                {`${formatAmount(item.monthlyContribution.toFixed(0))}€`}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const listHeaderComponent = () => {
    return (
      <View>
        <Text style={styles.naturallyRecommendslabel}>
          {t('Goals.GoalScreen.naturAllyRecommend')}:
        </Text>
        {/* style.height10 */}
        {/* <View style={[styles.block,]}>
          <View style={styles.rawContainer}>
            <View style={{ flexDirection: 'row' }}>
              <Text style={[styles.labelText, styles.primaryTextColor]}>
                {t('Goals.GoalScreen.liquidAsset')}
              </Text>
              <Text
                style={[styles.labelText, { color: theme.SECONDARY_TEXT_COLOR }]}>
                {t('Goals.Status.srriEnum.srri_12')}
              </Text>
            </View>
            <View style={styles.underLine}>
              <TextInput
                style={[styles.labelText, styles.marsTextColor]}
                value={`${formatAmount(7500)}\u20AC`}
              />
            </View>
          </View>

          <View style={styles.rawContainer}>
            <View style={{ flexDirection: 'row' }}>
              <Text style={[styles.labelText, styles.primaryTextColor]}>
                {t('Goals.GoalScreen.plannableAsset')}
              </Text>
              <Text
                style={[styles.labelText, { color: theme.SECONDARY_TEXT_COLOR }]}>
                {t('Goals.Status.srriEnum.srri_2')}
              </Text>
            </View>
            <View style={styles.underLine}>
              <TextInput
                testID="@InputAmount"
                style={[styles.labelText, styles.marsTextColor]}
                value={`${formatAmount(15000)}\u20AC`}
              />
            </View>
          </View>
        </View> */}

        <View style={styles.adibox}>
          <View style={styles.adirow}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.aditext}>
                {t('Goals.GoalScreen.liquidAsset')}
              </Text>
              <Text style={styles.aditexts}>
                {t('Goals.Status.srriEnum.srri_12')}
              </Text>
            </View>

            <View style={styles.underLine}>
              <Text style={styles.adinumber}>
                {`${formatAmount(
                  srriRecommendations != null
                    ? srriRecommendations.ASSETS_SRRI_1_2
                    : 0,
                )}\u20AC`}
              </Text>
            </View>
          </View>
          <View style={styles.adirow}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.aditext}>
                {t('Goals.GoalScreen.plannableAsset')}
              </Text>
              <Text style={styles.aditexts}>
                {t('Goals.Status.srriEnum.srri_2')}
              </Text>
            </View>
            <View style={styles.underLine}>
              <Text style={styles.adinumber}>
                {`${formatAmount(
                  srriRecommendations != null
                    ? srriRecommendations.ASSETS_SRRI_3
                    : 0,
                )}\u20AC`}
              </Text>
            </View>
          </View>
        </View>

        <Text style={[styles.label, {textAlign: 'center'}]}>
          {t('Goals.GoalScreen.my')}
          <Text style={[styles.marsTextColor]}>
            {' '}
            {t('Preference.Names.Security')}
          </Text>{' '}
          {t('Goals.GoalScreen.moneyValues')}
        </Text>

        {/* <View style={[styles.block, styles.height]}>
          <View style={styles.rawContainer}>
            <View style={{ flexDirection: 'row' }}>
              <Text style={[styles.labelTextTwo, styles.primaryTextColor]}>
                {t('Goals.GoalScreen.securitiesAccount')}
              </Text>
              <Text
                style={[styles.labelText, { color: theme.SECONDARY_TEXT_COLOR }]}>
                {t('Goals.Status.srriEnum.srri_37')}
              </Text>
            </View>
            <View style={styles.underLine}>
              <TextInput
                style={[styles.labelText1, styles.marsTextColor]}
                value={`${formatAmount(97500)}\u20AC`}
              />
            </View>
          </View>
        </View> */}
        <View style={styles.adibox}>
          <View style={styles.rawContainer}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.aditext}>
                {t('Goals.GoalScreen.securitiesAccount')}
              </Text>
              <Text style={styles.aditexts}>
                {t('Goals.Status.srriEnum.srri_37')}
              </Text>
            </View>
            <View style={styles.underLiner}>
              <Text style={styles.adinumber}>
                {`${formatAmount(
                  srriRecommendations != null
                    ? srriRecommendations.ASSETS_SRRI_3_7
                    : 0,
                )}\u20AC`}
              </Text>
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

        {/* <FlatList
          data={secureGoalsData}
          horizontal
          extraData={secureGoalsData}
          contentContainerStyle={{ flexGrow: 1 }}
          keyExtractor={(item, index) => `list-item-${index}`}
          renderItem={renderActiveGoals}
        /> */}
        {/* <ScrollView horizontal={true}
// ref={scrollViewRef}
onContentSizeChange={() =>
  setTimeout(() => {
    onContentSizeChange();
  }, 10)
}
> */}
        <ScrollView horizontal>
          {secureGoalsData.map((item, index) => {
            //  setTimeout(() => {
            //   onContentSizeChange(index);
            // }, 10);
            return (
              <TouchableOpacity
                key={index}
                style={styles.progressBlock}
                onPress={() => onPressGoal(item.name)}>
                <View style={styles.progressContainer}>
                  <GoalsProgressChart
                    onPress={() => {
                      onPressIcon(item.name);
                    }}
                    data={safeData}
                    title={index != 0 ? item.name : ''}
                  />
                </View>

                <View style={styles.dataContainer}>
                  <View style={[styles.rawView, styles.line]}>
                    <Text style={[styles.labelText, {flex: 0.5}]}>
                      {t('Goals.Status.goalEnum.goalAmount')}
                    </Text>
                    <Text
                      style={[
                        styles.labelText,
                        styles.primaryTextColor,
                        {flex: 0.5, textAlign: 'right'},
                      ]}>
                      {`${formatAmount(item.goalAmount)}€`}
                    </Text>
                  </View>
                  <View style={[styles.rawView, styles.line]}>
                    <Text style={styles.labelText}>
                      {t('Goals.GoalScreen.balance')}
                    </Text>
                    <Text style={[styles.labelText, styles.primaryTextColor]}>
                      {`${formatAmount(item.balance)}€`}
                    </Text>
                  </View>
                  <View style={styles.rawView}>
                    <View style={styles.monthlyRowStyle}>
                      <Text style={[styles.labelText, {flex: 0.5}]}>
                        {t('Goals.MarsLoadingScreen.MonthlyContribution')}
                      </Text>
                      <Text
                        numberOfLines={NUM_OF_LINES}
                        style={[
                          styles.labelText,
                          styles.primaryTextColor,
                          {
                            flex: 0.5,
                            textAlign: 'right',
                          },
                        ]}>
                        {`${formatAmount(item.monthlyContribution.toFixed(0))}€`}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={[styles.label, styles.fontSmall]}>
          {t('Goals.other')}:
        </Text>
      </View>
    );
  };

  const renderGoalsItem = ({item, index}) => {
    return (
      <FlatList
        data={[...state.additionalGoals, {type: 'add'}]}
        horizontal
        extraData={state.additionalGoals}
        contentContainerStyle={{flexGrow: 1}}
        keyExtractor={(item, index) => `list-item-${index}`}
        renderItem={renderOtherGoalsItem}
      />
    );
  };

  const renderOtherGoalsItem = ({item, index}) => {
    const isEnd = index === state.additionalGoals.length - 1;
    if (item && item.type === 'add') {
      return (
        <View
          style={[
            styles.progressBlock,
            styles.progressContainer,
            styles.centerView,
            {
              flex: 0.5,
              height: viewHight,
            },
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
      );
    } else { // only adds current user's data // TODO: filter additionalGoals
      if (item.loginEmail === userData.email) {
        return (
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(t('Goals.Screens.AdditionalGoal'), {
                displayGoalValue: item,
              });
            }}
            onLayout={event => {
              const {x, y, height, width} = event.nativeEvent.layout;
              setViewHeight(height);
            }}
            style={[
              styles.progressBlock,
              {
                flex: 0.5,
              },
            ]}>
            <View style={styles.progressContainer}>
              <GoalsProgressChart
                onPress={() => onPressIcon()}
                data={safeData}
                title={item.goalName}
                isHideInfoIcon={true}
              />
            </View>

            <View style={styles.dataContainer}>
              <View style={[styles.rawView, styles.line]}>
                <Text style={[styles.labelText, {flex: 0.5}]}>
                  {t('Goals.Status.goalEnum.goalAmount')}
                </Text>
                <Text
                  numberOfLines={NUM_OF_LINES}
                  style={[
                    styles.labelText,
                    styles.primaryTextColor,
                    {
                      flex: 0.5,
                      textAlign: 'right',
                    },
                  ]}>
                  {getValueTextInputChange(item.goalAmount) + '€'}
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
                <View style={styles.monthlyRowContainer}>
                  <Text style={[styles.labelTextTwo, {flex: 1}]}>
                    {t('Goals.MarsLoadingScreen.MonthlyContribution')}
                  </Text>
                  <Text
                    numberOfLines={NUM_OF_LINES}
                    style={[
                      styles.labelTextTwo,
                      styles.primaryTextColor,
                      {
                        flex: 1,
                        textAlign: 'right',
                      },
                    ]}>
                    {getValueTextInputChange(Number(item.goalMonthlySavingsRate).toFixed(0)) + '€'}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        );
      }
    }
  };

  const listFooterComponent = () => {
    return (
      <View>
        <View style={styles.separator} />
        <Text style={styles.label}>
          {t('Goals.GoalScreen.prioritiseGoals')}:
        </Text>

        <View style={{marginVertical: 10}}>
          {prioritiesData && prioritiesData.length > 0
            ? prioritiesData.map((item, index) => (
                <TouchableOpacity
                  key={index.toString()}
                  onPress={() => setSelectedIndex(index)}
                  style={[
                    styles.block,
                    styles.height,
                    {
                      marginVertical: 5,
                      borderColor:
                        selectedIndex === index ? theme.RED_MARS : null,
                    },
                  ]}>
                  <View style={styles.rawContainer}>
                    <Text style={[styles.labelText, styles.primaryTextColor]}>
                      {item.name}
                    </Text>
                    <Text style={[styles.labelText, styles.primaryTextColor]}>
                      {formatAmount(item.value) + '€'}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            : null}
          <TouchableOpacity
            style={styles.buttonView}
            onPress={async () => {
              const url =
                'https://naturally.finance?tripetto=3b5361e7d28eacf93ca364114a59307198d198255c54536c3aa7b50bf1b0f180';
              const supported = await Linking.canOpenURL(url); // To check if URL is supported or not.
              if (supported) {
                await Linking.openURL(url); // It will open the URL on browser.
              } else {
                return comingSoonToast();
              }
            }}>
            <Text
              style={[
                styles.labelText,
                styles.upperCase,
                {color: theme.WHITE_DARK},
              ]}>
              {t('Goals.GoalScreen.implement')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  return (
    <View
      testID="@Goals"
      style={{flexGrow: 1}}
      // keyboardShouldPersistTaps="handled"
      // refreshControl={
      //   <RefreshControl
      //     tintColor={WHITE_DARK}
      //     refreshing={state.isRefreshing}
      //     value={state.srriRecommendations}
      //     onRefresh={onRefreshControlPulled}
      //   />
      // }
    >
      {!isNewDesign ? (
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
                        console.debug('---state---');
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
                      <GoalsProgressChart data={safeData} />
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
                      <GoalsProgressChart data={eigentumData} />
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
                      <GoalsProgressChart data={renteData} />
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
              {state.additionalGoals != null ? (
                <View style={styles.bottomZieleView}>
                  <Text style={styles.sichereZukunftTextHeader}>
                    {t('Goals.other')}:
                  </Text>
                  {state.additionalGoals.map((item, index) => (
                    <View style={styles.pieChartContainer} key={index}>
                      <TouchableOpacity onPress={() => {}}>
                        <GoalsProgressChart data={additionalGoalData} />
                      </TouchableOpacity>
                      <View style={styles.subtitleView}>
                        <Text style={styles.subTitleText}>{item.goalName}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              ) : null}
              {state.srriRecommendations != null ? (
                <TouchableOpacity
                  style={styles.addGoalButton}
                  onPress={() => {
                    navigation.navigate(t('Goals.Screens.AdditionalGoal'));
                  }}>
                  {/* <Text style={styles.addGoalButtonText}>+</Text> */}
                </TouchableOpacity>
              ) : null}
            </View>
          </View>
          {changesModalAlertEnabled ? (
            <ChangesModal
              navigation={navigation}
              modalAlertEnabled={changesModalAlertEnabled}
              setModalAlertEnabled={setChangesModalAlertEnabled}
              modalAlertNextScreen={changesModalAlertNextScreen}
            />
          ) : null}
          {safeExplanationModalAlertEnabled ? (
            <SafeExplanationModalAlertLetsGo
              navigation={navigation}
              modalAlertEnabled={safeExplanationModalAlertEnabled}
              setModalAlertEnabled={setSafeExplanationModalAlertEnabled}
            />
          ) : null}
          {propertyExplanationModalAlertEnabled ? (
            <PropertyExplanationModalAlertLetsGo
              navigation={navigation}
              modalAlertEnabled={propertyExplanationModalAlertEnabled}
              setModalAlertEnabled={setPropertyExplanationModalAlertEnabled}
            />
          ) : null}
          {pensionExplanationModalAlertEnabled ? (
            <PensionExplanationModalAlertLetsGo
              navigation={navigation}
              modalAlertEnabled={pensionExplanationModalAlertEnabled}
              setModalAlertEnabled={setPensionExplanationModalAlertEnabled}
            />
          ) : null}
          {safeInitialExplanationModalAlertEnabled ? (
            <SafeExplanationModalAlertOK
              modalAlertEnabled={safeInitialExplanationModalAlertEnabled}
              setModalAlertEnabled={setSafeInitialExplanationModalAlertEnabled}
            />
          ) : null}
          {propertyInitialExplanationModalAlertEnabled ? (
            <PropertyExplanationModalAlertOK
              modalAlertEnabled={propertyInitialExplanationModalAlertEnabled}
              setModalAlertEnabled={
                setPropertyInitialExplanationModalAlertEnabled
              }
            />
          ) : null}
          {pensionInitialExplanationModalAlertEnabled ? (
            <PensionExplanationModalAlertOK
              modalAlertEnabled={pensionInitialExplanationModalAlertEnabled}
              setModalAlertEnabled={
                setPensionInitialExplanationModalAlertEnabled
              }
            />
          ) : null}
        </View>
      ) : (
        <View testID="@Container">
          {state.additionalGoals != null ? (
            <View style={styles.bottomZieleView} testID="@ListId">
              {useMemo(
                () => (
                  <FlatList
                    data={[0]}
                    extraData={state.additionalGoals}
                    contentContainerStyle={{flexGrow: 1}}
                    keyExtractor={(item, index) => `list-item-${index}`}
                    ListHeaderComponent={listHeaderComponent}
                    renderItem={renderGoalsItem}
                    ListFooterComponent={listFooterComponent}
                  />
                ),
                [state.additionalGoals],
              )}
            </View>
          ) : null}

          {changesModalAlertEnabled ? (
            <ChangesModal
              navigation={navigation}
              modalAlertEnabled={changesModalAlertEnabled}
              setModalAlertEnabled={setChangesModalAlertEnabled}
              modalAlertNextScreen={changesModalAlertNextScreen}
            />
          ) : null}

          {goalModelAlertEnabled ? (
            <ChangesGoalModal
              navigation={navigation}
              modalAlertEnabled={goalModelAlertEnabled}
              setModalAlertEnabled={setGoalModelAlertEnabled}
            />
          ) : null}

          {safeExplanationModalAlertEnabled ? (
            <SafeExplanationModalAlertLetsGo
              navigation={navigation}
              modalAlertEnabled={safeExplanationModalAlertEnabled}
              setModalAlertEnabled={setSafeExplanationModalAlertEnabled}
            />
          ) : null}

          {propertyExplanationModalAlertEnabled ? (
            <PropertyExplanationModalAlertLetsGo
              navigation={navigation}
              modalAlertEnabled={propertyExplanationModalAlertEnabled}
              setModalAlertEnabled={setPropertyExplanationModalAlertEnabled}
            />
          ) : null}
          {pensionExplanationModalAlertEnabled ? (
            <PensionExplanationModalAlertLetsGo
              navigation={navigation}
              modalAlertEnabled={pensionExplanationModalAlertEnabled}
              setModalAlertEnabled={setPensionExplanationModalAlertEnabled}
            />
          ) : null}

          {safeInitialExplanationModalAlertEnabled ? (
            <SafeExplanationModalAlertOK
              modalAlertEnabled={safeInitialExplanationModalAlertEnabled}
              setModalAlertEnabled={setSafeInitialExplanationModalAlertEnabled}
            />
          ) : null}
        </View>
      )}
    </View>
  );
}
