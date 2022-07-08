import React, { useEffect, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { FONT_SIZE_STANDARD_SMALL, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_STANDARD } from 'resources/styles/typography';
import { LeftHeaderIcon, RightHeader, LeftHeaderBackIcon } from 'sections/Headers';
// import { Goals } from '../Goals';
// import { PropertyRecommendation } from '../property/PropertyRecommendation';
import { useTranslation } from 'react-i18next';
import { EventsWelcome } from "../EventsWelcome";
import { getAsyncStorage } from 'src/util/StorageHelper';

const EventStack = createStackNavigator();
const EventsWelcomeStack = createStackNavigator();

// export const GoalsNavStack = ({ navigation }) => {
//   const [welcomeAgrementData, setWelcomeAgreementData] = useState(null)
//   useEffect(() => {
//     async function checkAgreedAndSetNavigation() {
//       getAsyncStorage("welcomeAgreed")
//         .then(async (data) => {
//           setWelcomeAgreementData(data)
//         })
//     }
//     checkAgreedAndSetNavigation();
//   }, [])
//   const { t } = useTranslation();
//   return (
//     <EventStack.Navigator
//       initialRouteName="Goals"
//     >
//       <EventStack.Screen
//         name="Goals"
//         component={Goals}
//         options={{
//           headerLeft: LeftHeaderIcon,
//           headerRight: RightHeader,
//           headerTitleStyle: {
//             fontSize: FONT_SIZE_STANDARD_SMALL,
//             alignSelf: 'center'
//           }
//         }}
//       />

//       {/* <EventStack.Screen name={t("Goals.Screens.Property")} component={PropertyRecommendation}
//         options={{
//           headerLeft: (props) => <LeftHeaderBackIcon navigationScreen="Goals" {...props} navigation={navigation} />,
//           headerRight: RightHeader,
//           headerTitleStyle: {
//             fontSize: FONT_SIZE_STANDARD_SMALL,
//             alignSelf: 'center'
//           }
//         }}
//       /> */}


//     </EventStack.Navigator>
//   );
// }

export const EventsWelcomeNavStack = () => {
  return (
    <EventsWelcomeStack.Navigator>
      <EventsWelcomeStack.Screen
        name="Mars - Goals"
        component={EventsWelcome}
        options={{
          headerTitleStyle: {
            fontSize: FONT_SIZE_STANDARD_SMALL,
            alignSelf: 'center'
          },
          headerStyle: {
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0,
          }
        }}
      />
    </EventsWelcomeStack.Navigator>
  )
}
// export const GoalsExistingPropertyContract = () => {
//   return (
//     <GoalsWelcomeStack.Navigator>
//       <GoalsWelcomeStack.Screen
//         name="My Pension Contract"
//         component={PropertyExistingContract}
//         options={{
//           headerTitleStyle: {
//             fontSize: FONT_SIZE_STANDARD_SMALL,
//             alignSelf: 'center'
//           },
//           headerStyle: {
//             elevation: 0,
//             shadowOpacity: 0,
//             borderBottomWidth: 0,
//           }
//         }}
//       />
//     </GoalsWelcomeStack.Navigator>
//   )
// }

// export const GoalsExistingPensionContract = () => {
//   return (
//     <GoalsWelcomeStack.Navigator>
//       <GoalsWelcomeStack.Screen
//         name="My Pension"
//         component={GoalsWelcome}
//         options={{
//           headerTitleStyle: {
//             fontSize: FONT_SIZE_STANDARD_SMALL,
//             alignSelf: 'center'
//           },
//           headerStyle: {
//             elevation: 0,
//             shadowOpacity: 0,
//             borderBottomWidth: 0,
//           }
//         }}
//       />
//     </GoalsWelcomeStack.Navigator>
//   )
// }