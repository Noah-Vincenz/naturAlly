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
import { styles } from "./style";

const WIDTH = Dimensions.get("window").width;
const HEIGHT = Dimensions.get("window").height;

const Header = ({ textData, drawerMethod, showLogo, showBackIcon }) => {
  return (
    <View style={styles.HeaderContainer}>
      <View style={styles.HeaderInnerContainer}>
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={drawerMethod ? drawerMethod : () => console.log("heeeeeee")}
        >
          {showBackIcon ? (
            <TouchableOpacity style={{ width: 61 }}>
              <Image
                source={require("../../assets/images/backicon.png")}
                style={{
                  width: 61,
                  height: 48,
                }}
              />
            </TouchableOpacity>
          ) : (
            <Image
              source={require("../../assets/images/headerLogo.png")}
              style={[styles.imageIcon, showLogo ? null : { display: "none" }]}
            />
          )}
        </TouchableOpacity>
        <View style={styles.headingTextContainer}>
          <Text style={styles.headingText}>{textData}</Text>
        </View>
      </View>
    </View>
  );
};

export default Header;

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
// import { styles } from "./style";

// const WIDTH = Dimensions.get("window").width;
// const HEIGHT = Dimensions.get("window").height;

// const Header = ({
//   textData,
//   drawerMethod,
//   showLogo,
//   showBackIcon
// }) => {
//   return (
//     <View style={styles.HeaderContainer}>
//       <View style={styles.HeaderInnerContainer}>
//         <TouchableOpacity
//           style={styles.imageContainer}
//           onPress={drawerMethod ? drawerMethod : () => console.log("heeeeeee")}
//         >
//           <Image
//             source={require("../../assets/images/headerLogo.png")}
//             style={[styles.imageIcon, showLogo ? null : { display: "none" }]}
//           />
//         </TouchableOpacity>
//         <View style={styles.headingTextContainer}>
//           <Text style={styles.headingText}>{textData}</Text>
//         </View>
//       </View>
//     </View>
//   );
// };

// export default Header;
