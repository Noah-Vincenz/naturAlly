import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
// import { styles } from "./style";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getStyles } from "./style";

const Button = ({
  backgroundColor,
  btnTitle,
  onPressData,
  btnTextColor,
  fontSize,
  fontFamily,
  borderWidth,
  borderColor,
  showIcon,
}) => {
  
  const theme = useSelector((state) => state.ThemeReducer.theme);
  const { t } = useTranslation();
  const styles = getStyles(theme);

  return (
    <View style={styles.ButtonContainer}>
      <TouchableOpacity
        style={[
          styles.buttonInnerContainer,
          {
            backgroundColor: backgroundColor,
            borderWidth: borderWidth,
            borderColor: borderColor,
          },
        ]}
        onPress={onPressData}
        testID={'ButtonComponent'}
      >
        <View style={{ flexDirection: "row", alignSelf: "center" }}>
          {showIcon ? (
            <View style={{ justifyContent: "center" }}>
              <Image
                source={require("resources/img/add-icon.png")}
                style={{
                  width: wp("8%"),
                  height: wp("8%"),
                }}
              />
            </View>
          ) : null}
          <View style={{ justifyContent: "center"}}>
            <Text
              style={[
                styles.buttonText,
                {
                  color: btnTextColor,
                  fontSize: fontSize,
                  fontFamily: fontFamily,
                },
              ]}
            >
              {btnTitle}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Button;

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
// } from "react-native";
// import { styles } from "./style";

// const Button = ({
//   backgroundColor,
//   btnTitle,
//   onPressData,
//   btnTextColor,
//   fontSize,
//   fontFamily,
//   borderWidth,
//   borderColor
// }) => {
//   return (
//     <View style={styles.ButtonContainer}>
//       <TouchableOpacity
//         style={[
//           styles.buttonInnerContainer,
//           {
//             backgroundColor: backgroundColor,
//             borderWidth:borderWidth,
//             borderColor:borderColor
//           },
//         ]}
//         onPress={onPressData}
//       >
//         <Text
//           style={[
//             styles.buttonText,
//             { color: btnTextColor, fontSize: fontSize, fontFamily: fontFamily },
//           ]}
//         >
//           {btnTitle}
//         </Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Button;
