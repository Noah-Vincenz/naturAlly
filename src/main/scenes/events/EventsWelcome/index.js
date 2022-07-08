import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { getStyles } from "./styles";
import { OpenModal } from '../util/GoalsScreenModalAlert';
import { setAsyncStorage } from 'src/util/StorageHelper';

const HeaderTitle = ({ title , style}) => {
    return (
        <View>
            <Text style={style.headerTitle}>{title}</Text>
        </View>)
}

const HeaderImage = ({ imageurl, style }) => {
    return (
        <View style={style.imageContainer}>
            <Image source={imageurl} style={{ width: 100, height: 100, marginTop: -50 }} />
        </View>
    )
}

export function EventsWelcome({ navigation }) {
    const theme = useSelector((state) => state.ThemeReducer.theme);
    const { t } = useTranslation();
    const styles = getStyles(theme);
    const [openModalAlertEnabled, setOpenModalAlertEnabled] = useState(true);

    useEffect(() => {
        // if (changesModalAlertNextScreen == true) {
        //     return navigation.navigate("Goal")
        // }
        navigation.getParent()?.setOptions({ tabBarStyle: { display: "none" } });
        return () => navigation.getParent()?.setOptions({ tabBarStyle: undefined });

    }, [navigation]);

    const welcomePageAgrred = () => {
        setAsyncStorage('welcomeAgreed', "Agreed");
        navigation.navigate("Goal")

    }

    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <View style={styles.cardContainer}>
                    <HeaderImage
                        imageurl={require("resources/img/sun_welcome.png")}
                        style={styles}
                    />
                    <View style={styles.allTextContainer}>
                        <HeaderTitle
                            title={t('Sun.SunHeading')}
                            style={styles}
                        />
                        <Text style={styles.initialExplanationGoals}>{t('Sun.SunWelcomeDescription')}</Text>
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity style={styles.btnStyle} onPress={() => {
                                welcomePageAgrred()
                            }}
                            >
                                <Text style={styles.btnText}>GET STARTED</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <View style={styles.bottomImageContainer}>
                    <Image source={require('resources/img/naturAlly-logo-dark.png')} style={styles.bottomImage} blurRadius={3} />
                    <Text style={styles.bottomText}>Loading...</Text>
                </View>
            </View>
            {openModalAlertEnabled && (
                <OpenModal
                    navigation={navigation}
                    modalText={t("Sun.CongratulationsMarsMessage")}
                    modalAlertEnabled={openModalAlertEnabled}
                    setModalAlertEnabled={setOpenModalAlertEnabled}
                />
            )}

        </View>

    )
}