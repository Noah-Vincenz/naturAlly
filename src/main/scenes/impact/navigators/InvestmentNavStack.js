import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Icon } from 'react-native-elements';
import { ImpactScreen } from '../ImpactScreen';
import { LeftHeader, RightHeader } from '../../../sections/Headers';
import { FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../../resources/styles/typography';
import { ORANGE_RISK } from '../../../resources/styles/colours';
import { InvestmentDetailsScreen } from '../InvestmentDetailsScreen';
import { TouchableOpacity } from 'react-native';
import { StyleSheet } from 'react-native';

const InvestmentStack = createStackNavigator();

// Impact Screens
export const InvestmentNavStack = ({ navigation }) => {
    return (
      <InvestmentStack.Navigator mode="modal" initialRouteName="Impact">
        <InvestmentStack.Screen name="Impact" component={ImpactScreen} options={{
            headerLeft: LeftHeader,
            headerRight: RightHeader,
            headerTitleStyle: {
              fontSize: FONT_SIZE_STANDARD_LARGE
            }
          }}/>
        <InvestmentStack.Screen name="Investment Details" component={InvestmentDetailsScreen} options={{
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL
          },
          headerLeft: () => (
            <TouchableOpacity style={styles.backButton} onPress={() => {
              navigation.navigate('Impact', {
                screen: 'Impact' // this needs to be specifically stated to allow passing of params into nested navigator
              });
            }}>
              <Icon name="close" 
                style={styles.closeIcon} 
                color={ORANGE_RISK}
                size={35}
              />
            </TouchableOpacity>
          ),
        }}/>
      </InvestmentStack.Navigator>
    );
}

const styles = StyleSheet.create({
    backButton: {
      height: '100%',
      justifyContent: 'center',
      backgroundColor: 'transparent'
    },
    closeIcon: {
      paddingLeft: '15%',
    }
  })