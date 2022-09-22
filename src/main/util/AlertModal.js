import React from 'react';
import { Dimensions } from 'react-native';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modalbox';
import {
  FONT_SIZE_LARGE,
  FONT_SIZE_STANDARD_SMALL,
  FONT_SIZE_SMALL_16,
} from '/resources/styles/typography';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { GRAY_DARK, RED_GOALS_DARK } from '../resources/styles/colours';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';

export const TwoButtonAlertModal = ({
  navigation,
  modalText,
  modalAlertEnabled,
  setModalAlertEnabled,
  modalAlertNextScreen,
  modalAlertIntermediaryScreen,
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();

  return (
    <Modal
      style={styles.bottomModal}
      position={'bottom'}
      entry={'bottom'}
      isOpen={modalAlertEnabled}
      coverScreen
      isDisabled={!modalAlertEnabled}
      onClosed={() => setModalAlertEnabled(false)}>
      <Text style={styles.singleButtonModalText}>{modalText}</Text>
      <View style={styles.modalButtonsView}>
        <TouchableOpacity
          style={styles.modalButtonLeft}
          onPress={() => {
            setModalAlertEnabled(false);
            navigation.navigate(modalAlertNextScreen, {});
          }}>
          <Text style={[styles.modalButtonText, styles.uppercase]}>
            {t('Goals.GoalScreen.yes')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.modalButtonRight}
          onPress={() => {
            setModalAlertEnabled(false);
            // navigation.navigate(modalAlertIntermediaryScreen, {
            //   nextScreen: modalAlertNextScreen,
            // });
          }}>
          <Text style={[styles.modalButtonText, styles.uppercase]}>
            {t('Goals.GoalScreen.no')}
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export const TwoButtonChangeRecommendationAlertModalFocus = ({
  modalAlertEnabled,
  setModalAlertEnabled,
  focusTextInput,
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  return (
    <Modal
      style={[styles.modal, styles.large]}
      position={'center'}
      isOpen={modalAlertEnabled}
      isDisabled={!modalAlertEnabled}
      onClosed={() => setModalAlertEnabled(false)}>
      <Text style={styles.modalText}>
        {t('Goals.changeRecommendationWarningText')}
      </Text>
      <View style={styles.modalButtonsView}>
        <TouchableOpacity
          style={styles.modalButtonLeft}
          onPress={() => {
            setModalAlertEnabled(false);
          }}>
          <Text style={styles.modalButtonText}>Nein</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.modalButtonRight}
          onPress={() => {
            setModalAlertEnabled(false);
            focusTextInput.current.focus();
          }}>
          <Text style={styles.modalButtonText}>OK</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export const TwoButtonChangeRecommendationAlertModalDateTimePicker = ({
  modalAlertEnabled,
  setModalAlertEnabled,
  slidersToBeEnabledFunctions,
  onDateChangeFunction,
  onDateChangeParam1,
  onDateChangeParam2,
  setChangeAlertAlreadyDisplayedFunction,
  scrollOffset,
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  return (
    <Modal
      style={styles.bottomModal}
      position={'bottom'}
      coverScreen 
      isOpen={modalAlertEnabled}
      isDisabled={!modalAlertEnabled}
      onClosed={() => setModalAlertEnabled(false)}>
      <Text style={styles.singleButtonModalText}>
        {t('Goals.changeRecommendationWarningText')}
      </Text>
      <View style={styles.modalButtonsView}>
        <TouchableOpacity
          style={styles.modalButtonLeft}
          onPress={() => {
            setModalAlertEnabled(false);
          }}>
          <Text style={styles.modalButtonText}>{t('Goals.GoalScreen.no').toUpperCase()}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.modalButtonRight}
          onPress={() => {
            setModalAlertEnabled(false);
            onDateChangeFunction(onDateChangeParam1, onDateChangeParam2);
            setChangeAlertAlreadyDisplayedFunction(true);
            slidersToBeEnabledFunctions.forEach(func => {
              func(true);
            });
          }}>
          <Text style={styles.modalButtonText}>{t('ok').toUpperCase()}</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export const TwoButtonChangeRecommendationAlertModalSlider = ({
  modalAlertEnabled,
  setModalAlertEnabled,
  slidersToBeEnabledFunctions,
  setChangeAlertAlreadyDisplayedFunction,
  scrollOffset,
}) => {
  console.log(
    '==========TwoButtonChangeRecommendationAlertModalSlider===========',
  );
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  return (
    <Modal
      style={[styles.bottomModal]}
      position={'bottom'}
      coverScreen
      isOpen={modalAlertEnabled}
      isDisabled={!modalAlertEnabled}
      onClosed={() => setModalAlertEnabled(false)}>
      <Text style={styles.singleButtonModalText}>
        {t('Goals.changeRecommendationWarningText')}
      </Text>
      <View style={styles.modalButtonsView}>
        <TouchableOpacity
          style={styles.modalButtonLeft}
          onPress={() => {
            setModalAlertEnabled(false);
          }}>
          <Text style={styles.modalButtonText}>
            {t('Goals.GoalScreen.no').toUpperCase()}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.modalButtonRight}
          onPress={() => {
            setModalAlertEnabled(false);
            setChangeAlertAlreadyDisplayedFunction(true);
            slidersToBeEnabledFunctions.forEach(func => {
              func(true);
            });
          }}>
          <Text style={styles.modalButtonText}>{t('ok').toUpperCase()}</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export const SingleButtonAlertModalLetsGo = ({
  navigation,
  modalText,
  modalAlertEnabled,
  setModalAlertEnabled,
  modalAlertNextScreen,
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  return (
    <Modal
      style={styles.bottomModal}
      position={'bottom'}
      coverScreen
      isOpen={modalAlertEnabled}
      isDisabled={!modalAlertEnabled}
      onClosed={() => setModalAlertEnabled(false)}>
      <Text style={styles.singleButtonModalText}>{modalText}</Text>
      <View style={styles.modalButtonsView}>
        <TouchableOpacity
          style={styles.modalButtonSingle}
          onPress={() => {
            setModalAlertEnabled(false);
            // navigation.navigate('Status', {
            //   nextScreen: modalAlertNextScreen,
            // });
          }}>
          <Text style={[styles.modalButtonText, styles.uppercase]}>
            {t('ok')}
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export const SingleButtonAlertModalOKSmall = ({
  modalText,
  modalAlertEnabled,
  setModalAlertEnabled,
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <Modal
      style={styles.modal}
      position={'center'}
      isOpen={modalAlertEnabled}
      isDisabled={!modalAlertEnabled}
      onClosed={() => setModalAlertEnabled(false)}>
      <Text style={styles.singleButtonModalText}>{modalText}</Text>
      <View style={styles.modalButtonsView}>
        <TouchableOpacity
          style={styles.modalButtonSingle}
          onPress={() => {
            setModalAlertEnabled(false);
          }}>
          <Text style={styles.modalButtonText}>OK</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export const SingleButtonAlertModalOKLarge = ({
  modalText,
  modalAlertEnabled,
  setModalAlertEnabled,
  scrollOffset,
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    // <Modal
    //   style={[styles.modal, styles.large]}
    //   position={"bottom"}
    //   isOpen={modalAlertEnabled}
    //   isDisabled={!modalAlertEnabled}
    //   onClosed={() => setModalAlertEnabled(false)}>
    //     <Text style={styles.singleButtonModalText}>{modalText}</Text>
    //     <View style={styles.modalButtonsView}>
    //         <TouchableOpacity style={styles.modalButtonSingle} onPress={() => {
    //           setModalAlertEnabled(false);
    //         }}>
    //             <Text style={styles.modalButtonText}>OK</Text>
    //         </TouchableOpacity>
    //     </View>
    //   </Modal>
    <Modal
      style={styles.bottomModal}
      coverScreen
      position={'bottom'}
      isOpen={modalAlertEnabled}
      isDisabled={!modalAlertEnabled}
      onClosed={() => setModalAlertEnabled(false)}>
      <Text style={styles.singleButtonModalText}>{modalText}</Text>
      <TouchableOpacity
        style={styles.modalButtonSingle}
        onPress={() => {
          setModalAlertEnabled(false);
        }}>
        <Text style={styles.modalButtonText}>OK</Text>
      </TouchableOpacity>
    </Modal>
  );
};

export const SingleButtonAlertModalOKLargeWithOffset = ({
  modalText,
  modalAlertEnabled,
  setModalAlertEnabled,
  scrollOffset,
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const { t } = useTranslation();
  return (
    <Modal
      style={styles.bottomModal}
      position={'bottom'}
      coverScreen
      isOpen={modalAlertEnabled}
      isDisabled={!modalAlertEnabled}
      onClosed={() => setModalAlertEnabled(false)}>
      <Text style={styles.singleButtonModalText}>{modalText}</Text>
      <View style={styles.modalButtonsView}>
        <TouchableOpacity
          style={styles.modalButtonSingle}
          onPress={() => {
            setModalAlertEnabled(false);
          }}>
          <Text style={[styles.modalButtonText, styles.uppercase]}>
            {t('ok')}
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const getStyles = theme =>
  StyleSheet.create({
    modal: {
      backgroundColor: GRAY_DARK,
      borderRadius: 15,
      alignItems: 'center',
      width: '70%',
      height: 'auto',
    },
    modal2: {
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderRadius: 15,
      width: '90%',
      height: 'auto',
      position: 'absolute',
    },
    scrollView: {
      position: 'relative',
      top: Dimensions.get('screen').height / 2,
    },
    large: {
      width: '100%',
    },
    modalText: {
      textAlign: 'center',
      padding: '4%',
      alignSelf: 'center',
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    contentText: {
      fontSize: FONT_SIZE_SMALL_16,
      color: theme.PRIMARY_TEXT_COLOR,
      padding: '4%',
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    singleButtonModalText: {
      paddingVertical: '4%',
      paddingHorizontal: '2%',
      alignSelf: 'center',
      fontSize: FONT_SIZE_SMALL_16,
      color: theme.PRIMARY_TEXT_COLOR,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      textAlign: 'left',
    },
    modalButtonsView: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-evenly',
      alignItems: 'center',
    },
    modalButtonLeft: {
      width: '40%',
      backgroundColor: theme.RED_MARS,
      padding: '4%',
      borderRadius: 15,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderWidth: 1,
    },
    modalButtonRight: {
      width: '40%',
      backgroundColor: 'transparent',
      padding: '4%',
      borderRadius: 15,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderWidth: 1,
    },
    modalButtonSingle: {
      width: '90%',
      backgroundColor: RED_GOALS_DARK,
      padding: '4%',
      borderRadius: 10,
      justifyContent: 'center',
      alignSelf: 'center',
      // borderColor: theme.PRIMARY_BORDER_COLOR,
      // borderWidth: 0.25
    },
    modalButtonText: {
      color: theme.WHITE,
      alignSelf: 'center',
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    bottomModal: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 'auto',
      backgroundColor: GRAY_DARK,
      borderTopLeftRadius: 40,
      borderTopRightRadius: 40,
      paddingVertical: 10,
      paddingBottom: 30,
    },
    uppercase: {
      textTransform: 'uppercase',
    },
  });
