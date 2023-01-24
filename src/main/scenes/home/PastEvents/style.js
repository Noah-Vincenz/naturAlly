import {
    StyleSheet,
} from "react-native";
import {
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export const getStyles = (theme) =>
    StyleSheet.create({
        SafeArea: {
            flex: 1,
        },
        contentContainerStyle: {
            paddingBottom: wp('5%'),

        },
    });