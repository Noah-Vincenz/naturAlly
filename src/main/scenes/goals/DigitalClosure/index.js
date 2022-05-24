import React, { useState } from "react";
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  WHITE_DARK,
  GREY_MEDIUM,
  GREY_DARK,
  PINK,
  GREY_MEDIUM_1,
} from "resources/styles/colours";
import {
  BORDER_RADIUS_2,
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_EXTRA_SMALL_3,
} from "resources/styles/typography";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import Button from "../../components/Button";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";
import { ThemeConsumer } from "react-native-elements";

export function DigitalClosure({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);

  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  return (
   <View> 
      <ScrollView style={{ marginBottom: hp("10%"), marginTop: hp("1%") }}>
        <View style={[styles.headingTextContainer, { marginTop: hp("3%") }]}>
          <Text style={styles.headingText}>My optimised SAFE</Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={styles.cardRow1}>
            <View style={{ width: wp("55%") }}>
              <Text
                style={{
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                }}
              >
                Liquid assets{" "}
                <Text
                  style={{
                    fontSize: FONT_SIZE_EXTRA_SMALL_3,
                    color: theme.SECONDARY_TEXT_COLOR,
                  }}
                >
                  (SRRI 1-2)
                </Text>
              </Text>
            </View>
            <View
              style={{
                width: wp("25%"),
                borderBottomWidth: 1,
                paddingBottom: wp("1.4%"),
                borderColor: theme.TERTIARY_TEXT_COLOR,
              }}
            >
              <Text
                style={{
                  textAlign: "right",
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                }}
              >
                7500€
              </Text>
            </View>
          </View>

          <View style={[styles.cardRow1, { marginTop: hp("1.5%") }]}>
            <View style={{ width: wp("55%") }}>
              <Text
                style={{
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                }}
              >
                Plannable{" "}
                <Text
                  style={{
                    fontSize: FONT_SIZE_EXTRA_SMALL_3,
                    color: theme.SECONDARY_TEXT_COLOR,
                  }}
                >
                  (SRRI 1-2)
                </Text>
              </Text>
            </View>
            <View
              style={{
                width: wp("25%"),
                borderBottomWidth: 1,
                paddingBottom: wp("1.4%"),
                borderColor: theme.TERTIARY_TEXT_COLOR,
              }}
            >
              <Text
                style={{
                  textAlign: "right",
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                }}
              >
                15000€
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.middleTextContainer}>
          <Text
            style={{
              color: theme.PRIMARY_TEXT_COLOR,
            }}
          >
            My <Text style={{ color: PINK }}>security</Text> in MONEY VALUES
          </Text>
        </View>
        <View style={styles.cardContainer}>
          <View style={styles.cardRow1}>
            <View style={{ width: wp("55%") }}>
              <Text
                style={{
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                }}
              >
                DEPOT SRRI{" "}
                <Text
                  style={{
                    fontSize: FONT_SIZE_EXTRA_SMALL_3,
                    color: theme.SECONDARY_TEXT_COLOR,
                  }}
                >
                  (SRRI 3-7)
                </Text>
              </Text>
            </View>
            <View
              style={{
                width: wp("25%"),
                borderBottomWidth: 1,
                paddingBottom: wp("1.4%"),
                borderColor: theme.TERTIARY_TEXT_COLOR,
              }}
            >
              <Text
                style={{
                  textAlign: "right",
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                }}
              >
                97500€
              </Text>
            </View>
          </View>
          <View style={[styles.cardRow1, { marginTop: hp("1.5%") }]}>
            <View style={{ width: wp("55%") }}>
              <Text
                style={{
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                }}
              >
                Plannable{" "}
                <Text
                  style={{
                    fontSize: FONT_SIZE_EXTRA_SMALL_3,
                    color: theme.SECONDARY_TEXT_COLOR,
                  }}
                >
                  (SRRI 1-2)
                </Text>
              </Text>
            </View>
            <View
              style={{
                width: wp("25%"),
                borderBottomWidth: 1,
                paddingBottom: wp("1.4%"),
                borderColor: theme.TERTIARY_TEXT_COLOR,
              }}
            >
              <Text
                style={{
                  textAlign: "right",
                  color: theme.PRIMARY_TEXT_COLOR,
                  fontFamily: FONT_FAMILY_NETTO_PRO,
                }}
              >
                15000€
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.middleTextContainer}>
          <Text
            style={{
              color: theme.PRIMARY_TEXT_COLOR,
            }}
          >
            My opportunities with PRODUKTIVWERTEN
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <Button
            backgroundColor={PINK}
            btnTitle="DONE"
            navigation={navigation}
            onPressData={() => setModalVisible(true)}
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
        </View>
        <View style={styles.bottomParagraphContainer}>
          <Text
            style={{
              color: theme.PRIMARY_TEXT_COLOR,
              opacity: 0.4,
              fontSize: FONT_SIZE_EXTRA_SMALL,
              fontFamily: FONT_FAMILY_NETTO_PRO,
            }}
          >
            This is a recommendation for the distribution of you monetary values
            & productive assets. If you wish, we can offer you a coach and
            detailed wealth planning.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

