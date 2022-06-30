import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import {ORANGE_RISK} from '../resources/styles/colours';
import {FONT_SIZE_STANDARD_SMALL} from '../resources/styles/typography';
import {useSelector} from 'react-redux';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';

export const RadioButtonWithText = ({onPress, selected, children}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <View style={styles.radioButtonContainer}>
      <TouchableOpacity
        testID={'RadioButtonCircel'}
        onPress={onPress}
        style={styles.radioButton}>
        {selected ? <View style={styles.radioButtonIcon} /> : null}
      </TouchableOpacity>
      <TouchableOpacity onPress={onPress} style={styles.radioButtonTextButton}>
        <Text style={styles.radioButtonText}>{children}</Text>
      </TouchableOpacity>
    </View>
  );
};
const generateKey = pre => {
  return `${pre}_${new Date().getTime()}`;
};

export const RadioButtonWithTextNew = ({onPress, selected, children}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <View style={styles.selectionContainer} key={generateKey('insideView')}>
      <TouchableOpacity onPress={onPress}>
        <Image
          source={
            selected === true
              ? require('../resources/img/ic-radio-check.png')
              : require('../resources/img/ic-radio-uncheck.png')
          }
          style={styles.radioIconStyle}
        />
      </TouchableOpacity>

      <Text style={[styles.selectionTextStyle]} onPress={onPress}>
        {children}
      </Text>
    </View>
  );
};

export const TableRadioButtonNew = ({onPress, selected}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <View style={styles.tableRadioButtonContainer}>
      <TouchableOpacity onPress={onPress}>
        <Image
          source={
            selected === true
              ? require('../resources/img/ic-radio-check.png')
              : require('../resources/img/ic-radio-uncheck.png')
          }
          style={styles.radioIconStyle}
        />
      </TouchableOpacity>
    </View>
  );
};

export const TableRadioButton = ({onPress, selected, children}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <View style={styles.tableRadioButtonContainer}>
      <TouchableOpacity
        testID={'TableRadioButton'}
        onPress={onPress}
        style={styles.radioButton}>
        {selected ? <View style={styles.radioButtonIcon} /> : null}
      </TouchableOpacity>
    </View>
  );
};

const getStyles = theme =>
  StyleSheet.create({
    radioButtonContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      padding: '2%',
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      marginVertical: -1,
    },
    radioButton: {
      height: 30,
      width: 30,
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.PRIMARY_BORDER_COLOR,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioButtonIcon: {
      height: '90%',
      width: '90%',
      borderRadius: 20,
      backgroundColor: ORANGE_RISK,
    },
    radioButtonTextButton: {
      flex: 1,
    },
    radioButtonText: {
      backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
      paddingLeft: '2.5%',
      fontSize: FONT_SIZE_STANDARD_SMALL,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    tableRadioButtonContainer: {
      width: '100%',
      alignItems: 'center',
      padding: '2%',
    },
    selectionContainer: {
      flexDirection: 'row',
      padding: '3%',
    },
    radioIconStyle: {
      width: widthPercentageToDP('6%'),
      height: widthPercentageToDP('6%'),
    },
    radioTextStyle: {
      alignContent: 'center',
      alignSelf: 'center',
      alignItems: 'center',
      height: 40,
    },
    selectionTextStyle: {
      color: theme.WHITE,
      marginHorizontal: 10,
      alignSelf: 'center',
      width: widthPercentageToDP('80%'),
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
  });
