import React from "react";
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { UpcomingEvents } from "../UpcomingEvents";
import { PastEvents } from "../PastEvents";
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {
    FONT_SIZE_SMALL_15,
  } from "resources/styles/typography";

const EventsNavigationStack = createMaterialTopTabNavigator();

export const EventsNavigation = () => {
    return (
        <EventsNavigationStack.Navigator
            screenOptions={{
                tabBarLabelStyle: { fontSize: FONT_SIZE_SMALL_15 },
                tabBarItemStyle: { height: hp('10%') },
            }}
        >
             <EventsNavigationStack.Screen name='Upcoming Events' component={UpcomingEvents} />
            <EventsNavigationStack.Screen name='Past Events' component={PastEvents} />
           
        </EventsNavigationStack.Navigator>
    )
}