import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {
  LeftHeader,
  RightHeader,
  MiddleHeader,
  LeftHeaderIcon,
  LeftHeaderBackIcon,
} from 'sections/Headers.js';
import {
  FONT_SIZE_STANDARD_LARGE,
  FONT_SIZE_STANDARD_SMALL,
  FONT_WEIGHT_REGULAR,
} from '../../resources/styles/typography';
import {HomeScreen} from './Home';
import {useTranslation} from 'react-i18next';
import {HomeWelcome} from './HomeWelcome';
import {Channel} from './Channel';
import {VideoStream} from './VideoStream';
import {EventsNavigation} from './EventsNavigation/EventsNavigation';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';

const HomeStack = createStackNavigator();

export const HomeNavStack = ({route, navigation}) => {
  const {t} = useTranslation();

  return (
    <HomeStack.Navigator
      initialRouteName="Welcome"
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
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <HomeStack.Screen
        name="Channel"
        component={Channel}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              navigationScreen="Home"
            />
          ),
          headerRight: RightHeader,
          headerStyle: {
            shadowColor: 'transparent',
            elevation: 0,
          },
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <HomeStack.Screen
        name="Video"
        component={VideoStream}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              navigationScreen="Channel"
            />
          ),
          headerRight: RightHeader,
          headerStyle: {
            shadowColor: 'transparent',
            elevation: 0,
          },
          headerTitleStyle: styles.headerStyle,
        }}
      />
      <HomeStack.Screen
        name="Events"
        component={EventsNavigation}
        options={{
          headerLeft: props => (
            <LeftHeaderBackIcon
              {...props}
              showDrawer={true}
              navigation={navigation}
              navigationScreen="Home"
            />
          ),
          headerRight: RightHeader,
          headerStyle: {
            shadowColor: 'transparent',
            elevation: 0,
          },
          headerTitleStyle: styles.headerStyle,
        }}
      />
    </HomeStack.Navigator>
  );
};

const styles = {
  headerStyle: {
    fontSize: FONT_SIZE_STANDARD_SMALL,
    fontWeight: FONT_WEIGHT_REGULAR,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
};
