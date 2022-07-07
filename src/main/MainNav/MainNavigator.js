import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useSelector } from "react-redux";
import {
    WHITE_DARK,
    ORANGE_RISK,
} from "../../main/resources/styles/colours";
import { Splash } from "../scenes/Splash";
import { LandingNavStack } from "../scenes/landing/LandingNavStack";
import { MyDrawer } from "../scenes/Screens";

const SplashStack = createStackNavigator();
const RootStack = createStackNavigator();
const Stack = createStackNavigator();

const RootNavigator = () => {
    const state = useSelector(state => state.userReducer.userToken)
    const states = useSelector(state => state.userReducer)
    console.log('state', states);
    return (
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
            {state == null || state?.profileCompleted == false || state?.loggedIn == false ?
                (
                    <RootStack.Screen
                        name="LandingNavStack"
                        component={LandingNavStack}
                        options={{
                            title: "",
                            headerBackTitle: "null",
                            headerBackTitleVisible: false,
                        }}
                    />
                ) :
                (
                    <RootStack.Screen name="Main Tabs" component={MyDrawer} />
                )}
        </RootStack.Navigator>
    );
}

const SplashNavigator = () => {
    return (
        <SplashStack.Navigator screenOptions={{ headerShown: false }}>
            <SplashStack.Screen name="Splash Screen" component={Splash} />
        </SplashStack.Navigator>
    )
}

const MainNavigator = () => {
    const theme = useSelector((state) => state.ThemeReducer.theme);



    const MyDarkTheme = {
        dark: true,
        colors: {
            primary: ORANGE_RISK, // header buttons
            secondary: ORANGE_RISK, // header buttons
            background: theme.PRIMARY_BACKGROUND_COLOR,
            card: theme.PRIMARY_BACKGROUND_COLOR, // header and footer
            text: theme.PRIMARY_TEXT_COLOR,
            border: theme.PRIMARY_BORDER_COLOR, // border of header and footer
            notification: WHITE_DARK,
        },
    };
    return (
        <NavigationContainer theme={MyDarkTheme}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="SplashScrn" component={SplashNavigator} />
                <Stack.Screen name="RootNavigator" component={RootNavigator} />
            </Stack.Navigator>
        </NavigationContainer>

    );
}

export default MainNavigator;