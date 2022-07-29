import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LeftHeader, RightHeader, MiddleHeader, LeftHeaderIcon } from "sections/Headers.js";
import { FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from "../../resources/styles/typography";
import { HomeScreen } from "./Home/HomeScreen";
import { useTranslation } from "react-i18next";
import { HomeWelcome } from "./HomeWelcome";

const HomeStack = createStackNavigator();

export const HomeNavStack = ({route, navigation}) => {
  const { t } = useTranslation();
 
  return (
    <HomeStack.Navigator
      initialRouteName="Welcome"
    >
      <HomeStack.Screen
        name="Welcome"
        component={HomeWelcome}
        options={{
          headerLeft: (props) => <LeftHeaderIcon {...props} showDrawer={true} navigation={navigation} />,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf:'center'  
          }
        }}
      />
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerLeft: (props) => <LeftHeaderIcon {...props} showDrawer={true} navigation={navigation} />,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf:'center'  
          }
        }}
      />
    </HomeStack.Navigator>
  );
};
