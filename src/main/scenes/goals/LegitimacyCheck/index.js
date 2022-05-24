import React, { useState } from "react";
import { Text, View, ScrollView, TouchableOpacity, Image } from "react-native";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import Button from "../../components/Button";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { WHITE_DARK, PINK } from "resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { FONT_SIZE_SMALL,FONT_SIZE_EXTRA_SMALL } from "resources/styles/typography";
import SpinnerBarCard from "../../components/SpinnerBarCard";
import { SafeAreaView } from "react-native-safe-area-context";

export function LegitimacyCheck({ navigation }) {
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  const [first,setFirst] = useState(false);
  const [second,setSecond] = useState(false);
  const [third,setThird] = useState(true);

  const imgs = [
      "orange-big-icon",
      "green-light-icon",
      "yellow-light-icon",
      "blue-light-icon",
      "pink-icon",
      "orange-icon",
      "yellow-dark-icon",
      "green-dark-icon",
      "blue-dark-icon"
  ]
 
  return (
    <View style={styles.safeArea}>
      <ScrollView style={{marginBottom:hp('1%')}}>
        <View style={styles.circlesContainer}>
          <View style={styles.largeIconContainer}>
            <Image 
              source={require("resources/img/orange-big-icon.png")}
              style={styles.bigIcon}
            />
          </View>
          <View style={styles.smallIconContainer}>
            <Image 
              source={require("resources/img/green-light-icon.png")}
              style={styles.smallIcon}
            />
          </View>
          <View style={styles.smallIconContainer}>
            <Image 
              source={require("resources/img/yellow-light-icon.png")}
              style={styles.smallIcon}
            />
          </View>
          <View style={styles.smallIconContainer}>
            <Image 
              source={require("resources/img/blue-light-icon.png")}
              style={styles.smallIcon}
            />
          </View>
          <View style={styles.smallIconContainer}>
            <Image 
              source={require("resources/img/pink-icon.png")}
              style={styles.smallIcon}
            />
          </View>
          <View style={styles.smallIconContainer}>
            <Image 
              source={require("resources/img/orange-icon.png")}
              style={styles.smallIcon}
            />
          </View>
          <View style={styles.smallIconContainer}>
            <Image 
              source={require("resources/img/yellow-dark-icon.png")}
              style={styles.smallIcon}
            />
          </View>
          <View style={styles.smallIconContainer}>
            <Image 
              source={require("resources/img/green-dark-icon.png")}
              style={styles.smallIcon}
            />
          </View>
          <View style={styles.smallIconContainer}>
            <Image 
              source={require("resources/img/blue-dark-icon.png")}
              style={styles.smallIcon}
            />
          </View>
        </View>
       
        {first?(
          <>
          <View style={styles.paragraphTextContainer}>
          <Text style={[styles.paragraphText]}>
            Now we still have to check your legitimacy (KYC) together: 
          </Text>
          <View style={{ marginTop: hp("2%") }}></View>
          <View style={styles.innerTextContainer}>
            <View style={styles.pointContainer}>
              <View>
              <Text style={{ color: theme.PRIMARY_TEXT_COLOR,fontWeight:'bold',marginTop:-hp('0.5%'),opacity:0.5 }}>.</Text>
              </View>
            </View>
            <View style={styles.pointTextContainer}>
              <Text style={[styles.paragraphText, { marginLeft: wp("4%"),fontSize:FONT_SIZE_EXTRA_SMALL,opacity:0.5 }]}>
               Please have your ID ready 
              </Text>
            </View>
          </View>
          <View style={{ marginTop: hp("1%") }}></View>
          <View style={styles.innerTextContainer}>
            <View style={styles.pointContainer}>
              <Text style={{ color: theme.PRIMARY_TEXT_COLOR,fontWeight:'bold',marginTop:-hp('0.5%'),opacity:0.5 }}>.</Text>
            </View>
            <View style={styles.pointTextContainer}>
              <Text style={[styles.paragraphText, { marginLeft: wp("4%"),fontSize:FONT_SIZE_EXTRA_SMALL,opacity:0.5 }]}>
                Please allow access to your camera
              </Text>
            </View>
          </View>
          <View style={{ marginTop: hp("1%") }}></View>
        </View>
        
        <View style={styles.buttonContainer}>
          <Button
            backgroundColor={PINK}
            btnTitle="LEGITIMACY CHECK"
            navigation={navigation}
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
           // onPressData={()=>navigation.navigate('SummaryGoals')}
          />
        </View>
        </>
        )
       :second ? (
         <View style={styles.containertwo}>
           <View style={styles.secondHeadingContainer}>
             <Text style={styles.secondHeadingText}>2 Funds with ESG Democracy</Text>
           </View>
           <View style={styles.btnSecondContainer}>
             <View style={styles.btnRowOne}>
              <Button
                backgroundColor={theme.TERTIARY_BACKGROUND_COLOR}
                btnTitle="NATURALLY FUND SRRI 3"
                navigation={navigation}
                btnTextColor={theme.PRIMARY_TEXT_COLOR}
                fontSize={FONT_SIZE_EXTRA_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
              />
             </View>
             <View style={styles.btnRowTwo}>
              <Button
                backgroundColor={theme.TERTIARY_BACKGROUND_COLOR}
                btnTitle="NATURALLY FUND SRRI 6"
                navigation={navigation}
                btnTextColor={theme.PRIMARY_TEXT_COLOR}
                fontSize={FONT_SIZE_EXTRA_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
              />
             </View>
           </View>
           
           <View style={styles.secondHeadingContainer2}>
             <Text style={styles.secondHeadingText2}>
              From 100,000€ (20 - 50 funds) - Individual ESG profile
             </Text>
           </View>

           <View style={styles.btnSecondContainer}>
             <View style={styles.btnRowOne}>
              <Button
                backgroundColor={theme.TERTIARY_BACKGROUND_COLOR}
                btnTitle="CORE Investment"
                navigation={navigation}
                btnTextColor={theme.PRIMARY_TEXT_COLOR}
                fontSize={FONT_SIZE_EXTRA_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
              />
             </View>
             <View style={styles.btnRowTwo}>
              <Button
                backgroundColor={theme.TERTIARY_BACKGROUND_COLOR}
                btnTitle="Satellites"
                navigation={navigation}
                btnTextColor={theme.PRIMARY_TEXT_COLOR}
                fontSize={FONT_SIZE_EXTRA_SMALL}
                fontFamily={FONT_FAMILY_NETTO_PRO}
              />
             </View>
           </View>
           <View style={[styles.buttonContainer,{marginTop:hp('7%')}]}>
            <Button
              backgroundColor={PINK}
              btnTitle="CHOOSE SMART OR CLEVER"
              navigation={navigation}
              btnTextColor={theme.PRIMARY_TEXT_COLOR}
              fontSize={FONT_SIZE_SMALL}
              fontFamily={FONT_FAMILY_NETTO_PRO}
            />
           </View>
         </View>
       ):(
         <View style={styles.containerThree}>
           <View style={styles.thirdScreenParagraphContainer}>
             <Text style={styles.thirdScreenParagraphText}>
               Afterwards, all your applications and contracts with all conditions and attachments are digitally created and securely placed in your mailbox.
             </Text>
           </View>
           <View style={[styles.buttonContainer,{marginTop:hp('3%')}]}>
            <Button
              backgroundColor={theme.TERTIARY_BACKGROUND_COLOR}
              btnTitle="CREATE DOCUMENTS"
              navigation={navigation}
              btnTextColor={theme.PRIMARY_TEXT_COLOR}
              fontSize={FONT_SIZE_SMALL}
              fontFamily={FONT_FAMILY_NETTO_PRO}
            />
           </View>
           <View style={[styles.thirdScreenParagraphContainer,{marginTop:hp('5.6%')}]}>
             <Text style={styles.thirdScreenParagraphText}>
               From now on, you can view and check your sustainable investments at any time and, of course, adapt them to changed circumstances if you wish.
             </Text>
           </View>
           <View style={[styles.buttonContainer,{marginTop:hp('3%')}]}>
            <Button
              backgroundColor={PINK}
              btnTitle="EVALUATE ASSETS"
              navigation={navigation}
              btnTextColor={theme.PRIMARY_TEXT_COLOR}
              fontSize={FONT_SIZE_SMALL}
              fontFamily={FONT_FAMILY_NETTO_PRO}
            />
           </View>
         </View>
       )
      }   
      </ScrollView>
    </View>
  );
}


