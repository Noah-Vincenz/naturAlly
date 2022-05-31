import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {FONT_SIZE_STANDARD_LARGE} from '../../../resources/styles/typography';
import {LeftHeader, MiddleHeader, RightHeader} from '../../../sections/Headers';
import {ImpactScreen} from '../ImpactScreen';
const ImpactStack = createStackNavigator();

// Impact Screens
export const ImpactNavStack = ({route}) => {
  const {t} = useTranslation();
  return (
    <ImpactStack.Navigator
      initialRouteName="Impact"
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
        headerTitle: () => <MiddleHeader name={t(`${route.name}.header`)} />,
      }}>
      <ImpactStack.Screen name="Impact" component={ImpactScreen} />
    </ImpactStack.Navigator>
  );
};
