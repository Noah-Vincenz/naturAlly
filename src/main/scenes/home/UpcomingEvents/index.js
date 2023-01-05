import React from 'react';
import {View, FlatList} from 'react-native';
import {useSelector} from 'react-redux';
import {Events} from '../dummydata/Data';
import {EventsList} from '../ListComponent';
import {getStyles} from './style';

export const UpcomingEvents = ({navigation}) => {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);

  return (
    <View style={styles.SafeArea} testID="@UpcomingEventScreen">
      <FlatList
        testID="@FlatList"
        data={Events}
        renderItem={data => {
          return (
            <EventsList
              item={data.item}
              onPress={() => navigation.navigate('VideoStream')}
            />
          );
        }}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}
      />
    </View>
  );
};
