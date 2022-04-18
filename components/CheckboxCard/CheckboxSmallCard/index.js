import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./style";
import { WHITE_DARK } from "../../../resources/styles/colours";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { FONT_FAMILY_NETTO_PRO } from "../../../resources/styles/fontFamily";

const CheckboxSmallCard = ({ radioProps, onSelect, cardContent }) => {
  const [userOption, setUserOption] = useState(null);
  const [select, setSelect] = useState(null);
  
  const selectHandler = (value, index) => {
    const active = select === index ? -1 : index;
    setSelect(active);
    onSelect(value);
    setUserOption(value);
  };
  return (
    <View style={styles.Container}>
      <View>
        <Text style={[styles.questionText, { color: WHITE_DARK }]}>
          {cardContent}
        </Text>
      </View>
      <View style={styles.checkboxMainContainer}>
        {radioProps.map((item, index) => (
          <View style={{ paddingRight: wp('3%'),flexDirection:'row',marginTop:hp('1%') }}>
            <TouchableOpacity
              onPress={() => selectHandler(item.value, index)}
              style={{
                width: wp('5%'),
                height: wp('5%'),
                borderColor: WHITE_DARK,
                borderWidth: 2,
                borderRadius: wp('2.5%'),
                justifyContent: "center",
              }}
            >
              <View
                style={[select === index ? styles.innerCircleContainer : null]}
              >
                <Text>.</Text>
              </View>
            </TouchableOpacity>    
            <View style={{justifyContent:'center',marginLeft:wp('2%')}}>
              <Text style={{ color: WHITE_DARK,fontFamily:FONT_FAMILY_NETTO_PRO }}>{item.value}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default CheckboxSmallCard;
