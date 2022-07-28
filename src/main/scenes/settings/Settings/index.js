import React, { useState, useEffect } from "react";
import { View, SafeAreaView, Text, Image, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { getStyles } from "./style";
import { ScrollView } from "react-native-gesture-handler";

export function Settings({ navigation }) {

    const theme = useSelector((state) => state.ThemeReducer.theme);
    const themeColor = useSelector((state) => state.ThemeReducer.color);
    const { t } = useTranslation();
    const styles = getStyles(theme, themeColor);
    const profilePic = require("../../../resources/img/profile_pic.png")

    return (
        <View style={styles.safeArea}>
            <ScrollView>
                <View style={styles.headerContainer}>
                    <Image
                        source={profilePic}
                    />
                    <Text style={[styles.headerText, styles.headerText1]}>anupam</Text>
                    <Text style={[styles.headerText, styles.headerText2]}>anupam@gm.co</Text>
                </View>
                <View style={styles.titleContainer}>
                    <Text style={[styles.headerText,styles.headerText1]}>Account Settings</Text>
                </View>
                <View style={styles.mainContainer}>
                    <TouchableOpacity onPress={()=>{}} style={styles.mainContainer2}>
                        <Text style={[styles.headerText, styles.headerText1]}>Edit profile</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{}} style={styles.mainContainer2}>
                        <Text style={[styles.headerText, styles.headerText1]}>Set Face Id</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{}} style={styles.mainContainer2}>
                        <Text style={[styles.headerText, styles.headerText1]}>Change password</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{}} style={styles.mainContainer2}>
                        <Text style={[styles.headerText, styles.headerText1]}>Language</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{}} style={styles.mainContainer2}>
                        <Text style={[styles.headerText, styles.headerText1]}>Push notifications</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{}} style={styles.mainContainer2}>
                        <Text style={[styles.headerText, styles.headerText1]}>Dark mode</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{}} style={styles.mainContainer2}>
                        <Text style={[styles.headerText, styles.headerText1]}>About us</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{}} style={styles.mainContainer2}>
                        <Text style={[styles.headerText, styles.headerText1]}>Privacy policy</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{}} style={styles.mainContainer2}>
                        <Text style={[styles.headerText, styles.headerText1]}>Terms and conditions</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}