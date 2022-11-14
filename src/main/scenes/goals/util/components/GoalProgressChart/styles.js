import {Dimensions, StyleSheet} from 'react-native';
import {FONT_FAMILY_NETTO_PRO} from 'resources/styles/fontfamily';
import {FONT_SIZE_STANDARD} from 'resources/styles/typography';
import {
  GREY_DARK_EXTRA,
  GREY_MEDIUM,
} from '../../../../../resources/styles/colours';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_MEDIUM_18,
} from '../../../../../resources/styles/typography';

export const getStyles = theme =>
  StyleSheet.create({
    mainContainer: {
      alignItems: 'center',
      width: Dimensions.get('window').width / 2.3,
    },
    percentageText: {
      position: 'absolute',
      top: '31%',
      left: '42%',
      color: theme.PRIMARY_TEXT_COLOR,
      fontSize: FONT_SIZE_MEDIUM_18,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      fontStyle: 'italic',
      zIndex: 5,
    },
    subTitleText: {
      color: theme.RED_MARS,
      fontFamily: FONT_FAMILY_NETTO_PRO,
    },
    infoIcon: {
      position: 'absolute',
      top: 7,
      right: 7,
      color: theme.RED_MARS,
      height: 24,
      width: 24,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.RED_MARS,
      alignItems: 'center',
      justifyContent: 'center',
    },
    infoText: {
      color: theme.RED_MARS,
    },
    textColor: {
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.SECONDARY_TEXT_COLOR,
      fontSize: FONT_SIZE_EXTRA_SMALL,
      position: 'absolute',
      top: '34%',
      left: '38%',
    },
  });
