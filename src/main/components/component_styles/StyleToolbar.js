import {Platform, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {WHITE} from '../../resources/styles/colours';
import {normalize} from '../../util/StyleFont';

const StyleToolbar = StyleSheet.create({
  containerView: {
    flexDirection: 'row',
    height: hp('7%'),
    marginTop: Platform.OS === 'android' ? normalize(10) : 0,
    marginBottom: normalize(8),
  },
  innerContainerStyle: {
    flexDirection: 'row',
    width: wp('100%'),
    height: hp('7%'),
    alignItems: 'center',
  },
  imageLeftContainer: {
    alignItems: 'center',
  },
  imageLeftStyle: {
    height: wp('10%'),
    width: wp('10%'),
  },
  titleViewStyle: {
    flex: 1,
  },
  titleTextStyle: {
    color: WHITE,
    fontSize: normalize(15),
    top: 1.4,
    alignSelf: 'center',
  },
  rightContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  imageRightContainer: {
    padding: wp('1%'),
    paddingRight: wp('2%'),
  },
  imageStyleRightSub: {
    height: wp('9%'),
    width: wp('9%'),
  },
});

export {StyleToolbar};
