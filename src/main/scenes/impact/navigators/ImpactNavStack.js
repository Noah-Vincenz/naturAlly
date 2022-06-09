import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ImpactScreen } from '../ImpactScreen';
import { LeftHeader, RightHeader,MiddleHeader, LeftHeaderIcon, LeftHeaderBackIcon } from '../../../sections/Headers';
import { FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';
import { useTranslation } from "react-i18next";
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';


const ImpactStack = createStackNavigator();

import { Earth } from '../Earth';
import { Profile } from '../Profile';
import { QuestAnsr } from '../QuestAnsr';

export const ImpactNavStack = ({route}) => {
  const { t } = useTranslation();
  return (
    <ImpactStack.Navigator 
       initialRouteName="Earth"
    >
      <ImpactStack.Screen 
         name="Earth" 
         component={Earth}
          options={{
            headerLeft: LeftHeaderIcon,
            headerRight: RightHeader,
            headerTitleStyle: {
              fontSize: FONT_SIZE_STANDARD_SMALL,
              alignSelf:'center', 
              fontFamily: FONT_FAMILY_NETTO_PRO
            }
          }}
      />
      <ImpactStack.Screen 
         name="Profile" 
         component={Profile}
          options={{
            headerLeft: LeftHeaderIcon,
            headerRight: RightHeader,
            headerTitleStyle: {
              fontSize: FONT_SIZE_STANDARD_SMALL,
              alignSelf:'center', 
              fontFamily: FONT_FAMILY_NETTO_PRO
            }
          }}
      />
      <ImpactStack.Screen 
         name="QuestAnsr" 
         component={QuestAnsr}
          options={{
            headerLeft: LeftHeaderBackIcon,
            headerRight: RightHeader,
            headerTitle:"Impact",
            headerTitleStyle: {
              fontSize: FONT_SIZE_STANDARD_SMALL,
              alignSelf:'center', 
              fontFamily: FONT_FAMILY_NETTO_PRO
            }
          }}
      />
    </ImpactStack.Navigator>
  );
}