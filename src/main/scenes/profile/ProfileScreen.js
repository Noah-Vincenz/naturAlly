import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { WHITE, SECONDARY, GREEN_TARGETS } from 'resources/styles/colours'
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../../util/BanksApiUtils';
import { FONT_SIZE_SMALL } from '../../resources/styles/typography';
import { GREY_EXTRA_DARK } from '../../resources/styles/colours';

export function ProfileScreen({ navigation }) {
  
  return (
    <View style={styles.container}>
      <View style={styles.mainContainer}>
        <Text>...my profile</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
  },
  mainContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
});