import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Icon } from 'react-native-elements';
import { PortfolioScreen } from '../PortfolioScreen';
import { LeftHeader, RightHeader } from '../../../sections/Headers';
import { FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD_SMALL } from '../../../resources/styles/typography';
import { ORANGE_RISK } from '../../../resources/styles/colours';
import { InvestmentDetailsScreen } from '../InvestmentDetailsScreen';
import { TouchableOpacity } from 'react-native';
import { StyleSheet } from 'react-native';

const PortfolioStack = createStackNavigator();

// Impact Screens
export const PortfolioNavStack = ({ navigation }) => {
    return (
      <PortfolioStack.Navigator mode="modal" initialRouteName="Portfolio">
        <PortfolioStack.Screen name="Portfolio" component={PortfolioScreen} options={{
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL
          }
        }}/>
        <PortfolioStack.Screen name="Investment Details" component={InvestmentDetailsScreen} options={{
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL
          },
          headerLeft: () => (
            <TouchableOpacity style={styles.backButton} onPress={() => {
              navigation.navigate('Portfolio', {
                screen: 'Portfolio' // this needs to be specifically stated to allow passing of params into nested navigator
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
      </PortfolioStack.Navigator>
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