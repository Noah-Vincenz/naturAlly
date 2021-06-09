import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { WHITE, SECONDARY, GREEN_TARGETS } from 'resources/styles/colours'
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../../util/BanksApiUtils';
import { FONT_SIZE_SMALL } from '../../resources/styles/typography';
import { DARK_BACKGROUND, GREY_EXTRA_DARK } from '../../resources/styles/colours';

export function RiskProfilingScreen({ navigation }) {

  return (
    <View style={styles.container}>
      <Text>...my risk profiling...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: DARK_BACKGROUND
  },
  topContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  },
  profilePictureContainer: {
    flex: 1,
    backgroundColor: 'transparent'
  },
  profilePictureImg: {
    flex: 1,
    width: null,
    height: null,
    resizeMode: 'contain',
  },
  nameContainer: {
    flex: 4,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  middleContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
});