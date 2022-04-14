import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, FlatList, Text, View, TouchableOpacity, Image, TextInput } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL } from 'resources/styles/typography';
import { WHITE, GREY_DARK, GREY_EXTRA_LIGHT, GREY_LIGHT } from 'resources/styles/colours';
import { GREEN_MINT, GREEN_TARGETS, GREEN_TARGETS_DARK, GREY_EXTRA_DARK, NEON_TURQUOISE, ORANGE_RISK, ORANGE_RISK_DARK } from '../resources/styles/colours';
import { FONT_SIZE_STANDARD_SMALL } from '../resources/styles/typography';
import { useSelector, useDispatch } from 'react-redux';
import { widthPercentageToDP } from 'react-native-responsive-screen';

export const RadioButtonWithText = ({ onPress, selected, children }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme)
    const styles = getStyles(theme)
    return (
        <View style={styles.radioButtonContainer}>
            <TouchableOpacity testID={"RadioButtonCircel"} onPress={onPress} style={styles.radioButton}>
                {selected ? <View style={styles.radioButtonIcon} /> : null}
            </TouchableOpacity>
            <TouchableOpacity onPress={onPress} style={styles.radioButtonTextButton}>
                <Text style={styles.radioButtonText}>{children}</Text>
            </TouchableOpacity>
        </View>
    );
};
export const RadioButtonWithTextNew = ({ onPress, selected, children }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme)
    const styles = getStyles(theme)
    return (
        // <View style={styles.radioButtonContainer}>
        //     <TouchableOpacity testID={"RadioButtonCircel"} onPress={onPress} style={styles.radioButton}>
        //         {selected ? <View style={styles.radioButtonIcon} /> : null}
        //     </TouchableOpacity>
        //     <TouchableOpacity onPress={onPress} style={styles.radioButtonTextButton}>
        //         <Text style={styles.radioButtonText}>{children}</Text>
        //     </TouchableOpacity>
        // </View>
        <View style={styles.selectionContainer}>

            <TouchableOpacity
                onPress={onPress}>
                <Image
                    source={
                        selected === true
                            ? require('../resources/img/ic-radio-check.png')
                            : require('../resources/img/ic_radio_unchecked.png')
                    }
                    style={styles.radioIconStyle}
                />
            </TouchableOpacity>

            <Text style={styles.selectionTextStyle} onPress={onPress}>{children}</Text>

        </View>
    );
};

export const TableRadioButton = ({ onPress, selected, children }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme)
    const styles = getStyles(theme)
    return (
        <View style={styles.tableRadioButtonContainer}>
            <TouchableOpacity testID={"TableRadioButton"} onPress={onPress} style={styles.radioButton}>
                {selected ? <View style={styles.radioButtonIcon} /> : null}
            </TouchableOpacity>
        </View>
    );
};

const getStyles = (theme) => StyleSheet.create({
    radioButtonContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        padding: '1%',
        backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
        marginVertical: -1


    },
    radioButton: {
        height: 30,
        width: 30,
        backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: theme.PRIMARY_BORDER_COLOR,
        alignItems: "center",
        justifyContent: "center"
    },
    radioButtonIcon: {
        height: '90%',
        width: '90%',
        borderRadius: 20,
        backgroundColor: ORANGE_RISK
    },
    radioButtonTextButton: {
        flex: 1,
    },
    radioButtonText: {
        backgroundColor: theme.SECONDARY_BACKGROUND_COLOR,
        paddingLeft: '2.5%',
        fontSize: FONT_SIZE_STANDARD_SMALL,
        color: theme.PRIMARY_TEXT_COLOR
    },
    tableRadioButtonContainer: {
        width: '100%',
        alignItems: 'center',
        padding: '2%',
    },
    selectionContainer: {
        flexDirection: 'row',
        padding: 5,
    },
    radioIconStyle: {
        width: widthPercentageToDP("6%"),
        height: widthPercentageToDP("6%"),
    },
    radioTextStyle: {
        alignContent: 'center',
        alignSelf: 'center',
        alignItems: 'center',
        height: 40,
    },
    selectionTextStyle: {
        color: theme.WHITE,
        marginHorizontal: 5,
        alignSelf: 'center',
        width: widthPercentageToDP("80%")
    },
});