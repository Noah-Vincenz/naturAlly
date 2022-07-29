import { StyleSheet } from "react-native";
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily";
import { FONT_SIZE_STANDARD } from "resources/styles/typography";

export const getStyles = (theme) => StyleSheet.create({
    mainContainer: {
        alignItems: 'center',
        backgroundColor: theme.PRIMARY_BACKGROUND_COLOR
    },
    percentageText: {
        position: 'absolute',
        top: '35%',
        color: theme.SECONDARY_TEXT_COLOR,
        fontSize: FONT_SIZE_STANDARD,
        fontFamily: FONT_FAMILY_NETTO_PRO
    },
    subTitleText: {
        color: theme.RED_MARS,
        fontFamily: FONT_FAMILY_NETTO_PRO
    }
});