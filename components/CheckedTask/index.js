import React, { useState } from "react";
import {
  View,
  Image,
  Dimensions,
  Text
} from "react-native";
import { styles } from "./style";

import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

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
           width:wp('7%'), //28
           height:wp('7%')
         }}
       />
      </View>
      <View style={{width:'20%',justifyContent:'center'}}>
        <View style={{backgroundColor:LineOne}}>
          <Text style={{fontSize:1}}>.</Text>
        </View>
      </View>
      <View>
      <Image 
         source={iconTwo}
         style={{
          width:wp('7%'), //28
          height:wp('7%')
         }}
       />
      </View>   
      <View style={{width:'20%',justifyContent:'center'}}>
        <View style={{backgroundColor:LineTwo}}>
          <Text style={{fontSize:1}}>.</Text>
        </View>
      </View>
      <View>
        <Image 
          source={iconThree}
          style={{
            width:wp('7%'), //28
            height:wp('7%')
          }}
        />
      </View>
      <View style={{width:'20%',justifyContent:'center'}}>
        <View style={{backgroundColor:LineThree}}>
          <Text style={{fontSize:1}}>.</Text>
        </View>
      </View>
     <View>
     <Image 
         source={iconThree}
         style={{
          width:wp('7%'), //28
          height:wp('7%')
         }}
       />
     </View>
    </View>
  );
};

export default CheckedTask;
