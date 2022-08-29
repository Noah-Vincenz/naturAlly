import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
    ActivityIndicator,
    Image,
    ImageBackground,
    Platform,
    SafeAreaView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useSelector } from 'react-redux';
import { MyAppBar } from '../../../components/MyAppBar';
import { OpenModal } from '../util/GoalsScreenModalAlert';
import { setAsyncStorage } from 'src/util/StorageHelper';
import { getStyles } from "./styles";

export function HomeWelcome({ navigation }) {
    const [isLoading, setLoading] = useState(false);
    const { t } = useTranslation();
    const theme = useSelector(state => state.ThemeReducer.theme);
    const styles = getStyles(theme);

    const [openModalAlertEnabled, setOpenModalAlertEnabled] = useState(true);

    useEffect(() => {
        navigation.getParent()?.setOptions({ tabBarStyle: { display: "none" } });
        return () => navigation.getParent()?.setOptions({ tabBarStyle: undefined });

    }, [navigation]);

    const welcomePageAgrred = () => {
        setAsyncStorage('welcomeAgreed', "Agreed");
        navigation.navigate("Home")
    }

    return (
        <SafeAreaView style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {isLoading ? (
                <ActivityIndicator size="large" style={styles.activityIndicator} />
            ) : (
                <View style={styles.container}>
                    <MyAppBar
                        titleName={t('Sun.SunHeading')}
                        titleNameStyle={styles.headerTextStyle}
                    />

                    <View style={styles.mainTopCont}>
                        <Image
                            source={require('resources/img/sun_welcome.png')}
                            style={styles.mainContainer}
                        />
                        <ImageBackground
                            source={require('resources/img/square.png')}
                            style={[styles.mainInnerCon]}>
                            <View style={styles.textMsgContainer}>
                                <Text
                                    style={[
                                        styles.textHeadStyle,
                                        { marginTop: Platform.OS === 'ios' ? hp('1%') : hp('5%') },
                                    ]}>
                                    {t('Sun.SunHeading')}
                                </Text>

                                <Text style={styles.textMessageStyle}>
                                    {t('Sun.SunWelcomeDescription')}
                                </Text>
                                <TouchableOpacity
                                    style={[styles.assessButtonViewStyle]}
                                    onPress={() => welcomePageAgrred()}>
                                    <Text
                                        style={[
                                            styles.investmentButtonTextStyle,
                                        ]}>
                                        {t('ImpactScreen.getStarted')}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </ImageBackground>
                    </View>
                    <View style={styles.loadingContainer}>
                        <Image
                            source={require('resources/img/ic-logo-1.png')}
                            style={styles.loadingImageStyle}
                        />
                        <View style={{ marginTop: hp('1%') }}>
                            <Text style={styles.impactLoadingStyle}>
                                {t('ImpactScreen.loading')}
                            </Text>
                        </View>
                    </View>
                </View>
            )}
            {openModalAlertEnabled && (
                <OpenModal
                    buttonColor={{ backgroundColor: theme.PRIMARY_BUTTON_COLOR }}
                    navigation={navigation}
                    modalText={t("Sun.CongratulationsMarsMessage")}
                    modalAlertEnabled={openModalAlertEnabled}
                    setModalAlertEnabled={setOpenModalAlertEnabled}
                />
            )}
        </SafeAreaView>
    );
}


