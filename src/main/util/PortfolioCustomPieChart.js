import React, { useMemo, useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions, ActivityIndicator } from "react-native";
//import { FontAwesome } from "@expo/vector-icons";
import { PieChart } from "react-native-chart-kit";
import { WHITE, WHITE_DARK, GREY_EXTRA_LIGHT } from "../resources/styles/colours";
import { FONT_SIZE_STANDARD_SMALL } from "../resources/styles/typography";
import { categories } from '../scenes/profile/util/EsgProfilingQuestionsData';
import { useTranslation } from "react-i18next";
import { useSelector,useDispatch } from 'react-redux';


export const PortfolioCustomPieChart = ({ data, colours, accessor, absolute }) => {
    const [isLoading, setLoading] = useState(true);
    const { t } = useTranslation();
    const theme = useSelector((state) => state.ThemeReducer.theme)
    const styles = getStyles(theme)
    const defaultColours = {
        [categories.WOHLSTAND_GESUNDHEIT]: theme.GREEN_MERCURY, // GREEN TARGETS
        [categories.UMWELT_PLANET]: theme.GREEN_MERCURY, // GREEN PROFILE
        [categories.WASSER_MEER]: theme.BLUE_EARTH, // BLUE COMMUNICATION
        [categories.ERNAEHRUNG_LANDWIRTSCHAFT]: theme.BLUE_NEPTUNE, // BLUE DOCUMENTS
        [categories.LEADERSHIP_SUSTAINABILITY]: theme.RED_MARS, // RED FINANCE
        [categories.INNOVATION_TECHNOLOGIE]: theme.ORANGE_SUN, // ORANGE RISK
        [categories.ENERGIE_WENDE]: theme.YELLOW_VENUS, // YELLOW SCORE
        [categories.ROHSTOFFE_RESOURCEN]: theme.YELLOW_SATURN, // GOLD IMPACT
        [categories.VERANTWORTUNGSBEWUSSTSEIN]: theme.GREEN_URANUS // GREEN_HOME
      };
    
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
    }, [data]);

    useEffect(() => {
        data.forEach((elem, index) => {
            elem.color = colours[elem.name];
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
                        marginTop={0}
                    />
                    <View style={styles.legend}>
                        {sortedData.map((dataItem) => (
                        <View style={styles.legendItem} key={dataItem.name}>
                            {/*<FontAwesome name="circle" size={24} color={dataItem.color} />*/}
                            <Text style={styles.legendItemValue}>
                                {absolute
                                    ? dataItem[accessor]
                                    : ` ${Math.round(percentages[dataItem.name])}%`}
                            </Text>
                            <Text style={styles.legendItemValue}> {t(`Profile.ESG.ESGCategories.${dataItem.name}`)}</Text>
                        </View>
                        ))}
                    </View>
                </View>
            )}
        </View>
    );
};

const getStyles = (theme)=> StyleSheet.create({
    mainContainer: {
        alignSelf: 'center'
    },
    legend: {
        marginLeft: '3%',
    },
    legendItem: {
        flexDirection: 'row',
    },
    legendItemValue: { 
        color: theme.PRIMARY_TEXT_COLOR,
        fontSize: FONT_SIZE_STANDARD_SMALL
    },
});
