import React, { useContext } from 'react';
import { MyContext } from '../util/Context';
import { StyleSheet, Image, TouchableOpacity } from 'react-native';

export const LeftHeader = () => {
    const { signOut } = useContext(MyContext);
    return (
      <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
        <Image
          source={require('resources/img/profile.png')}
          style={styles.signOutButtonImg}
        />
      </TouchableOpacity>
    );
};
  
export const RightHeader = () => {
    return (
      <TouchableOpacity style={styles.messagesButton}>
        <Image
          source={require('resources/img/chat-copy.png')}
          style={styles.messagesButtonImg}
        />
      </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    signOutButton: {
      paddingHorizontal: '10%',
      flex: 1,
      resizeMode: 'contain',
    },
    signOutButtonImg: {
      width: 40,
      height: 40,
    },
    messagesButton: {
      paddingHorizontal: '10%',
      flex: 1,
      resizeMode: 'contain',
    },
    messagesButtonImg: {
      width: 40,
      height: 40,
    },
    tabIconImg: {
      marginTop: '2%',
      flex: 1,
      resizeMode: 'contain',
    }
  })