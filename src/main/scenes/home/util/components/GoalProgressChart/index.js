import React from "react";
import { View, Text, Dimensions } from "react-native";
import { ProgressChart } from "react-native-chart-kit";
import { useSelector } from 'react-redux';
import { getStyles } from "./styles";

export const GoalsProgressChart = ({ data }) => {
    const theme = useSelector((state) => state.ThemeReducer.theme)
    const styles = getStyles(theme)
    return (
        <View style={styles.mainContainer}>
            <ProgressChart
                data={data}
                width={Dimensions.get("window").width / 3}
                height={Dimensions.get("window").width / 3}
                strokeWidth={16}
                radius={45}
                chartConfig={{
                    backgroundColor: 'transparent',
                    backgroundGradientFrom: theme.PRIMARY_BACKGROUND_COLOR,
                    backgroundGradientTo: theme.PRIMARY_BACKGROUND_COLOR,
                    decimalPlaces: 2, // optional, defaults to 2dp
                    color: (opacity = 1) => `rgba(234, 113, 139, ${opacity})`, // dark RED_MARS
                    style: {
                    }
                }}
                hideLegend={true}
            />
            <Text style={styles.percentageText}>{data.data[0]*100}%</Text>
        </View>
    );
};