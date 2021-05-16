import React, { useContext } from 'react';
import { MyContext } from '../util/Context';
import { StyleSheet, Image, TouchableOpacity, View } from 'react-native';
import IOSIcon from "react-native-vector-icons/Ionicons";
import { useNavigation } from '@react-navigation/native';

export const LeftHeader = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity style={styles.button} onPress={() => navigation.openDrawer()}>
      {/* <IOSIcon
        name="ios-menu"
        size={30}
      /> */}
      <Image
        source={require('resources/img/profile-dark-gr.png')}
        style={styles.buttonImg}
      />
    </TouchableOpacity>
  );
};
  
export const RightHeader = () => {
    return (
      <TouchableOpacity style={styles.button}>
        <Image
          source={require('resources/img/chat-dark-gr.png')}
          style={styles.buttonImg}
        />
      </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
      paddingHorizontal: '10%',
      flex: 1,
      resizeMode: 'contain',
      backgroundColor: 'transparent'
    },
    buttonImg: {
      width: 42,
      height: 42,
    },
  })