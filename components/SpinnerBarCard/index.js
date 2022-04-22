import React, { useState } from "react";
import {
  View,
  Image,
  Text
} from "react-native";
import { PINK, WHITE_DARK, BLACK, GREY_MEDIUM } from "../../resources/styles/colours";
import CircularProgress from 'react-native-circular-progress-indicator';
import { styles } from "./style";
import { FONT_SIZE_STANDARD_SMALL_1, FONT_SIZE_EXTRA_SMALL, BORDER_RADIUS_4 } from "../../resources/styles/typography";

const SpinnerBarCard = ({ 
    statusText,
    savingContributionText,
    percentValue,
    percentTitle
 }) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.CircularBarContainer}>
         <CircularProgress 
           value={percentValue}
           valueSuffix={'%'}
           radius={BORDER_RADIUS_4}
           duration={2000}
           progressValueColor={WHITE_DARK}
           maxValue={100}
           title={percentTitle}
           titleColor={GREY_MEDIUM}
           titleStyle={{
               fontSize:FONT_SIZE_EXTRA_SMALL
           }}
           progressValueStyle={{
               color:PINK
           }}
           activeStrokeColor={PINK}
           inActiveStrokeColor={BLACK}
           progressValueFontSize={FONT_SIZE_STANDARD_SMALL_1}
           activeStrokeWidth={6}
           inActiveStrokeWidth={6}
         />
      </View>
      <View style={styles.innerContainerOne}>
         <View style={styles.innerOne}>
             <Text style={styles.innerTextOne}>Status</Text>
         </View>
         <View style={styles.innerTwo}>
             <Text style={styles.innerTextTwo}>{statusText}</Text>
         </View>
      </View>
      <View style={styles.innerContainerTwo}>
         <View style={styles.innerOne}>
             <Text style={styles.innerTextOne}>Savings{'/n'} contribution</Text>
         </View>
         <View style={styles.innerTwo}>
             <Text style={styles.innerTextTwo}>{savingContributionText}</Text>
         </View>
      </View>
    </View>
  );
};

export default SpinnerBarCard;
