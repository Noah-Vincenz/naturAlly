import React, {  } from 'react';
import { Dimensions } from 'react-native';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modalbox';
import { FONT_SIZE_LARGE,FONT_SIZE_SMALL,FONT_SIZE_STANDARD, FONT_SIZE_STANDARD_SMALL } from '/resources/styles/typography';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { PINK } from 'resources/styles/colours';
import { heightPercentageToDP } from 'react-native-responsive-screen';

export const TwoButtonAlertModal = ({navigation, modalText, modalAlertEnabled, setModalAlertEnabled, modalAlertNextScreen, modalAlertIntermediaryScreen}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  return (
        <Modal style={styles.modal1} position={"center"} isOpen={modalAlertEnabled} isDisabled={!modalAlertEnabled} onClosed={() => setModalAlertEnabled(false)}>
            <Text style={styles.modalText}>{modalText}</Text>
            <View style={styles.modalButtonsView}>
                <TouchableOpacity style={styles.modalButtonLeft} onPress={() => {
                    setModalAlertEnabled(false);
                    navigation.navigate(modalAlertNextScreen, {});
                }}>
                    <Text style={styles.modalButtonText}>No</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButtonRight} onPress={() => {
                    setModalAlertEnabled(false);
                    navigation.navigate(modalAlertIntermediaryScreen, {
                        nextScreen: modalAlertNextScreen
                    });
                }}>
                    <Text style={styles.modalButtonText}>Yes</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    );
}

export const TwoButtonAlertModalNew = ({navigation, modalText, modalAlertEnabled, setModalAlertEnabled, modalAlertNextScreen}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  return (
        <Modal style={styles.modal1} position={"center"} isOpen={modalAlertEnabled} isDisabled={!modalAlertEnabled} onClosed={() => setModalAlertEnabled(false)}>
            <Text style={styles.modalText}>{modalText}</Text>
            <View style={styles.modalButtonsView}>
                <TouchableOpacity style={styles.modalButtonLeft} onPress={() => {
                    setModalAlertEnabled(false);
                }}>
                    <Text style={styles.modalButtonText}>No</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButtonRight} onPress={() => {
                    setModalAlertEnabled(false);
                    navigation.navigate(modalAlertNextScreen, {
                    });
                }}>
                    <Text style={styles.modalButtonText}>Yes</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    );
}

export const TwoButtonChangeRecommendationAlertModalFocus = ({modalAlertEnabled, setModalAlertEnabled, focusTextInput}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme);
  const { t } = useTranslation();
  return (
      <Modal style={[styles.modal, styles.large]} position={"center"} isOpen={modalAlertEnabled} isDisabled={!modalAlertEnabled} onClosed={() => setModalAlertEnabled(false)}>
          <Text style={styles.modalText}>{t("Goals.changeRecommendationWarningText")}</Text>
          <View style={styles.modalButtonsView}>
              <TouchableOpacity style={styles.modalButtonLeft} onPress={() => {
                  setModalAlertEnabled(false);
              }}>
                  <Text style={styles.modalButtonText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButtonRight} onPress={() => {
                  setModalAlertEnabled(false);
                  focusTextInput.current.focus();
              }}>
                  <Text style={styles.modalButtonText}>OK</Text>
              </TouchableOpacity>
          </View>
      </Modal>
  );
}

export const TwoButtonChangeRecommendationAlertModalDateTimePicker = ({modalAlertEnabled, setModalAlertEnabled, slidersToBeEnabledFunctions, onDateChangeFunction, onDateChangeParam1, onDateChangeParam2, setChangeAlertAlreadyDisplayedFunction}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme);
  const { t } = useTranslation();
  return (
      <Modal 
        style={[styles.modal2]} 
        position={"top"}
        isOpen={modalAlertEnabled} 
        isDisabled={!modalAlertEnabled} 
        onClosed={() => setModalAlertEnabled(false)}>
          <Text style={styles.modalText}>{t("Goals.changeRecommendationWarningText")}</Text>
          <View style={styles.modalButtonsView}>
              <TouchableOpacity style={styles.modalButtonLeft} onPress={() => {
                  setModalAlertEnabled(false);
              }}>
                  <Text style={styles.modalButtonText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButtonRight} onPress={() => {
                  setModalAlertEnabled(false);
                  onDateChangeFunction(onDateChangeParam1, onDateChangeParam2);
                  setChangeAlertAlreadyDisplayedFunction(true);
                  slidersToBeEnabledFunctions.forEach(func => {
                    console.log("function11111",func)
                    func(true);
                  })
              }}>
                  <Text style={styles.modalButtonText}>OK</Text>
              </TouchableOpacity>
          </View>
      </Modal>
  );
}

export const TwoButtonChangeRecommendationAlertModalSlider = ({modalAlertEnabled, setModalAlertEnabled, slidersToBeEnabledFunctions, setChangeAlertAlreadyDisplayedFunction}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme);
  const { t } = useTranslation();
  return (
      <Modal 
        style={[styles.modal2]}
        position={"top"} 
        isOpen={modalAlertEnabled} 
        isDisabled={!modalAlertEnabled} 
        onClosed={() => setModalAlertEnabled(false)}>
          <Text style={styles.modalText}>{t("Goals.changeRecommendationWarningText")}</Text>
          <View style={styles.modalButtonsView}>
              <TouchableOpacity style={styles.modalButtonLeft} onPress={() => {
                  setModalAlertEnabled(false);
              }}>
                  <Text style={styles.modalButtonText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButtonRight} onPress={() => {
                  setModalAlertEnabled(false);
                  setChangeAlertAlreadyDisplayedFunction(true);
                  // slidersToBeEnabledFunctions.forEach(func => {
                  //   console.log("hello from alert func=====>",func)
                  //   func(true);
                  // })
                  slidersToBeEnabledFunctions(true)
              }}>
                  <Text style={styles.modalButtonText}>OK</Text>
              </TouchableOpacity>
          </View>
      </Modal>
  );
}

export const SingleButtonAlertModalLetsGo = ({navigation, modalText, modalAlertEnabled, setModalAlertEnabled, modalAlertNextScreen}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  return (
      <Modal style={[styles.modal, styles.large]} position={"center"} isOpen={modalAlertEnabled} isDisabled={!modalAlertEnabled} onClosed={() => setModalAlertEnabled(false)}>
          <Text style={styles.singleButtonModalText}>{modalText}</Text>
          <View style={styles.modalButtonsView}>
              <TouchableOpacity style={styles.modalButtonSingle} onPress={() => {
                setModalAlertEnabled(false);
                navigation.navigate('Status', {
                  nextScreen: modalAlertNextScreen
                });
              }}>
                  <Text style={styles.modalButtonText}>Los geht's</Text>
              </TouchableOpacity>
          </View>
      </Modal>
  );
}

export const SingleButtonAlertModalOKSmall = ({modalText, modalAlertEnabled, setModalAlertEnabled}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  return (
      <Modal style={styles.modal} position={"center"} isOpen={modalAlertEnabled} isDisabled={!modalAlertEnabled} onClosed={() => setModalAlertEnabled(false)}>
          <Text style={styles.singleButtonModalText}>{modalText}</Text>
          <View style={styles.modalButtonsView}>
              <TouchableOpacity style={styles.modalButtonSingle} onPress={() => {
                setModalAlertEnabled(false);
              }}>
                  <Text style={styles.modalButtonText}>OK</Text>
              </TouchableOpacity>
          </View>
      </Modal>
  );
}

export const SingleButtonAlertModalOKLarge = ({modalText, modalAlertEnabled, setModalAlertEnabled}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  return (
    <Modal 
      style={[styles.modal, styles.large]} 
      position={"center"} 
      isOpen={modalAlertEnabled} 
      isDisabled={!modalAlertEnabled} 
      onClosed={() => setModalAlertEnabled(false)}>
        <Text style={styles.singleButtonModalText}>{modalText}</Text>
        <View style={styles.modalButtonsView}>
            <TouchableOpacity style={styles.modalButtonSingle} onPress={() => {
              setModalAlertEnabled(false);
            }}>
                <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
        </View>
      </Modal>
  );
}

export const SingleButtonAlertModalOKLargeWithOffset = ({modalText, modalAlertEnabled, setModalAlertEnabled}) => {
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  return (
    <Modal 
      style={[styles.modal2, {
        alignItems: 'center',
       // top: scrollOffset
      }]} 
      position={"top"} 
      isOpen={modalAlertEnabled} 
      isDisabled={!modalAlertEnabled} 
      onClosed={() => setModalAlertEnabled(false)}>
        <Text style={styles.singleButtonModalText}>{modalText}</Text>
        <View style={styles.modalButtonsView}>
            <TouchableOpacity style={styles.modalButtonSingle} onPress={() => {
              setModalAlertEnabled(false);
            }}>
                <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
        </View>
      </Modal>
  );
}

const getStyles = (theme) => StyleSheet.create({
    modal: {
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderRadius: 15,
      alignItems: 'center',
      width: '70%',
      height: 'auto',
    },
    modal1: {
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderRadius: 15,
      alignItems: 'center',
      width: '80%',
      height: 'auto',
      position:'absolute',
      bottom:heightPercentageToDP('30%'),
    },
    modal2: {
      backgroundColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderRadius: 15,
      width: '90%',
      height: 'auto',
      position: 'absolute'
    },
    scrollView: {
      position: 'relative',
      top: Dimensions.get("screen").height / 2,
    },
    large: {
      width: '90%',
    },
    modalText: {
      textAlign: 'center',
      padding: '4%',
      alignSelf: 'center',
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.PRIMARY_TEXT_COLOR
    },
    singleButtonModalText: {
      textAlign: 'center',
      paddingVertical: '4%',
      paddingHorizontal: '2%',
      alignSelf: 'center',
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.PRIMARY_TEXT_COLOR
    },
    modalButtonsView: {
      flexDirection: 'row',
      width: '100%',
    },
    modalButtonLeft: {
      width: '50%',
      backgroundColor: 'transparent',
      padding: '4%',
      borderBottomLeftRadius: 15,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderWidth: 0.25
    },
    modalButtonRight: {
      width: '50%',
      backgroundColor: 'transparent',
      padding: '4%',
      borderBottomRightRadius: 15,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderWidth: 0.25
    },
    modalButtonSingle: {
      width: '100%',
      backgroundColor: 'transparent',
      padding: '4%',
      borderBottomLeftRadius: 15,
      borderBottomRightRadius: 15,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      borderWidth: 0.25
    },
    modalButtonText: {
      color: PINK,
      alignSelf: 'center',
      fontSize: FONT_SIZE_STANDARD
    }
});