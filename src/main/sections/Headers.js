import React, { useContext } from 'react';
import { MyContext } from '../util/Context';
import { StyleSheet, Image, TouchableOpacity } from 'react-native';

export const LeftHeader = () => {
    const { signOut } = useContext(MyContext);
    return (
      <TouchableOpacity style={styles.button} onPress={signOut}>
        <Image
          source={require('resources/img/profile.png')}
          style={styles.buttonImg}
        />
      </TouchableOpacity>
    );
};
  
export const RightHeader = () => {
    return (
      <TouchableOpacity style={styles.button}>
        <Image
          source={require('resources/img/chat-copy.png')}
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