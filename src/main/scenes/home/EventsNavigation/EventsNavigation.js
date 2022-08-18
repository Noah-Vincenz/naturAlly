import React from "react";
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { UpcomingEvents } from "../UpcomingEvents";
import { PastEvents } from "../PastEvents";
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

const EventsNavigationStack = createMaterialTopTabNavigator();

export const EventsNavigation = () => {
    return (
        <EventsNavigationStack.Navigator
            screenOptions={{
                tabBarLabelStyle: { fontSize: 15 },
                tabBarItemStyle: { height: hp('10%') },
            }}
        >
            <EventsNavigationStack.Screen name='Past Events' component={PastEvents} />
            <EventsNavigationStack.Screen name='Upcoming Events' component={UpcomingEvents} />
        </EventsNavigationStack.Navigator>
    )
}