import React from 'react';
import { SingleButtonAlertModalOKLargeWithOffset } from '../../../util/AlertModal';
import { useTranslation } from 'react-i18next';

export function PropertyPensionExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled, scrollOffset}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLargeWithOffset
            modalText={t("Goals.propertyPensionExplanation")} 
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
            scrollOffset={scrollOffset}
        />
    );
}

export function PropertyMeasureExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled, scrollOffset}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLargeWithOffset
            modalText={t("Goals.propertyMeasureExplanation")}
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
            scrollOffset={scrollOffset}
        />
    );
}

export function CapitalExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled, scrollOffset}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLargeWithOffset
            modalText={t("Goals.capitalExplanation")} 
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
            scrollOffset={scrollOffset}
        />
    );
}