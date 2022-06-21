import React, { useEffect, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Dimensions } from "react-native";
import { WHITE_DARK } from 'resources/styles/colours';
import { getAsyncStorage, setAsyncStorage } from 'src/util/StorageHelper';
import { formatAmount } from 'src/util/HelperFunctions';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Slider } from '@miblanchard/react-native-slider';
import { propertyPensionEnum } from 'src/scenes/goals/util/GoalsCalculationUtil';
import { TwoButtonChangeRecommendationAlertModalDateTimePicker, TwoButtonChangeRecommendationAlertModalSlider } from 'src/util/AlertModal';
import { GoalAmountExplanationModalAlertOK, PensionAmountPredictionExplanationModalAlertOK } from '../PensionRecommendationScreenModalAlert';
import { useSelector } from 'react-redux';
import { getStyles } from "./styles";
import { useTranslation } from 'react-i18next';
import { FONT_SIZE_SMALL } from 'resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily.js";
import Button from '../../../components/Button';
import { PINK } from 'resources/styles/colours';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const moment = require('moment');

export function PensionRecommendationNext({ route, navigation }) {
  const { t } = useTranslation();
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)

  return (
    <ScrollView>
       <View style={styles.contentContainer}>
            <View style={styles.paragraphContainer}>
              <Text style={styles.paragraphText}>
                You have updated your target property. Your savings plan is now
                set up and your Real Estate Pocket is regularly filled. Nothing
                stands in the way of your next goal.
              </Text>
            </View>
            <View style={styles.headingContainerNew}>
              <Text style={styles.headingTextNew}>
                Existing Immo savings contracts
              </Text>
            </View>
            <View style={styles.cardCheckBoxContainer}>
              <View style={{width: wp('44%')}}>
               <Text>hhh</Text>
              </View>
              <View style={{width: wp('44%')}}>
              <Text>hhh</Text>
              </View>
            </View>
          </View>
    </ScrollView>
  );
}


