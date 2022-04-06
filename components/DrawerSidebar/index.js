import React, { useState } from "react";
import {
  View,
  Image,
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { styles } from "./style";

const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

const sidebarData = [
  "Profile",
  "Management",
  "Watchlist",
  "Discover",
  "Groups",
  "Events",
  "Copy People",
  "Invite Friends",
  "Settings",
  "Logout",
];

const DrawerSidebar = () => {
  const [select, setSelect] = useState(null);
  const handlePress = (value, index) => {
    const active = select === index ? -1 : index;
    setSelect(active);
  };
  return (
    <View style={styles.Container}>
      <View style={styles.LogoContainer}>
        <Image
          source={require("../../assets/images/headerLogo.png")}
          style={styles.logoSidebar}
        />
      </View>
      <View style={styles.MenuContainer}>
        {sidebarData.map((item, index) => (
          <LinearGradient
            colors={["#666666", "#272727"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.8, y: 0 }}
          >
            <TouchableOpacity
              style={[
                styles.MenuRow,
                select === index ? { backgroundColor: "#1a1a1a" } : null,
              ]}
              key={index}
              onPress={() => handlePress(item, index)}
            >
              <Text style={styles.MenuRowText}>{item}</Text>
            </TouchableOpacity>
          </LinearGradient>
        ))}
      </View>
      <View style={styles.bottomTextLogoContainer}>
        <View style={styles.logoBottomContainer}>
          <Image
            source={require("../../assets/images/headerLogo.png")}
            style={styles.buttomLogo}
          />
        </View>
        <View style={styles.BottomTextContainer}>
          <Text style={styles.bottomText}>naturAlly</Text>
        </View>
      </View>
    </View>
  );
};

export default DrawerSidebar;

// import React, { useState } from "react";
// import {
//   View,
//   Image,
//   Dimensions,
//   Platform,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
// } from "react-native";
// import LinearGradient from 'react-native-linear-gradient';
// import { styles } from "./style";

// const WIDTH = Dimensions.get("window").width;
// const HEIGHT = Dimensions.get("window").height;

// const sidebarData = [
//   "Profile",
//   "Management",
//   "Watchlist",
//   "Discover",
//   "Groups",
//   "Events",
//   "Copy People",
//   "Invite Friends",
//   "Settings",
//   "Logout",
// ];

// const DrawerSidebar = () => {
//   const [select, setSelect] = useState(null);
//   const handlePress = (value,index)=>{
//     const active = select === index ? -1 : index;
//     setSelect(active);
//   }
//   return (
//     <View style={styles.Container}>
//       <View style={styles.LogoContainer}>
//         <Image
//           source={require("../../assets/images/headerLogo.png")}
//           style={styles.logoSidebar}
//         />
//       </View>
//       <View style={styles.MenuContainer}>
//         {sidebarData.map((item, index) => (
//           <TouchableOpacity
//             style={[styles.MenuRow, select === index ? {backgroundColor:'#1a1a1a'}:null]}
//             key={index}
//             onPress={()=>handlePress(item,index)}
//           >
//               <Text style={styles.MenuRowText}>{item}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </View>
//   );
// };

// export default DrawerSidebar;
