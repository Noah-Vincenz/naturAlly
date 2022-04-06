import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Dimensions, Platform, Text } from "react-native";
const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

const Drawer = createDrawerNavigator();
import { BottomTabNavigation } from "./TabNavigation";
import DrawerSidebar from "../components/DrawerSidebar";

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      initialRouteName="HomeDrawer"
      screenOptions={{
        activeTintColor: "#81B247",
        drawerStyle: {
          width: "60%",
        },
      }}
      drawerContent={(props) => <DrawerSidebar {...props} />}
    >
      <Drawer.Screen
        options={{
          headerShown: false,
        }}
        name="HomeDrawer"
        component={BottomTabNavigation}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
