import React, { useState } from "react";
import {
  View,
  Image,
  Dimensions,
  Text,
  TouchableOpacity,
} from "react-native";
import { styles } from "./style";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Header = ({ 
   textData, 
   drawerMethod, 
   showLogo, 
   showBackIcon,
   backPress 
}) => {
  return (
    <View style={styles.HeaderContainer}>
      <View style={styles.HeaderInnerContainer}>
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={drawerMethod ? drawerMethod : () => null}
        >
          {showBackIcon ? (
            <TouchableOpacity
              onPress={backPress}
            >
              <Image
                source={require("../../assets/images/back_icon.png")}
                style={{
                  width: wp('18%'),//61
                  height:wp("12%") //48
                }}
              />
            </TouchableOpacity>
          ) : (
            <Image
              source={require("../../assets/images/header_logo.png")}
              style={[styles.imageIcon, showLogo ? null : { display: "none" }]}
            />
          )}
        </TouchableOpacity>
        <View style={styles.headingTextContainer}>
          <Text style={styles.headingText}>{textData}</Text>
        </View>
        <TouchableOpacity style={styles.lastIconContainer}>
          <Image 
            source={require("../../assets/images/header_last_icon.png")}
            style={{
              width:wp('12%'),
              height:wp('12%'),
            }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

