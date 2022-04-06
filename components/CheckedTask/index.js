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

const CheckedTask = ({
  LineOne,
  LineTwo,
  LineThree,
  iconOne,
  iconTwo,
  iconThree
}) => {
  return (
    <View style={styles.Container}>
      <View style={{}}>
       <Image 
         source={iconOne}
         style={{
           width:28,
           height:28
         }}
       />
      </View>
      <View style={{width:'20%',justifyContent:'center'}}>
        <View style={{backgroundColor:LineOne}}>
          <Text style={{fontSize:1}}>a</Text>
        </View>
      </View>
      <View>
      <Image 
         source={iconTwo}
         style={{
           width:28,
           height:28
         }}
       />
      </View>   
      <View style={{width:'20%',justifyContent:'center'}}>
        <View style={{backgroundColor:LineTwo}}>
          <Text style={{fontSize:1}}>a</Text>
        </View>
      </View>
      <View>
        <Image 
          source={iconThree}
          style={{
            width:28,
            height:28
          }}
        />
      </View>
      <View style={{width:'20%',justifyContent:'center'}}>
        <View style={{backgroundColor:LineThree}}>
          <Text style={{fontSize:1}}>a</Text>
        </View>
      </View>
     <View>
     <Image 
         source={iconThree}
         style={{
           width:28,
           height:28
         }}
       />
     </View>
    </View>
  );
};

export default CheckedTask;
