import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { GREY_EXTRA_LIGHT, GREY_DARK } from 'resources/styles/colours.js'
import { BLACK } from '../resources/styles/colours';

export function SplashScreen() {
    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.text}>Loading...</Text>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container:{
        backgroundColor: GREY_EXTRA_LIGHT,
        flex: 1,
        alignItems: 'center',
        height: '100%',
        justifyContent: 'center',
    },
    text:{
    }
})