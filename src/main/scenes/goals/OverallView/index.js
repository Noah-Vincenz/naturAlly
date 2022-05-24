import React, { useState } from "react";
import { Text, View, ScrollView, TouchableOpacity } from "react-native";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import Button from "../../components/Button";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { FONT_SIZE_EXTRA_SMALL,FONT_SIZE_SMALL } from "resources/styles/typography";
import { PINK } from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";

export function OverallView({ navigation }) {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  return (
    <View style={styles.safeArea}>
      <ScrollView>
        <View style={styles.headingTextContainer}>
          <Text style={styles.headingText}>Overall view:</Text>
        </View>
        <View style={styles.buttonsContainer}>
           
          <TouchableOpacity style={styles.innerButtonRow}>
            <View style={styles.innerButtonRow1}>
             <Text style={styles.btnText1}>Optimum: Start all targets</Text>
            </View>
            <View style={styles.innerButtonRow2}>
              <Text style={styles.btnText2}>665€</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.innerButtonRow}>
            <View style={styles.innerButtonRow1}>
             <Text style={styles.btnText1}>Goals - "Moritz" from grandpa/grandma</Text>
            </View>
            <View style={styles.innerButtonRow2}>
              <Text style={styles.btnText2}>665€</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.innerButtonRow}>
            <View style={styles.innerButtonRow1}>
             <Text style={styles.btnText1}>Primarily property</Text>
            </View>
            <View style={styles.innerButtonRow2}>
              <Text style={styles.btnText2}>665€</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.innerButtonRow}>
            <View style={styles.innerButtonRow1}>
             <Text style={styles.btnText1}>Pension priority</Text>
            </View>
            <View style={styles.innerButtonRow2}>
              <Text style={styles.btnText2}>665€</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.innerButtonRow}>
            <View style={styles.innerButtonRow1}>
             <Text style={styles.btnText1}>Property/pension equally weighted</Text>
            </View>
            <View style={styles.innerButtonRow2}>
              <Text style={styles.btnText2}>665€</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.innerButtonRow}>
            <View style={styles.innerButtonRow1}>
             <Text style={styles.btnText1}>Targets staggered by date with </Text>
            </View>
            <View style={styles.innerButtonRow2}>
              <Text style={styles.btnText2}>665€</Text>
            </View>
          </TouchableOpacity>
       
        </View>
        <View style={styles.buttonContainer}>
          <Button
            backgroundColor={PINK}
            btnTitle="CONTINUE"
            navigation={navigation}
            // onPressData={() =>
            //   !cardCheckBoxContent ? handleContinue() : handleDone()
            // }
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
        </View>

      </ScrollView>
    </View>
  );
}


