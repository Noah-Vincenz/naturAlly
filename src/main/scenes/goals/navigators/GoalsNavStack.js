import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { FONT_SIZE_STANDARD, FONT_SIZE_STANDARD_LARGE } from '../../../resources/styles/typography';
import { LeftHeader, RightHeader } from '../../../sections/Headers';
import { PensionRecommendation } from '../pension/PensionRecommendation';
import { PropertyRecommendation } from '../property/PropertyRecommendation';
import { SafeRecommendation } from '../safe/SafeRecommendation';
import { OtherStatusAssets } from '../status/OtherStatusAssets';
import { SrriStatus } from '../status/SrriStatus';
import { Goals } from '../Goals';
import { useTranslation } from 'react-i18next';
import { OtherStatusPayments } from '../status/OtherStatusPayments';
import { AdditionalGoal } from '../AdditionalGoal';
import { ExistingPropertyContracts } from '../status/ExistingPropertyContracts';
import { ExistingPropertyContracts } from '../status/ExistingPensionContracts';

const GoalsStack = createStackNavigator();

export const GoalsNavStack = () => {
  const { t } = useTranslation();
  return (
    <GoalsStack.Navigator initialRouteName={t("Goals.Screens.Goals")}>
      <GoalsStack.Screen name={t("Goals.Screens.Goals")} component={Goals} options={{
        headerLeft: LeftHeader,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
      <GoalsStack.Screen name={t("Goals.Screens.Status")} component={SrriStatus} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_LARGE
        }
      }}/>
      <GoalsStack.Screen name={t("Goals.Screens.StatusContinuedAssets")} component={OtherStatusAssets} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name={t("Goals.Screens.StatusContinuedPayments")} component={OtherStatusPayments} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name={t("Goals.Screens.ExistingPropertyContracts")} component={ExistingPropertyContracts} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name={t("Goals.Screens.ExistingPensionContracts")} component={ExistingPensionContracts} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name={t("Goals.Screens.Safe")} component={SafeRecommendation} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name={t("Goals.Screens.Property")} component={PropertyRecommendation} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name={t("Goals.Screens.Pension")} component={PensionRecommendation} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
      <GoalsStack.Screen name={t("Goals.Screens.AdditionalGoal")} component={AdditionalGoal} options={{
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD
        }
      }}/>
    </GoalsStack.Navigator>
  );
}