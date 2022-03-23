import React, { useMemo, useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions, ActivityIndicator } from "react-native";
//import { FontAwesome } from "@expo/vector-icons";
import { PieChart } from "react-native-chart-kit";
import { WHITE, WHITE_DARK, GREY_EXTRA_LIGHT } from "../resources/styles/colours";
import { FONT_SIZE_STANDARD_SMALL } from "../resources/styles/typography";

export const CustomPieChart = ({ data, colours, accessor, absolute }) => {
    const [isLoading, setLoading] = useState(true);

    const defaultColours = [
        '#EF8C9F', // RED_FINANCE_DARK
        '#84D4F4', // BLUE_COMMUNICATION_DARK
        '#fdb492', // ORANGE_RISK_DARK
        '#A7D4AD', // GREEN_PROFILE_DARK
        '#FBDB7A' // YELLOW_SCORE_DARK 
    ];
    
    if (colours == null) {
        colours = defaultColours;
    } 

    const percentages = useMemo(() => {
        // Get the total value of all dataitems
        const grandTotal = data.reduce((acum, item) => acum + item[accessor], 0);

        return data.reduce((acum, item) => {
            const percentageOfDataItem = (item[accessor] * 100) / grandTotal;
            return {
                ...acum,
                [item.name]: percentageOfDataItem.toFixed(2),
            };
        }, {});
    }, [absolute, data, accessor]);

    // Order by accessor value
    const sortedData = useMemo(() => {
        return data.sort((a, b) => b[accessor] - a[accessor]).filter((elem) => parseInt(percentages[elem.name]) > 0);
    }, data);

    useEffect(() => {
        data.forEach((elem, index) => {
            elem.color = colours[index];
            elem.legendFontColor = GREY_EXTRA_LIGHT;
            elem.legendFontSize = 15;
        });
        setLoading(false);
    })

    return (
        <View style={styles}>
            {isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
                <View style={styles.mainContainer}>
                    <PieChart
                        data={data}
                        width={Dimensions.get("window").width}
                        height={220}
                        chartConfig={{
                            color: (opacity = 1) => WHITE_DARK,
                        }}
                        accessor={accessor}
                        backgroundColor="transparent"
                        hasLegend={false}
                        paddingLeft={Dimensions.get("window").width / 4}
                    />
                    <View style={styles.legend}>
                        {sortedData.map((dataItem) => (
                        <View style={styles.legendItem} key={dataItem.name}>
                           {/* <FontAwesome name="circle" size={24} color={dataItem.color} />*/}
                            <Text style={styles.legendItemValue}>
                                {absolute
                                    ? dataItem[accessor]
                                    : ` ${Math.round(percentages[dataItem.name])}%`}
                            </Text>
                            <Text style={styles.legendItemValue}> {dataItem.name}</Text>
                        </View>
                        ))}
                    </View>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    legend: {
        marginHorizontal: '3%',
    },
    legendItem: {
        flexDirection: 'row',
    },
    legendItemValue: { 
        fontSize: FONT_SIZE_STANDARD_SMALL
    },
});
