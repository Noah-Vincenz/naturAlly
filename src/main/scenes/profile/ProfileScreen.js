import React, { useState, useEffect, useCallback, useReducer } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR } from 'resources/styles/typography';
import { WHITE, SECONDARY, GREEN_TARGETS } from 'resources/styles/colours'
import { GREY_LIGHT, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { getBankAccesses, getPortfolioPositions } from '../../util/BanksApiUtils';
import { FONT_SIZE_SMALL, FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';
import { DARK_BACKGROUND, GREY_DARK, GREY_EXTRA_DARK, GREY_EXTRA_DARK_2, GREY_MEDIUM } from '../../resources/styles/colours';

export function ProfileScreen({ route, navigation }) {
  // const { investorProfile } = route.params;
  const [investorProfile, setInvestorProfile] = useState(null);


  useEffect(() => {
    getAsyncStorage('investorProfile')
    .then((investorProfileFromStorage) => {
      setInvestorProfile(investorProfileFromStorage);
    }); 
  });
  // console.log(state.investorProfile);

  // 5 (Risk Profile) and 7 (SRRI Profile) classes for risks
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity style={styles.profilePictureContainer}> 
          <Image
            source={require('resources/img/profile-icon.png')}
            style={styles.profilePictureImg}
          />
        </TouchableOpacity>
        <View style={styles.nameContainer}>
          <Text style={styles.name}>Max Mustermann</Text>
          <Text style={styles.job}>Software Engineer</Text>
        </View>
      </View>
      <View style={styles.middleContainer}>
        <Text style={styles.riskProfile}>Risk Profile:</Text>
        {investorProfile == null ? (
            <TouchableOpacity style={styles.calculateRiskProfileButton} onPress={() => navigation.navigate('Risk Profiling')}> 
              <Text style={styles.calculateRiskProfileButtonText}>Calculate</Text>
            </TouchableOpacity>
          ) : (
            <View>
              <Text>{investorProfile}</Text>
              <TouchableOpacity style={styles.calculateRiskProfileButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                <Text style={styles.calculateRiskProfileButtonText}>Calculate</Text>
              </TouchableOpacity>
            </View>
        )}
        <Text style={styles.riskProfile}>ESG Profile:</Text>
        {investorProfile == null ? (
            <TouchableOpacity style={styles.calculateRiskProfileButton} onPress={() => navigation.navigate('Risk Profiling')}> 
              <Text style={styles.calculateRiskProfileButtonText}>Calculate</Text>
            </TouchableOpacity>
          ) : (
            <View>
              <Text>{investorProfile}</Text>
              <TouchableOpacity style={styles.calculateRiskProfileButton} onPress={() => navigation.navigate('Risk Profiling')}> 
                <Text style={styles.calculateRiskProfileButtonText}>Calculate</Text>
              </TouchableOpacity>
            </View>
        )}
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
    borderColor: GREY_DARK,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  profilePictureContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    height: '100%',
    padding: '1%'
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
    color: GREY_EXTRA_LIGHT
  },
  job: {
    color: GREY_MEDIUM,
    fontSize: FONT_SIZE_STANDARD_SMALL
  },
  riskProfile: {
    color: GREY_LIGHT,
  },
  middleContainer: {
    padding: '2%'
  },
  calculateRiskProfileButton: {
    alignSelf: 'center',
    borderRadius: 10,
    width: '60%',
    alignContent: 'center',
    alignItems: 'center',
    marginVertical: '2%'
  },
  calculateRiskProfileButtonText: {
    color: DARK_BACKGROUND,
    fontSize: FONT_SIZE_HEADING
  }
});