import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  Image,
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { styles } from "./style";
import Header from "../../../components/Header";
import CheckedTask from "../../../components/CheckedTask";
import Button from "../../../components/Button";
import { RadioButton } from "react-native-paper";

const iconYellowChecked = require("../../../assets/images/checkedYellow.png");
const blackIconUnchecked = require("../../../assets/images/blackUnchecked.png");
const blackIconChecked = require("../../../assets/images/blackChecked.png");

function QuestAns({ navigation }) {
  const [checked, setChecked] = useState(false);
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(false);
  const [checked3, setChecked3] = useState(false);
  const [riskBearingIncome, setRiskBearingIncome] = useState(true);
  const [riskBearingAssets, setRiskBearingAssets] = useState(false);
  const [LineOne, setLineOne] = useState("#4F4F4F"); //grey
  const [LineTwo, setLineTwo] = useState("#4F4F4F");
  const [LineThree, setLineThree] = useState("#4F4F4F");
  const [icon1, setIcon1] = useState(iconYellowChecked);
  const [icon2, setIcon2] = useState(blackIconUnchecked);
  const [icon3, setIcon3] = useState(blackIconUnchecked);

  const handlePressNext = () => {
    setLineOne("#FFF34E"); //yellow
    setIcon1(blackIconChecked);
    setIcon2(iconYellowChecked);
    setRiskBearingIncome(false);
    setRiskBearingAssets(true);
  };

  return (
    <View style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header textData="Risk" showBackIcon={true} />
      </View>
      <View style={styles.headingTextContainer}>
        <Text style={styles.textOne}>
          Complete your Risk profile and participate in{"\n"}the
        </Text>
        <Text style={styles.textTwo}>Education, Knowledge & Experience</Text>
      </View>
      <View style={styles.checkboxContainer}>
        <CheckedTask
          LineOne={LineOne}
          LineTwo={LineTwo}
          LineThree={LineThree}
          iconOne={icon1}
          iconTwo={icon2}
          iconThree={icon3}
        />
      </View>
      <View style={styles.headingTextContainerTwo}>
        {riskBearingIncome ? (
          <Text style={styles.headingText}>
            1. Risk-bearing capacity Income
          </Text>
        ) : (
          <Text style={styles.headingText}>
            2. Risk-bearing capacity Assets
          </Text>
        )}
      </View>
      <LinearGradient
        colors={["#404040", "#333333", "#262626", "#1a1a1a"]}
        style={{
          backgroundColor: "red",
          width: "90%",
          alignSelf: "center",
          marginTop: 20,
          padding: 10,
          borderRadius: 10,
        }}
      >
        {riskBearingIncome ? (
          <>
            <View style={styles.innerTextHeadingContainer}>
              <Text style={styles.innerTextHeading}>
                Lorem ipsum dolor sit amet, consectetur{"\n"}adipiscing elit?
              </Text>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked ? "checked" : "unchecked"}
                  onPress={() => setChecked(!checked)}
                  color="white"
                  uncheckedColor="#4F4F4F"
                />
              </View>
              <View style={{ justifyContent: "center", width: "80%" }}>
                <Text style={styles.checkboxText}>No degree</Text>
              </View>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked1 ? "checked" : "unchecked"}
                  onPress={() => setChecked1(!checked1)}
                  color="white"
                  uncheckedColor="#4F4F4F"
                />
              </View>
              <View style={{ justifyContent: "center", width: "80%" }}>
                <Text style={styles.checkboxText}>
                  School-leaving qualification / University entrance
                  qualification
                </Text>
              </View>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked2 ? "checked" : "unchecked"}
                  onPress={() => setChecked2(!checked2)}
                  color="white"
                  uncheckedColor="#4F4F4F"
                />
              </View>
              <View style={{ justifyContent: "center", width: "80%" }}>
                <Text style={styles.checkboxText}>Study</Text>
              </View>
            </View>
            <View
              style={[styles.Textcheckboxcontainer, { borderBottomWidth: 0 }]}
            >
              <View>
                <RadioButton
                  value="first"
                  status={checked3 ? "checked" : "unchecked"}
                  onPress={() => setChecked3(!checked3)}
                  color="white"
                  uncheckedColor="#4F4F4F"
                />
              </View>
              <View style={{ justifyContent: "center", width: "80%" }}>
                <Text style={styles.checkboxText}>Promotion</Text>
              </View>
            </View>
          </>
        ) : null}
        {riskBearingAssets ? (
          <>
            <View style={styles.innerTextHeadingContainer}>
              <Text style={styles.innerTextHeading}>
                Lorem ipsum dolor sit amet, consectetur{"\n"}adipiscing elit?
              </Text>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked ? "checked" : "unchecked"}
                  onPress={() => setChecked(!checked)}
                  color="white"
                  uncheckedColor="#4F4F4F"
                />
              </View>
              <View style={{ justifyContent: "center", width: "80%" }}>
                <Text style={styles.checkboxText}>No degree</Text>
              </View>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked1 ? "checked" : "unchecked"}
                  onPress={() => setChecked1(!checked1)}
                  color="white"
                  uncheckedColor="#4F4F4F"
                />
              </View>
              <View style={{ justifyContent: "center", width: "80%" }}>
                <Text style={styles.checkboxText}>
                  School-leaving qualification / University entrance
                  qualification
                </Text>
              </View>
            </View>
            <View style={styles.Textcheckboxcontainer}>
              <View>
                <RadioButton
                  value="first"
                  status={checked2 ? "checked" : "unchecked"}
                  onPress={() => setChecked2(!checked2)}
                  color="white"
                  uncheckedColor="#4F4F4F"
                />
              </View>
              <View style={{ justifyContent: "center", width: "80%" }}>
                <Text style={styles.checkboxText}>Study</Text>
              </View>
            </View>
            <View
              style={[styles.Textcheckboxcontainer, { borderBottomWidth: 0 }]}
            >
              <View>
                <RadioButton
                  value="first"
                  status={checked3 ? "checked" : "unchecked"}
                  onPress={() => setChecked3(!checked3)}
                  color="white"
                  uncheckedColor="#4F4F4F"
                />
              </View>
              <View style={{ justifyContent: "center", width: "80%" }}>
                <Text style={styles.checkboxText}>Promotion</Text>
              </View>
            </View>
          </>
        ) : null}
      </LinearGradient>
      <View
        style={
          riskBearingAssets
            ? [styles.buttonContainer, { justifyContent: "space-between" }]
            : styles.buttonContainer
        }
      >
        {riskBearingAssets ? (
          <View style={styles.buttonInnerContainer}>
            <Button
              backgroundColor="#272727"
              btnTitle="BACK"
              navigation={navigation}
              //onPressData={handlePressNext}
              btnTextColor="white"
              fontSize={16}
              fontFamily="nettoPro"
            />
          </View>
        ) : null}
        <View style={styles.buttonInnerContainer}>
          <Button
            backgroundColor="#FFF34E"
            btnTitle="NEXT"
            navigation={navigation}
            onPressData={handlePressNext}
            btnTextColor="Black"
            fontSize={16}
            fontFamily="nettoPro"
          />
        </View>
      </View>
    </View>
  );
}

export default QuestAns;

// import React, { useState } from "react";
// import {
//   SafeAreaView,
//   Text,
//   Image,
//   View,
//   StyleSheet,
//   TouchableOpacity,
//   Modal,
// } from "react-native";
// import LinearGradient from "react-native-linear-gradient";
// import { styles } from "./style";
// import Header from "../../../components/Header";
// import CheckedTask from "../../../components/CheckedTask";
// import Button from "../../../components/Button";
// import { RadioButton } from "react-native-paper";

// function QuestAns({ navigation }) {
//   const [checked, setChecked] = useState(false);
//   const [checked1, setChecked1] = useState(false);
//   const [checked2, setChecked2] = useState(false);
//   const [checked3, setChecked3] = useState(false);

//   const [LineOne,setLineOne] = useState("")
//   const [LineTwo,setLineTwo] = useState("")
//   const [LineThree,setLineThree] = useState("")
//   const [iconOne,setIconOne] = useState("")
//   const [iconTwo,setIconTwo] = useState("")
//   const [iconThree,setIconThree] = useState("")
//   const [iconFour,setIconFour] = useState("")
//   return (
//     <View style={styles.safeArea}>
//       <View style={styles.headerContainer}>
//         <Header textData="Risk" showBackIcon={true} />
//       </View>
//       <View style={styles.headingTextContainer}>
//         <Text style={styles.textOne}>
//           Complete your Risk profile and participate in{"\n"}the
//         </Text>
//         <Text style={styles.textTwo}>Education, Knowledge & Experience</Text>
//       </View>

//       <View style={styles.checkboxContainer}>
//         <CheckedTask
//           LineOne="#4F4F4F"
//           LineTwo="#4F4F4F"
//           LineThree="#4F4F4F"
//   iconOne={require("../../../assets/images/checkedYellow.png")}
//   iconTwo={require("../../../assets/images/blackUnchecked.png")}
//   iconThree={require("../../../assets/images/blackUnchecked.png")}
//   iconFour={require("../../../assets/images/blackUnchecked.png")}
//         />
//       </View>
//       <View style={styles.headingTextContainerTwo}>
//         <Text style={styles.headingText}>1. Risk-bearing capacity Income</Text>
//       </View>
//       <LinearGradient
//         colors={["#404040", "#333333", "#262626", "#1a1a1a"]}
//         style={{
//           backgroundColor: "red",
//           width: "90%",
//           alignSelf: "center",
//           marginTop: 20,
//           padding: 10,
//           borderRadius: 10,
//         }}
//       >
//         <View style={styles.innerTextHeadingContainer}>
//           <Text style={styles.innerTextHeading}>
//             Lorem ipsum dolor sit amet, consectetur{"\n"}adipiscing elit?
//           </Text>
//         </View>
//         <View style={styles.Textcheckboxcontainer}>
//           <View>
//             <RadioButton
//               value="first"
//               status={checked ? "checked" : "unchecked"}
//               onPress={() => setChecked(!checked)}
//               color="white"
//               uncheckedColor="#4F4F4F"
//             />
//           </View>
//           <View style={{ justifyContent: "center", width: "80%" }}>
//             <Text style={styles.checkboxText}>No degree</Text>
//           </View>
//         </View>
//         <View style={styles.Textcheckboxcontainer}>
//           <View>
//             <RadioButton
//               value="first"
//               status={checked1 ? "checked" : "unchecked"}
//               onPress={() => setChecked1(!checked1)}
//               color="white"
//               uncheckedColor="#4F4F4F"
//             />
//           </View>
//           <View style={{ justifyContent: "center", width: "80%" }}>
//             <Text style={styles.checkboxText}>
//               School-leaving qualification / University entrance qualification
//             </Text>
//           </View>
//         </View>
//         <View style={styles.Textcheckboxcontainer}>
//           <View>
//             <RadioButton
//               value="first"
//               status={checked2 ? "checked" : "unchecked"}
//               onPress={() => setChecked2(!checked2)}
//               color="white"
//               uncheckedColor="#4F4F4F"
//             />
//           </View>
//           <View style={{ justifyContent: "center", width: "80%" }}>
//             <Text style={styles.checkboxText}>Study</Text>
//           </View>
//         </View>
//         <View style={[styles.Textcheckboxcontainer, { borderBottomWidth: 0 }]}>
//           <View>
//             <RadioButton
//               value="first"
//               status={checked3 ? "checked" : "unchecked"}
//               onPress={() => setChecked3(!checked3)}
//               color="white"
//               uncheckedColor="#4F4F4F"
//             />
//           </View>
//           <View style={{ justifyContent: "center", width: "80%" }}>
//             <Text style={styles.checkboxText}>Promotion</Text>
//           </View>
//         </View>
//       </LinearGradient>
//       <View style={styles.buttonContainer}>
//         <View style={styles.buttonInnerContainer}>
//           <Button
//             backgroundColor="#FFF34E"
//             btnTitle="NEXT"
//             navigation={navigation}
//             // onPressData={() => navigation.navigate("DrawerNavigation")}
//             //onPressData={handleSubmit}
//             btnTextColor="Black"
//             fontSize={16}
//             fontFamily="nettoPro"
//           />
//         </View>
//       </View>
//     </View>
//   );
// }

// export default QuestAns;
