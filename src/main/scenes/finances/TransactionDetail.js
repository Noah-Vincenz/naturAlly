import {View, Text, ScrollView, StyleSheet} from 'react-native';
import React from 'react';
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
  GREEN_SUCCESS,
  GREY_DARK_EXTRA,
  GREY_EXTRA_DARK_1,
  GREY_MEDIUM,
  RED_ERROR,
} from '../../resources/styles/colours';
import {useTranslation} from 'react-i18next';
import {getImageSourcePath} from '../../util/AccountUtils';
import moment from 'moment';

export default function TransactionDetail({route, navigation}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const {transaction} = route.params;

  return (
    <ScrollView testID="@TransactionDetailScreen">
      <View
        testID="@Container"
        style={{marginVertical: hp('4%'), marginHorizontal: wp('2%')}}>
        <Text style={[styles.labelText, {}]}>{'Sender'}</Text>
        <Text style={[styles.label, {marginVertical: hp('1%')}]}>
          {transaction.transactionName ? transaction.transactionName : ''}
        </Text>
        <View style={styles.separator} />

        <Text style={styles.labelText}>{'Amount'}</Text>
        <Text
          style={[
            styles.label,
            {
              marginVertical: hp('1%'),
              color: transaction.amount > 0 ? GREEN_SUCCESS : RED_ERROR,
            },
          ]}>
          {transaction.amount}
        </Text>
        <View style={styles.separator} />

        <Text style={styles.labelText}>{'Reference'}</Text>
        <Text style={[styles.label, {marginVertical: hp('1%')}]}>
          {transaction.transactionInformation &&
          transaction.transactionInformation[0]
            ? transaction.transactionInformation[0]
            : ''}
        </Text>
        <View style={styles.separator} />

        <Text style={styles.labelText}>{'Category'}</Text>
        <Text style={[styles.label, {marginVertical: hp('1%')}]}>
          {transaction.category ? transaction.category : '---'}
        </Text>
        <View style={styles.separator} testID="@Separator" />

        <Text style={styles.labelText}>{'Date posted'}</Text>
        <Text style={[styles.label, {marginVertical: hp('1%')}]}>
          {moment(transaction.bookingDateTime).format('DD MMM YYYY')}
        </Text>
        <View style={styles.separator} />

        <Text style={styles.labelText}>{'Transaction date'}</Text>
        <Text style={[styles.label, {marginVertical: hp('1%')}]}>
          {moment(transaction.date).format('DD MMM YYYY')}
        </Text>
      </View>
    </ScrollView>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.BLACK,
      flexDirection: 'column',
    },
    activityIndicator: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    mainContainer: {
      width: wp('12%'),
      height: wp('12%'),
      borderRadius: wp('6%'),
    },
    refreshImg: {
      width: wp('6%'),
      height: wp('6%'),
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
    leftButton: {
      borderBottomLeftRadius: 10,
      backgroundColor: theme.GREEN_MERCURY,
    },
    smallButton: {
      flex: 0.5,
      alignItems: 'center',
      height: 30,
      justifyContent: 'center',
    },
    rightButton: {
      borderBottomRightRadius: 10,
      backgroundColor: theme.GREY_PRIMARY,
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 10,
      borderRadius: 10,
    },
    imageContainer: {
      flex: 0.2,
      justifyContent: 'center',
      alignItems: 'center',
    },
    separator: {
      borderBottomWidth: 1,
      borderColor: GRAY_BLACK,
      marginVertical: hp('1.5%'),
    },
  });
