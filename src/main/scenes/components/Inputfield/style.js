import {Platform, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
  inputContainer: {},
  icon: {
    width: wp('6%'),
    height: wp('6%'),
    position: 'absolute',
    top: Platform.OS === 'ios' ? -hp('3.1%') : -hp('3.8%'),
  },
  iconDistance: {
    left: wp('83%'),
  },
});
