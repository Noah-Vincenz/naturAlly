import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { FONT_SIZE_STANDARD_SMALL, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD } from 'resources/styles/typography';
import { LeftHeaderIcon, RightHeader, LeftHeaderBackIcon } from 'sections/Headers';
import { Goals } from '../Goals';
import { AdditionalGoal } from '../AdditionalGoal';
import { SafeRecommendation } from '../safe/SafeRecommendation';
import { PropertyRecommendation } from '../property/PropertyRecommendation';
import { PensionRecommendation } from '../pension/PensionRecommendation';
import { OtherStatus } from '../status/OtherStatus';
import { SrriStatus } from '../status/SrriStatus';
import { useTranslation } from 'react-i18next';
import { PensionRecommendationNext } from '../pension/PensionRecommendationNext';

const GoalsStack = createStackNavigator();

// Goals Screens
export const GoalsNavStack = ({ navigation }) => {
  const { t } = useTranslation();
  return (
    <GoalsStack.Navigator 
       initialRouteName="Goals"
    >
      <GoalsStack.Screen 
        name="Goals" 
        component={Goals}
        options={{
          headerLeft: LeftHeaderIcon,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf:'center'  
          }
        }}
      />   
    
      <GoalsStack.Screen 
        name="Safe" 
        component={SafeRecommendation}
        options={{
          headerLeft: LeftHeaderIcon,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf:'center'  
          }
        }}
      />
      
      
      {/* <GoalsStack.Screen name="Property" component={Property}/> */}
      <GoalsStack.Screen name={t("Goals.Screens.Property")} component={PropertyRecommendation} 
       options={{
        headerLeft: LeftHeaderIcon,
        headerRight: RightHeader,
        headerTitleStyle: {
          fontSize: FONT_SIZE_STANDARD_SMALL,
          alignSelf:'center'  
        }
      }}
      />

      {/* <GoalsStack.Screen name="MyPensions" component={MyPensions}/> */}
      
      <GoalsStack.Screen name={t("Goals.Screens.Pension")} component={PensionRecommendation} 
        options={{
          headerLeft: LeftHeaderIcon,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf:'center'  
          }
        }}
      />

       <GoalsStack.Screen name={'PensionRecommendationNext'} component={PensionRecommendationNext} 
        options={{
          headerLeft: (props) => <LeftHeaderBackIcon {...props} navigation={navigation} />,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf:'center'  
          }
        }}
       />



      <GoalsStack.Screen 
        name={t("Goals.Screens.Status")} 
        component={SrriStatus} 
        options={{
          headerLeft: LeftHeaderIcon,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf:'center'  
          }
        }}
      />
      <GoalsStack.Screen name={t("Goals.Screens.StatusContinued")} component={OtherStatus} 
        options={{
          headerLeft: LeftHeaderIcon,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf:'center'  
          }
        }}
      />
      
      <GoalsStack.Screen name="Additional Goal" component={AdditionalGoal} 
        options={{
          headerLeft: (props) => <LeftHeaderBackIcon {...props} navigation={navigation} />,
          headerRight: RightHeader,
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf:'center'  
          }
        }}
      />

    </GoalsStack.Navigator>
  );
}

