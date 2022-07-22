import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Dimensions } from "react-native";
import { formatAmount } from 'src/util/HelperFunctions';
import { FlatList, TextInput } from 'react-native-gesture-handler';
import { setAsyncStorage, getAsyncStorage } from 'src/util/StorageHelper';
import { calculateGoalSuggestions, otherStatusEnum } from '../../util/GoalsCalculationUtil';
import Accordion from 'react-native-collapsible/Accordion';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import DropDownPicker from 'react-native-dropdown-picker';
import { useSelector } from 'react-redux';
import { getStyles } from "./styles";
import { useTranslation } from 'react-i18next';

const getValueTextInputChange = (numberAsText) => {
  let numberWithoutCommas = numberAsText.replaceAll(",", "").replaceAll(".", "");
  return formatAmount(Number(numberWithoutCommas)); // using Number() to remove leading zeros
};

export function ExistingPropertyContracts({ navigation, route }) {
  const { t } = useTranslation();
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  const { nextScreen } = route.params;
  const [continueAsBefore, setContinueAsBefore] = useState(true);
    
  const updateSections = (activeSectionsIn) => setActiveSections(activeSectionsIn);

  useEffect(() => {
    getAsyncStorage('currentOtherStatusPayments')
    .then((currentOtherStatusPaymentsFromStorage) => {
      if (currentOtherStatusPaymentsFromStorage != null) {
        setSections(currentOtherStatusPaymentsFromStorage);
      }
      setLoading(false);
    });
  }, []);

  // render components 
  const renderHeader = (section) => {
    return (
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionHeaderTitleText}>{section.title}</Text>
          <Text style={styles.sectionHeaderAmountText}>{getValueTextInputChange(section.overallValue.toString())} €</Text>
        </View>
        <View style={styles.sectionHeaderIcon}>
          {activeSections.includes(section.index) ? ( // change to up arrow if item is opened
            <Icon
            name='chevron-up'
            color={theme.PRIMARY_TEXT_COLOR}
            size={20}
            style={{backgroundColor: theme.PRIMARY_BACKGROUND_COLOR}}
          />
          ) : (
          <Icon
            name='chevron-down'
            color={theme.PRIMARY_TEXT_COLOR}
            size={20}
            style={{backgroundColor: theme.PRIMARY_BACKGROUND_COLOR}}
          />
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.explanationTextView}>
        <Text style={styles.explanationText}>From your input we noticed you already have existing savings contracts towards the property goal.\n
        Now you can decide if you want to continue to operate your existing contracts to achieve your goal as before 
        OR if you want to integrate the contributions you have been investing into your naturAlly solution.\n
        If you are unsure you can always consult a coach. It is possible that a termination of the current contract could be associated with disadvantages, 
        so that you could, for example, lose certain entitlements or benefits you have been building up. 
        In this case, you should arrange to meet with a qualified coach to help you find the best solution.</Text>
      </View>
      <Text style>Existing property savings contracts:</Text>
      <TouchableOpacity style={styles.addAssetButton} onPress={() => {
        navigation.navigate(nextScreen, {
        });
      }}>
        <Text style={styles.addAssetButtonText}>{t("done")}</Text>
      </TouchableOpacity>
    </View>
  );
}