import {StyleSheet, Platform} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  FONT_SIZE_SMALL,
  FONT_SIZE_EXTRA_SMALL,
} from 'resources/styles/typography';
import {
  WHITE_DARK,
  BLACK
} from 'resources/styles/colours';
import { FONT_FAMILY_NETTO_PRO } from 'resources/styles/fontfamily';

export const getStyles = (theme) =>
 StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  headerContainer: {
    marginTop: Platform.OS === 'ios' ? hp('8%') : hp('3%'),
    width: wp('96%'),
  },
  headingTextContainer: {
    marginTop: hp('3.5%'),
    width: wp('90%'),
    alignSelf: 'center',
  },
  headingText: {
    color: theme.PRIMARY_TEXT_COLOR,
    fontSize: FONT_SIZE_SMALL,
    fontFamily: FONT_FAMILY_NETTO_PRO,
  },
  headingRow: {
    marginTop: hp('3.5%'),
    width: wp('90%'),
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textImageContainer: {
    flexDirection: 'row',
  },
  contentContainer: {
    alignSelf: 'center',
    width: wp('90%'),
    marginTop: hp('3%'),
  },
  ProgressiveBarContainer: {
    width: wp('90%'),
    alignSelf: 'center',
  },
  buttonContainer: {
    width: wp('90%'),
    alignSelf: 'center',
    marginTop: hp('4%'),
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
  linkTextContainer:{
    alignSelf:'center',
    position:'relative',
    top:hp('2%'),
    width:wp('90%')
  },
  linkText:{
    color:theme.PRIMARY_TEXT_COLOR,
    fontFamily:FONT_FAMILY_NETTO_PRO,
    fontSize: FONT_SIZE_EXTRA_SMALL,
    opacity:0.6,
    textAlign:'center'
  }
});
