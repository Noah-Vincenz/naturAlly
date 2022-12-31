import {View, Text, StyleSheet, TouchableOpacity, FlatList} from 'react-native';
import React, {useEffect} from 'react';
import {useSelector} from 'react-redux';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL_15,
  FONT_SIZE_SMALL_16,
} from '../../resources/styles/typography';
import {FONT_FAMILY_NETTO_PRO} from '../../resources/styles/fontfamily';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  GRAY_BLACK,
  GREY_DARK_EXTRA,
  GREY_EXTRA_DARK_1,
  GREY_MEDIUM,
  WHITE_DARK,
} from '../../resources/styles/colours';
import {useTranslation} from 'react-i18next';
import {getImageSourcePath} from '../../util/AccountUtils';
import {Icon} from 'react-native-elements';

export default function SelectRecipient({route, navigation}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const recipientData = useSelector(
    state => state.financeReducer.recipientData,
  );
  const fromAccountInfo = route.params ? route.params.fromAccountInfo : {};

  const listHeaderComponent = () => {
    return (
      <View>
        <TouchableOpacity
          testID='@Button'
          onPress={() =>
            navigation.navigate('Pay Someone New', {
              fromAccountInfo: fromAccountInfo,
            })
          }
          style={[styles.block, styles.rowContainer]}>
          <Text style={styles.label}>Pay someone new</Text>
          <Icon testID='@Icon' name="keyboard-arrow-right" color={WHITE_DARK} size={20} />
        </TouchableOpacity>
        <View testID='@Separator' style={styles.separator} />
      </View>
    );
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        style={[
          styles.block,
          styles.space,
          index == 0 ? {marginTop: hp('1.5%')} : {},
        ]}
        onPress={() => {
          navigation.navigate('Make payment', {
            fromAccount: item,
            fromAccountInfo: fromAccountInfo,
          });
        }}>
        <Text style={[styles.label, {}]}>{item.recipientName}</Text>
        {item.iban || item.accountNumber ? (
          <View style={{marginTop: hp('1%')}}>
            <Text style={styles.label}>
              {item.iban ? 'IBAN' : 'ACCOUNT NUMBER'}{' '}
              <Text style={styles.labelText}>
                {'- '} {item.iban ? item.iban : item.accountNumber}
              </Text>
            </Text>
          </View>
        ) : null}
        {item.bic || item.ukSortCode ? (
          <View>
            <Text style={styles.label}>
              {item.bic ? 'BIC' : 'UK SORT CODE'}{' '}
              <Text style={styles.labelText}>
                {'- '} {item.bic ? item.bic : item.ukSortCode}
              </Text>
            </Text>
          </View>
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container} testID='@SelectRecipientScreen'>
      <FlatList
        testID='@FlatList'
        data={recipientData}
        renderItem={renderItem}
        contentContainerStyle={{marginBottom: 5}}
        keyExtractor={(item, index) => `list-item-${index}`}
        ListHeaderComponent={listHeaderComponent}
      />
    </View>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {marginVertical: hp('1%'), marginHorizontal: wp('2%')},
    activityIndicator: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    label: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
    },
    block: {
      backgroundColor: GREY_DARK_EXTRA,
      borderRadius: 10,
      marginVertical: hp('1.5%'),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: GREY_MEDIUM,
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 20,
    },
    upperCase: {
      textTransform: 'uppercase',
    },
    separator: {borderBottomWidth: 1, borderColor: GRAY_BLACK},
    space: {padding: 10, marginVertical: hp('0.5%')},
  });
