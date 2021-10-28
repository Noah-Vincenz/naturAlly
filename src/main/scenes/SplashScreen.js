import React from 'react';
import { Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { GREY_EXTRA_LIGHT, GREY_DARK } from 'resources/styles/colours.js'
import { BLACK } from '../resources/styles/colours';

export function SplashScreen() {
    return (
        <View style={styles.activityIndicator}>
            <ActivityIndicator size='large' color={GREY_EXTRA_LIGHT} />
        </View>
    );
}


const styles = StyleSheet.create({
    activityIndicator: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center'
    }
})