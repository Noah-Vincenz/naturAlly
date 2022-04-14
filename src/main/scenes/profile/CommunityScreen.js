//import liraries
import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';

// create a component
export function CommunityScreen({route, navigation}) {
  const [isShareModalVisible, setShareModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text>MyComponent</Text>
      {isShareModalVisible && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            // justifyContent: 'center',
            width: '100%',
            alignItems: 'center',
          }}>
          <View style={styles.modalView}>
            <Text style={styles.whiteTextStyle}>Share naturAlly</Text>
            <Text>Recommend naturAlly</Text>
          </View>
        </View>
      )}
    </View>
  );
}

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
