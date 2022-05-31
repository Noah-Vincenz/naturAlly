//import liraries
import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';

// create a component
export function CommunityScreen({route, navigation}) {
  const [isShareModalVisible, setShareModalVisible] = useState(false);
  const {t} = useTranslation();

  return (
    <View style={styles.container}>
      <Text>MyComponent</Text>
      {isShareModalVisible && (
        <View style={styles.subContainer}>
          <View style={styles.modalView}>
            <Text style={styles.whiteTextStyle}>
              {t('Profile.CommunityScreenText.share_naturAlly')}
            </Text>
            <Text>{t('Profile.CommunityScreenText.recommend_naturAlly')}</Text>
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
  subContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
  },
});
