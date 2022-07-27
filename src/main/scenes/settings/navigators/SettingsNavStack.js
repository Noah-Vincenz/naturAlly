import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { useTranslation } from "react-i18next";
import { LeftHeader, RightHeader, MiddleHeader, LeftHeaderIcon } from "sections/Headers.js";
import { FONT_SIZE_STANDARD_SMALL } from "../../../resources/styles/typography";
import { Settings } from "../Settings";

const SettingsStack = createStackNavigator();

export const SettingsNavStack = ({ navigation }) =>{
    const {t} = useTranslation()
    return(
        <SettingsStack.Navigator initialRouteName="Settings">
            <SettingsStack.Screen 
            name="Settings"
            component={Settings}
            options={{
                headerLeft: (props) => <LeftHeaderIcon {...props} showDrawer={true} navigation={navigation} />,
                headerTitleStyle: {
                  fontSize: FONT_SIZE_STANDARD_SMALL,
                  alignSelf:'center'  
                }
              }}
            />
        </SettingsStack.Navigator>
    )
}