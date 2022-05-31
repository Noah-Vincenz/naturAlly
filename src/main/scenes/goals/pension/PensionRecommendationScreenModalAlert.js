import React from 'react';
import { SingleButtonAlertModalOKLargeWithOffset } from '../../../util/AlertModal';
import { useTranslation } from 'react-i18next';

export function GoalAmountExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled, scrollOffset}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLargeWithOffset
            modalText={t("Goals.goalAmountExplanation")}
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
            scrollOffset={scrollOffset}
        />
    );
}

export function PensionAmountPredictionExplanationModalAlertOK({modalAlertEnabled, setModalAlertEnabled, scrollOffset}) {
    const { t } = useTranslation();
    return (
        <SingleButtonAlertModalOKLargeWithOffset
            modalText={t("Goals.pensionAmountPredictionExplanation")}
            modalAlertEnabled={modalAlertEnabled} 
            setModalAlertEnabled={setModalAlertEnabled} 
            scrollOffset={scrollOffset}
        />
    );
}

