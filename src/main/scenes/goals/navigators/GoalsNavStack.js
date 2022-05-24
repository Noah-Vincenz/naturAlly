import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { FONT_SIZE_STANDARD_SMALL } from 'resources/styles/typography';
import { LeftHeaderIcon, RightHeader } from 'sections/Headers';
import { Goals } from '../Goals';
import { IncomeCont } from '../IncomeCont'
import { SavingPlans } from '../SavingPlans';
import { Safe } from '../Safe';
import { Property } from '../Property';
import { MyPensions } from '../MyPensions';
import { ActiveGoals } from '../ActiveGoals';
import { ChildFuture } from '../ChildFuture';
import { OverallView } from '../OverallView';
import { DigitalClosure } from '../DigitalClosure';
import { ClosingActiveGoals } from '../ClosingActiveGoals';
import { ClosingActiveGoals2 } from '../ClosingActiveGoals2';
import { LegitimacyCheck } from '../LegitimacyCheck';

const GoalsStack = createStackNavigator();

// Goals Screens
export const GoalsNavStack = () => {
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
      <GoalsStack.Screen name="IncomeCont" component={IncomeCont}/>
      <GoalsStack.Screen name="SavingPlans" component={SavingPlans}/>
      <GoalsStack.Screen name="Safe" component={Safe}/>
      <GoalsStack.Screen name="Property" component={Property}/>
      <GoalsStack.Screen name="MyPensions" component={MyPensions}/>
      <GoalsStack.Screen name="ActiveGoals" component={ActiveGoals}/>
      <GoalsStack.Screen name="ChildFuture" component={ChildFuture}/>
      <GoalsStack.Screen name="OverallView" component={OverallView}/>
      <GoalsStack.Screen name="DigitalClosure" component={DigitalClosure}/>
      <GoalsStack.Screen name="ClosingActiveGoals" component={ClosingActiveGoals}/>
      <GoalsStack.Screen name="ClosingActiveGoals2" component={ClosingActiveGoals2}/>
      <GoalsStack.Screen name="LegitimacyCheck" component={LegitimacyCheck} 
       options={{
        headerLeft: LeftHeaderIcon,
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

