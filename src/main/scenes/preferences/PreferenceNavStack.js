import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LeftHeader, RightHeader } from "sections/Headers.js";
import { FONT_SIZE_STANDARD_LARGE } from "../../resources/styles/typography";
import { PreferenceMainScreen } from "./PreferenceMainScreen";
import { PreferenceDesign } from "./preferenceScreens/PreferenceDesign";
import { PreferenceAccount } from "./preferenceScreens/PreferenceAccount";
import {PreferenceSecurityNavStack} from "./preferenceScreens/Security/PreferenceSecurityNavStack"
import {PreferenceNotification} from "./preferenceScreens/PreferenceNotification"
import {PreferencePrivacy} from "./preferenceScreens/PreferencePrivacy"
import { useTranslation } from "react-i18next";
import { LeftHeaderPop } from "../../sections/Headers";
import { MiddleHeader, BackHeader} from "../../sections/Headers";
import { Button } from "react-native";


const PreferenceStack = createStackNavigator();

// Home Screens
export const PreferenceNavStack = () => {
  const { t } = useTranslation();
  return (
    <PreferenceStack.Navigator initialRouteName="Main"  screenOptions={({route})=>({
      headerTitleAlign:"center",
      
      headerTitle: () => <MiddleHeader name={t(`Header.${route.name}`)} />,
      headerTitleStyle: {
        fontSize: FONT_SIZE_STANDARD_LARGE,
        
      },
      headerStyle: {
        elevation: 0,
        shadowOpacity: 0,
        
      },
      
      
      
    })} >
      <PreferenceStack.Screen name="PreferenceMain" component={PreferenceMainScreen}/>
      <PreferenceStack.Screen name="PreferenceDesign" component={PreferenceDesign} />
      <PreferenceStack.Screen name="PreferenceNotification" component={PreferenceNotification}/>
      <PreferenceStack.Screen name="PreferencePrivacy" component={PreferencePrivacy} />
      <PreferenceStack.Screen name="PreferenceProfile" component={PreferenceAccount}/>
      <PreferenceStack.Screen name="PreferenceSecurityNavStack" component={PreferenceSecurityNavStack}/>
    </PreferenceStack.Navigator>
  );
};
