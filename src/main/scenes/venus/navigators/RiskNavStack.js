import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LeftHeader, RightHeader, MiddleHeader, LeftHeaderIcon } from "sections/Headers.js";
import { FONT_SIZE_STANDARD_SMALL } from "resources/styles/typography";
import { useTranslation } from "react-i18next";
import { VenusProfile } from "../VenusProfile";

const RiskStack = createStackNavigator();

export const RiskNavStack = ({route}) => {
  const { t } = useTranslation();
 
  return (
    <RiskStack.Navigator
      initialRouteName="VenusProfile"
      screenOptions={{
        headerLeft: LeftHeaderIcon,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL,
          alignSelf:'center',
          
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
        },
        //headerTitle: () => <MiddleHeader name={t(`${route.name}.header`)} />
      }}
    >
      <RiskStack.Screen
        name="VenusProfile"
        component={VenusProfile} 
      />
    </RiskStack.Navigator>
  );
};
