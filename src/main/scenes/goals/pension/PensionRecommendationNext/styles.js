import { StyleSheet, Dimensions } from "react-native";
import { FONT_SIZE_HEADING, FONT_SIZE_STANDARD_SMALL,FONT_SIZE_EXTRA_SMALL, FONT_SIZE_SMALL } from 'resources/styles/typography';
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { WHITE_DARK, PINK } from "resources/styles/colours";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

export const getStyles = (theme) => StyleSheet.create({
    contentContainer: {
        alignSelf: 'center',
        width: wp('90%'),
        marginTop: hp('3%'),
      },
      paragraphContainer: {
        width: wp('90%'),
        alignSelf: 'center',
      },
      paragraphText: {
        color: theme.PRIMARY_TEXT_COLOR,
        fontFamily: FONT_FAMILY_NETTO_PRO,
        fontSize: FONT_SIZE_EXTRA_SMALL,
      },
      headingContainerNew: {
        marginTop: hp('3%'),
      },
      headingTextNew: {
        color: theme.PRIMARY_TEXT_COLOR,
        fontFamily: FONT_FAMILY_NETTO_PRO,
        fontSize: FONT_SIZE_SMALL,
      },
      cardCheckBoxContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: hp('3%'),
      },
  });