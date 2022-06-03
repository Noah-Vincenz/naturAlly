import React from 'react';
import { SingleButtonAlertModalOKLarge } from '../../../util/AlertModal';
import { useTranslation } from 'react-i18next';

export function Srri1_2ExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLarge
            modalText={t("Goals.srri1_2AlertExplanation")}
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
        />
    );
}

export function Srri3ExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLarge
            modalText={t("Goals.srri3AlertExplanation")}
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
        />
    );
}

export function PortfolioExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLarge
            modalText={t("Goals.portfolioAlertExplanation")}
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
        />
    );
}
