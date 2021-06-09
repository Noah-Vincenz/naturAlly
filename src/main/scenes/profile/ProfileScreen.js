import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { WHITE, SECONDARY, GREEN_TARGETS } from 'resources/styles/colours'
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../../util/BanksApiUtils';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { DARK_BACKGROUND, GREY_DARK, GREY_EXTRA_DARK, GREY_EXTRA_DARK_2, GREY_MEDIUM } from '../../resources/styles/colours';

export function ProfileScreen({ navigation }) {
  
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity style={styles.profilePictureContainer}> 
          <Image
            source={require('resources/img/profile-picture.png')}
            style={styles.profilePictureImg}
          />
        </TouchableOpacity>
        <View style={styles.nameContainer}>
          <Text style={styles.name}>Noah-Vincenz Noeh</Text>
          <Text style={styles.job}>Software Engineer</Text>
        </View>
      </View>
      <View style={styles.middleContainer}>
        <TouchableOpacity style={styles.calculateRiskProfileButton} onPress={() => navigation.navigate('Risk Profiling')}> 
          <Text>Calculate Risk Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
      flex: 1,
  },
  topContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: '10%',
    backgroundColor: GREY_EXTRA_DARK,
  },
  profilePictureContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    height: '100%'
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
    alignItems: 'flex-start',
    paddingLeft: '2%'
  },
  name: {
    
  },
  job: {
    color: GREY_MEDIUM,
    fontSize: FONT_SIZE_STANDARD_SMALL
  },
  middleContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
});