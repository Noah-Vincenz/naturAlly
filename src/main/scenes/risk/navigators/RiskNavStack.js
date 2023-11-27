import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {RiskProfilingScreen} from '../RiskProfilingScreen';
import {CompleteRiskProfilingScreen} from '../CompleteRiskProfilingScreen';
import {RiskLoadingScreen} from '../RiskLoadingScreen';
import {RiskScreen} from '../RiskScreen';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
  FONT_WEIGHT_REGULAR,
} from '../../../resources/styles/typography';
import {
  LeftHeader,
  LeftHeaderIcon,
  RightHeader,
} from '../../../sections/Headers';
import header from 'react-native/Libraries/NewAppScreen/components/Header';
import {FONT_FAMILY_NETTO_PRO} from '../../../resources/styles/fontfamily';
const RiskStack = createStackNavigator();

export const RiskNavStack = ({route}) => {
  const {t} = useTranslation();
  return (
    <RiskStack.Navigator
      initialRouteName="RiskLoadingScreen"
      screenOptions={{
        headerShown: false,
      }}>
      <RiskStack.Screen
        name="RiskLoadingScreen"
        component={RiskLoadingScreen}
      />
      <RiskStack.Screen name="RiskScreen" component={RiskScreen} />
      <RiskStack.Screen
        name="RiskProfilingScreen"
        component={RiskProfilingScreen}
      />
      <RiskStack.Screen
        name="CompleteRiskProfilingScreen"
        component={CompleteRiskProfilingScreen}
      />
    </RiskStack.Navigator>
  );
};

const styles = {
  headerStyle: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    fontWeight: FONT_WEIGHT_REGULAR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
};
