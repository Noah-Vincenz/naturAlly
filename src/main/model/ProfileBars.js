import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  FlatList,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import {
  BLUE_COMMUNICATION,
  DARK_BACKGROUND,
  GOLD_IMPACT,
  GREEN_PROFILE,
  GREY_DARK,
  GREY_EXTRA_DARK,
  GREY_EXTRA_DARK_2,
  GREY_MEDIUM,
  ORANGE_RISK,
  ORANGE_RISK_DARK,
  ORANGE_RISK_NEXT_TO_SELECTED,
  ORANGE_RISK_UNSELECTED,
  RED_FINANCE,
  WHITE_DARK,
  YELLOW_SCORE,
} from 'resources/styles/colours';
import {Dimensions} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';

const screenWidth = Dimensions.get('window').width;

// reusable Profile Bars
export const ProfileBar5 = ({
  oneColourTone,
  twoColourTone,
  threeColourTone,
  fourColourTone,
  fiveColourTone,
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <View style={styles.profileColourBar}>
      <View
        style={[
          styles.profileOneRiskBar,
          oneColourTone == 1 && styles.selected,
          oneColourTone == 2 && styles.nextToSelected,
          oneColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileTwoBar,
          twoColourTone == 1 && styles.selected,
          twoColourTone == 2 && styles.nextToSelected,
          twoColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileThreeBar,
          threeColourTone == 1 && styles.selected,
          threeColourTone == 2 && styles.nextToSelected,
          threeColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileFourBar,
          fourColourTone == 1 && styles.selected,
          fourColourTone == 2 && styles.nextToSelected,
          fourColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileFiveRiskBar,
          fiveColourTone == 1 && styles.selected,
          fiveColourTone == 2 && styles.nextToSelected,
          fiveColourTone == 3 && styles.unselected,
        ]}
      />
    </View>
  );
};

export const ProfileBar7 = ({
  zeroColourTone,
  oneColourTone,
  twoColourTone,
  threeColourTone,
  fourColourTone,
  fiveColourTone,
  sixColourTone,
}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  return (
    <View style={styles.profileColourBar}>
      <View
        style={[
          styles.profileZeroBar,
          zeroColourTone == 1 && styles.selected,
          zeroColourTone == 2 && styles.nextToSelected,
          zeroColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileOneSrriBar,
          oneColourTone == 1 && styles.selected,
          oneColourTone == 2 && styles.nextToSelected,
          oneColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileTwoBar,
          twoColourTone == 1 && styles.selected,
          twoColourTone == 2 && styles.nextToSelected,
          twoColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileThreeBar,
          threeColourTone == 1 && styles.selected,
          threeColourTone == 2 && styles.nextToSelected,
          threeColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileFourBar,
          fourColourTone == 1 && styles.selected,
          fourColourTone == 2 && styles.nextToSelected,
          fourColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileFiveSrriBar,
          fiveColourTone == 1 && styles.selected,
          fiveColourTone == 2 && styles.nextToSelected,
          fiveColourTone == 3 && styles.unselected,
        ]}
      />
      <View
        style={[
          styles.profileSixBar,
          sixColourTone == 1 && styles.selected,
          sixColourTone == 2 && styles.nextToSelected,
          sixColourTone == 3 && styles.unselected,
        ]}
      />
    </View>
  );
};

const getStyles = theme =>
  StyleSheet.create({
    profileColourBar: {
      alignSelf: 'center',
      flexDirection: 'row',
      height: screenWidth * 0.065,
      width: '70%',
    },
    profileZeroBar: {
      flex: 1,
      borderTopLeftRadius: 15,
      borderBottomLeftRadius: 15,
      borderRightWidth: 1,
      borderRightColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    profileOneRiskBar: {
      flex: 1,
      borderTopLeftRadius: 15,
      borderBottomLeftRadius: 15,
      borderRightWidth: 1,
      borderRightColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    profileOneSrriBar: {
      flex: 1,
      borderRightWidth: 1,
      borderRightColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderLeftWidth: 1,
      borderLeftColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    profileTwoBar: {
      flex: 1,
      borderRightWidth: 1,
      borderRightColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderLeftWidth: 1,
      borderLeftColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    profileThreeBar: {
      flex: 1,
      borderRightWidth: 1,
      borderRightColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderLeftWidth: 1,
      borderLeftColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    profileFourBar: {
      flex: 1,
      borderRightWidth: 1,
      borderRightColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderLeftWidth: 1,
      borderLeftColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    profileFiveRiskBar: {
      flex: 1,
      borderTopRightRadius: 15,
      borderBottomRightRadius: 15,
      borderLeftWidth: 1,
      borderLeftColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    profileFiveSrriBar: {
      flex: 1,
      borderRightWidth: 1,
      borderRightColor: theme.PRIMARY_BACKGROUND_COLOR,
      borderLeftWidth: 1,
      borderLeftColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    profileSixBar: {
      flex: 1,
      borderTopRightRadius: 15,
      borderBottomRightRadius: 15,
      borderLeftWidth: 1,
      borderLeftColor: theme.PRIMARY_BACKGROUND_COLOR,
    },
    selected: {
      backgroundColor: theme.ORANGE,
    },
    nextToSelected: {
      backgroundColor: ORANGE_RISK_NEXT_TO_SELECTED,
    },
    unselected: {
      backgroundColor: ORANGE_RISK_UNSELECTED,
    },
  });
