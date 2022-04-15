import { StyleSheet } from "react-native";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
    InputContainer: {},
    ActiveIcon:{
        width:wp('6%'),
        height:wp('6%'),
        position:'absolute',
        top:-hp('3.8%'),
        left:wp('82%'),
    }
});