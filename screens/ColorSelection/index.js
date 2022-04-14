import React, { useState } from "react";
import { SafeAreaView, Text, Image, View, TouchableOpacity } from "react-native";
import { styles } from "./style";
import Header from "../../components/Header";
import InputField from "../../components/InputField";
import Button from "../../components/Button";
import { 
  FONT_SIZE_SMALL,
} from "../../resources/styles/typography";
import { 
  WHITE_DARK,
  GREY_DARK,
  PRIMARY_ORANGE_DARK,
} from "../../resources/styles/colours";
import { FONT_FAMILY_NETTO_PRO } from "../../resources/styles/fontFamily";

const ColorSelection = ({ navigation }) => {
  const [dataTime, setDateTime] = useState("");

  const handleSubmit = ()=>{
   
  }
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header textData="naturAlly" showLogo={true} />
      </View>
      <View style={styles.logoImageContainer}>
        <Image
          source={require("../../assets/images/splash_logo.png")}
          style={styles.imageLogo}
        />
      </View>
      <View style={styles.calenderInputContainer}>
        <InputField
          style={styles.inputStyle}
          placeholderTextColor={GREY_DARK}
          placeholder="Date of birth"
          value={dataTime}
          onChangeText={(val) => setDateTime(val)}
          activeIcon={require("../../assets/images/date_active.png")}
          inActiveIcon={require("../../assets/images/date_inactive.png")}
        />
      </View>
      <View style={styles.inputParagraphContainer}>
        <Text style={styles.inputParagraphText}>
          Please enter your date of birth here, the hour of birth of your
          system.
        </Text>
      </View>
      <View>
        <View style={styles.ColorSelectionContainer}>
          <Text style={styles.ColorSelectionText}>Color selection</Text>
        </View>
        <View style={styles.ColorSelectionParagraphContainer}>
          <Text style={styles.ColorSelectionParagraphText}>
            Please choose your favourite colour here, which will accompany you
            on your journey with finAlly and represent the colour of your planet
            and profile.
          </Text>
        </View>
        <View style={styles.colorContainer}>
          <TouchableOpacity style={styles.colorImageContainer}>
            <Image
              source={require("../../assets/images/orange_inactive.png")}
              style={styles.colorImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.colorImageContainer}>
            <Image
              source={require("../../assets/images/green_inactive.png")}
              style={styles.colorImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.colorImageContainer}>
            <Image
              source={require("../../assets/images/blue_inactive.png")}
              style={styles.colorImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.colorImageContainer}>
            <Image
              source={require("../../assets/images/pink_inactive.png")}
              style={styles.colorImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.colorImageContainer}>
            <Image
              source={require("../../assets/images/yellow_inactive.png")}
              style={styles.colorImage}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.buttonContainer}>
          <Button
            backgroundColor={PRIMARY_ORANGE_DARK}
            btnTitle="SUBMIT"
            navigation={navigation}
            // onPressData={() => navigation.navigate("DrawerNavigation")}
            onPressData={handleSubmit}
            btnTextColor={WHITE_DARK}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ColorSelection;












// import React, { useState } from "react";
// import { SafeAreaView, Text, Image, View } from "react-native";
// import { styles } from "./style";
// import Header from "../../components/Header";
// import InputField from "../../components/InputField";
// import Button from "../../components/Button";
// import PlanetLoadingPopup from "../../components/PlanetLoadingPopup";

// const ColorSelection = ({ navigation }) => {
//   const [dataTime, setDateTime] = useState("");
//   const [Loading,setLoading] = useState(false);

//   const handleSubmit = ()=>{
//     // setLoading(false)
//     // setTimeout(()=>{
//     //   setLoading(true)
//     //   console.log("H")
//     // },3000)
//   }

//   const TextData = <Text><Text style={{fontWeight:'bold',color:'white'}}>Here you can find out what your risk {'\n'}tolerance is.</Text>{'\n'}{'\n'}
//   This allows you to better select your plants.{'\n'}{'\n'}
//   You will also live more comfortably because you will worry less about your money.{'\n'}{'\n'}
//   Do it alone in any case, because if you have someone with you, you can often be influenced.{'\n'}{'\n'}
//   The important thing is that you feel comfortable.</Text>

//   return (
//     <SafeAreaView style={styles.safeArea}>
//      {Loading?(
//        <>
//           <View style={styles.headerContainer}>
//         <Header textData="naturAlly" showLogo={true} />
//       </View>
//       <View style={styles.logoImageContainer}>
//         <Image
//           source={require("../../assets/images/splash_logo.png")}
//           style={styles.imageLogo}
//         />
//       </View>
//       <View style={styles.calenderInputContainer}>
//         <InputField
//           style={styles.inputStyle}
//           placeholderTextColor="#4F4F4F"
//           placeholder="Date of birth"
//           value={dataTime}
//           onChangeText={(val) => setDateTime(val)}
//           activeIcon={require("../../assets/images/DateActive.png")}
//           inActiveIcon={require("../../assets/images/DateInactive.png")}
//         />
//       </View>
//       <View style={styles.inputParagraphContainer}>
//         <Text style={styles.inputParagraphText}>
//           Please enter your date of birth here, the hour of birth of your
//           system.
//         </Text>
//       </View>
//       <View>
//         <View style={styles.ColorSelectionContainer}>
//           <Text style={styles.ColorSelectionText}>Color selection</Text>
//         </View>
//         <View style={styles.ColorSelectionParagraphContainer}>
//           <Text style={styles.ColorSelectionParagraphText}>
//             Please choose your favourite colour here, which will accompany you
//             on your journey with finAlly and represent the colour of your planet
//             and profile.
//           </Text>
//         </View>
//         <View style={styles.colorContainer}>
//           <View style={styles.colorImageContainer}>
//             <Image
//               source={require("../../assets/images/orangeInactive.png")}
//               style={styles.colorImage}
//             />
//           </View>
//           <View style={styles.colorImageContainer}>
//             <Image
//               source={require("../../assets/images/greenInactive.png")}
//               style={styles.colorImage}
//             />
//           </View>
//           <View style={styles.colorImageContainer}>
//             <Image
//               source={require("../../assets/images/blueInactive.png")}
//               style={styles.colorImage}
//             />
//           </View>
//           <View style={styles.colorImageContainer}>
//             <Image
//               source={require("../../assets/images/pinkInactive.png")}
//               style={styles.colorImage}
//             />
//           </View>
//           <View style={styles.colorImageContainer}>
//             <Image
//               source={require("../../assets/images/yellowInactive.png")}
//               style={styles.colorImage}
//             />
//           </View>
//         </View>
//         <View style={styles.buttonContainer}>
//           <Button
//             backgroundColor="#FF7035"
//             btnTitle="SUBMIT"
//             navigation={navigation}
//             // onPressData={() => navigation.navigate("DrawerNavigation")}
//             onPressData={handleSubmit}
//           />
//         </View>
//       </View>
//        </>
//      ):(
//       //  <PlanetLoadingPopup 
//       //    navText="naturAlly"
//       //    paragraphText="Welcome to naturAlly.app in the naturAlly universe. You will
//       //    become part of a constantly growing system that provides for more
//       //    sustainability in the financial sector. Within the naturAlly
//       //    universe you create your own solar system. While your system grows
//       //    and shines brighter and brighter, you will learn how to invest
//       //    your money in a sustainable and futureoriented way. You increase
//       //    your knowledge of finances and get to know like-minded people.
//       //    naturAlly will always accompany you as your faithful ally."
//       //    headText="SUN"
//       //    logoImg={require("../../assets/images/headerLogoOrange.png")}
//       //  />
//       <PlanetLoadingPopup 
//          navText="Venus"
//         //  paragraphText="Here you can find out what your risk
//         //  tolerance is. 
//         //  This allows you to better select your plants.
//         //  You will also live more comfortably because you will worry less about your money.
//         //  Do it alone in any case, because if you have someone with you, you can often be influenced.
//         //  The important thing is that you feel comfortable."
//          paragraphText={TextData}
//          headText="VENUS"
//          logoImg={require("../../assets/images/headerLogoYellow.png")}
//        />
//      )}
//     </SafeAreaView>
//   );
// };

// export default ColorSelection;
