import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {
  FONT_SIZE_STANDARD,
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
  FONT_WEIGHT_REGULAR,
} from '../../../resources/styles/typography';
import {LeftHeader, RightHeader} from '../../../sections/Headers';
import {PensionRecommendation} from '../pension/PensionRecommendation';
import {PropertyRecommendation} from '../property/PropertyRecommendation';
import {SafeRecommendation} from '../safeOverview/SafeRecommendation';
import {OtherStatusAssets} from '../status/OtherStatusAssets';
import {SrriStatus} from '../status/SrriStatus';
import {Goals} from '../Goals';
import {useTranslation} from 'react-i18next';
import {AdditionalGoal} from '../AdditionalGoal';
import {ExistingPropertyContracts} from '../status/ExistingPropertyContracts';
import {ExistingPensionContracts} from '../status/ExistingPensionContracts';
import {GoalsLoadingScreen} from '../GoalsLoadingScreen';
import {FONT_FAMILY_NETTO_PRO} from '../../../resources/styles/fontfamily';

const GoalsStack = createStackNavigator();

export const GoalsNavStack = () => {
  const {t} = useTranslation();
  return (
    <GoalsStack.Navigator
      initialRouteName={t('Goals.Screens.GoalsLoadingScreen')}
      screenOptions={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE,
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
        },
      }}>
      <GoalsStack.Screen
        name={t('Goals.Screens.GoalsLoadingScreen')}
        component={GoalsLoadingScreen}
        options={{headerShown: false}}
      />
      <GoalsStack.Screen
        name={t('Goals.Screens.Goals')}
        component={Goals}
        options={{
          headerLeft: LeftHeader,
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <GoalsStack.Screen
        name={t('Goals.Screens.Status')}
        component={SrriStatus}
        options={({route}) => {
          const {hideHeaderLeft} = route.params;
          return {
            headerRight: RightHeader,
            headerTitleStyle: styles.headerStyle,
            headerLeft: hideHeaderLeft ? null : undefined,
          };
        }}
      />
      <GoalsStack.Screen
        name={t('Goals.Screens.StatusContinuedAssets')}
        component={OtherStatusAssets}
        options={{
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <GoalsStack.Screen
        name={t('Goals.Screens.ExistingPropertyContracts')}
        component={ExistingPropertyContracts}
        options={{
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <GoalsStack.Screen
        name={t('Goals.Screens.ExistingPensionContracts')}
        component={ExistingPensionContracts}
        options={{
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <GoalsStack.Screen
        name={t('Goals.Screens.Safe')}
        component={SafeRecommendation}
        options={{
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
          headerTitle: t('Goals.Screens.MySafe'),
        }}
      />
      <GoalsStack.Screen
        name={t('Goals.Screens.Property')}
        component={PropertyRecommendation}
        options={{
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
          headerTitle: t('Goals.Screens.MyProperty'),
        }}
      />
      <GoalsStack.Screen
        name={t('Goals.Screens.Pension')}
        component={PensionRecommendation}
        options={{
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
          headerTitle: t('Goals.Screens.MyPension'),
        }}
      />
      <GoalsStack.Screen
        name={t('Goals.Screens.AdditionalGoal')}
        component={AdditionalGoal}
        options={({route}) => ({
          headerRight: RightHeader,
          headerTitleStyle: styles.headerStyle,
          headerTitle:
            route.params && route.params.displayGoalValue
              ? t('Goals.AdditionalGoal.ViewAdditionalGoal')
              : t('Goals.Screens.AdditionalGoal'),
        })}
      />
    </GoalsStack.Navigator>
  );
};

const styles = {
  headerStyle: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    fontWeight: FONT_WEIGHT_REGULAR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
};
