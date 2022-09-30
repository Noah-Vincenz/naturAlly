import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LeftHeader, RightHeader, MiddleHeader, LeftHeaderIcon, LeftHeaderBackIcon } from "sections/Headers.js";
import { FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from "../../resources/styles/typography";
import { HomeScreen } from "./Home";
import { useTranslation } from "react-i18next";
import { HomeWelcome } from "./HomeWelcome";
import { Channel } from "./Channel";
import { VideoStream } from "./VideoStream";
import { EventsNavigation } from "./EventsNavigation/EventsNavigation";

const HomeStack = createStackNavigator();

export const HomeNavStack = ({ route, navigation }) => {
  const { t } = useTranslation();

  return (
    <HomeStack.Navigator
      initialRouteName="Welcome"
    >
      <HomeStack.Screen
        name="Welcome"
        component={HomeWelcome}
        options={{
          headerShown: false,
        }}
      />
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerLeft: props => (
            <LeftHeaderIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
            />
          ),
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf: 'center'
          }
        }}
      />
      <HomeStack.Screen
        name="Channel"
        component={Channel}
        options={{
          headerLeft: (props) => <LeftHeaderBackIcon
            {...props}
            showDrawer={true}
            navigation={navigation}
            navigationScreen="Home"
          />,
          headerRight: RightHeader,
          headerStyle: {
            shadowColor: 'transparent',
            elevation: 0,
          },
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf: 'center'
          }
        }}
      />
      <HomeStack.Screen
        name="VideoStream"
        component={VideoStream}
        options={{
          headerLeft: (props) => <LeftHeaderBackIcon
            {...props}
            showDrawer={true}
            navigation={navigation}
            navigationScreen="Channel"
          />,
          headerRight: RightHeader,
          headerStyle: {
            shadowColor: 'transparent',
            elevation: 0,
          },
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf: 'center'
          }
        }}
      />
      <HomeStack.Screen
        name="Events"
        component={EventsNavigation}
        options={{
          headerLeft: (props) => <LeftHeaderBackIcon
            {...props}
            showDrawer={true}
            navigation={navigation}
            navigationScreen="Home"
          />,
          headerRight: RightHeader,
          headerStyle: {
            shadowColor: 'transparent',
            elevation: 0,
          },
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf: 'center'
          }
        }}
      />
    </HomeStack.Navigator>
  );
};
