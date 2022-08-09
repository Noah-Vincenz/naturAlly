import React from 'react';
import { SingleButtonAlertModalOKLarge, SingleButtonAlertModalLetsGo, TwoButtonAlertModal, TwoButtonAlertModalNew, SingleButtonAlertModalWelcomeLarge, TwoButtonAlertModalSupporter } from 'src/util/AlertModal.js';
import { useTranslation } from 'react-i18next';

export function ChangesModal({ navigation, modalAlertEnabled, setModalAlertEnabled, modalAlertNextScreen }) {
    const { t } = useTranslation();
    return (
        <TwoButtonAlertModal
            navigation={navigation}
            modalText={t("Goals.changesModalText")}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
            modalAlertNextScreen={modalAlertNextScreen}
            modalAlertIntermediaryScreen={t("Goals.Screens.Status")}
        />
    );
}
export function OpenModal({ navigation, modalAlertEnabled, setModalAlertEnabled, modalAlertNextScreen, modalText, buttonColor }) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalWelcomeLarge
            buttonColor={buttonColor}
            navigation={navigation}
            modalText={modalText}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
            modalAlertNextScreen={modalAlertNextScreen}
            modalAlertIntermediaryScreen={t("Goals.Screens.Status")}
        />
    );
}
export function OpenModalTwoButton({ navigation, modalAlertEnabled, setModalAlertEnabled, modalAlertNextScreen, modalText, buttonColor, buttonColor1, headerText, source }) {
    const { t } = useTranslation();
    console.log('asdf',buttonColor);
    return (
        <TwoButtonAlertModalSupporter
            buttonColor={buttonColor}
            buttonColor1={buttonColor1}
            navigation={navigation}
            modalText={modalText}
            headerText={headerText}
            source={source}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
            modalAlertNextScreen={modalAlertNextScreen}
            modalAlertIntermediaryScreen={t("Goals.Screens.Status")}
        />
    );
}

export function ChangesModalNew({ navigation, modalAlertEnabled, setModalAlertEnabled, modalAlertNextScreen, textData }) {
    const { t } = useTranslation();
    return (
        <TwoButtonAlertModalNew
            navigation={navigation}
            modalText={textData}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
            modalAlertNextScreen={modalAlertNextScreen}
        />
    );
}

export function SafeExplanationModalAlertLetsGo({ navigation, modalAlertEnabled, setModalAlertEnabled }) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalLetsGo
            navigation={navigation}
            modalText={t("Goals.safeExplanationModalText")}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
            modalAlertNextScreen={t("Goals.Screens.Safe")}
        />
    );
}

export function PropertyExplanationModalAlertLetsGo({ navigation, modalAlertEnabled, setModalAlertEnabled }) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalLetsGo
            navigation={navigation}
            modalText={t("Goals.propertyExplanationModalText")}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
            modalAlertNextScreen={t("Goals.Screens.Property")}
        />
    );
}

export function PensionExplanationModalAlertLetsGo({ navigation, modalAlertEnabled, setModalAlertEnabled }) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalLetsGo
            navigation={navigation}
            modalText={t("Goals.pensionExplanationModalText")}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
            modalAlertNextScreen={t("Goals.Screens.Pension")}
        />
    );
}

export function SafeExplanationModalAlertOK({ modalAlertEnabled, setModalAlertEnabled }) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLarge
            modalText={t("Goals.safeExplanationModalText")}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
        />
    );
}

export function PropertyExplanationModalAlertOK({ modalAlertEnabled, setModalAlertEnabled }) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLarge
            modalText={t("Goals.propertyExplanationModalText")}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
        />
    );
}

export function PensionExplanationModalAlertOK({ modalAlertEnabled, setModalAlertEnabled }) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLarge
            modalText={t("Goals.pensionExplanationModalText")}
            modalAlertEnabled={modalAlertEnabled}
            setModalAlertEnabled={setModalAlertEnabled}
        />
    );
}