import React from 'react';
import { SingleButtonAlertModalOKLarge, SingleButtonAlertModalLetsGo, TwoButtonAlertModal } from 'src/util/AlertModal.js';
import { useTranslation } from 'react-i18next';
import { TwoButtonAlertGoalModal } from '../../../util/AlertModal';

export function ChangesModal({navigation, modalAlertEnabled, setModalAlertEnabled, modalAlertNextScreen, openPopupFromNoPress = false}) {
    const { t } = useTranslation();
    return (
        <TwoButtonAlertModal
            navigation={navigation} 
            modalText={t("Goals.changesModalText")} 
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
            modalAlertNextScreen={modalAlertNextScreen}
            modalAlertIntermediaryScreen={t("Goals.Screens.Status")}
            openPopupFromNoPress={openPopupFromNoPress}
        />
    );
}

export function ChangesGoalModal({navigation, modalAlertEnabled, setModalAlertEnabled, modalAlertNextScreen}) {
    const { t } = useTranslation();
    return (
        <TwoButtonAlertGoalModal
            modalText={t("Goals.goalStatusAlertText")} 
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
        />
    );
}

export function SafeExplanationModalAlertLetsGo({navigation, modalAlertEnabled, setModalAlertEnabled}) {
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

export function PropertyExplanationModalAlertLetsGo({navigation, modalAlertEnabled, setModalAlertEnabled}) {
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

export function PensionExplanationModalAlertLetsGo({navigation, modalAlertEnabled, setModalAlertEnabled}) {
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

export function SafeExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLarge
            modalText={t("Goals.safeExplanationModalText")} 
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
        />
    );
}

export function PropertyExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLarge
            modalText={t("Goals.propertyExplanationModalText")} 
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
        />
    );
}

export function PensionExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLarge
            modalText={t("Goals.pensionExplanationModalText")} 
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
        />
    );
}