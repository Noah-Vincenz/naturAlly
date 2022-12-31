import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  Keyboard,
} from 'react-native';
import React, {useState} from 'react';
import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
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
  GREY_DARK_EXTRA,
  GREY_EXTRA_DARK_1,
  GREY_MEDIUM,
} from '../../resources/styles/colours';
import {getImageSourcePath} from '../../util/AccountUtils';
import Inputfield from '../components/Inputfield';
import {SingleButtonAlertModalOKLarge} from '../../util/AlertModal';

export default function AddAccount({navigation}) {
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {t} = useTranslation();
  const [search, setSearch] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(true);
  const columns = 2;
  const bankAccountData = [
    {
      name: 'Deutsche Bank',
      image: 'Finance_deutsche.png',
    },
    {
      name: 'N26',
      image: 'Finance_n26.png',
    },
    {
      name: 'NatWest',
      image: 'Finance_natwest.png',
    },
    {
      name: 'Sparkasse',
      image: 'Finance_Sparkasse.png',
    },
    {
      name: 'Wise',
      image: 'Finance_Wise.png',
    },
    {
      name: 'Revolut',
      image: 'Finance_Revolut.png',
    },
  ];
  const [bankData, setBankData] = useState(bankAccountData);

  const searchFilterFunction = text => {
    const newData = bankAccountData.filter(item => {
      const itemData = item.name
        ? item.name.toLowerCase()
        : ''.toLocaleLowerCase();
      const textData = text.toLowerCase();
      return itemData.indexOf(textData) > -1;
    });
    setBankData(newData);
    setSearch(text);
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        style={styles.block}
        onPress={() => setIsModalVisible(true)}>
        {/* TODO: use onPress redirect to API's redirect URL to accept permission to access bank account data for 90 days> */}
        <View style={{padding: 15}}>
          <Image
            style={styles.bankLogo}
            source={getImageSourcePath(item.name)}
          />
          <View style={styles.bankIdContainer}>
            <Text style={styles.label}>{item.name}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <TouchableOpacity
      testID='@AddAccountScreen'
      style={styles.container}
      activeOpacity={1}
      onPress={() => Keyboard.dismiss()}>
      <Inputfield
        testID='@SearchInput'
        style={styles.inputStyle}
        onChangeText={text => searchFilterFunction(text)}
        value={search}
        labelText="Search"
        autoCapitalize="none"
        borderColorProp={theme.GREEN_MERCURY}
      />
      {isModalVisible && (
        <SingleButtonAlertModalOKLarge
          modalText={
            'Your account has been successfully authorised.\n\nCongratulations! You have collected 50 naturAlly points (NP)'
          }
          modalAlertEnabled={isModalVisible}
          setModalAlertEnabled={setIsModalVisible}
          isFromMercury
          navigation={navigation}
          screenName={'FinanceTabNavStack'}
        />
      )}
      <FlatList
        testID='@FlatList'
        data={bankData} // we only want to display the first 6 banks; the others can be searched
        numColumns={2}
        contentContainerStyle={{flexGrow: 1}}
        keyExtractor={(item, index) => `list-item-${index}`}
        renderItem={renderItem}
      />
    </TouchableOpacity>
  );
}

const getStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      marginHorizontal: wp('4%'),
    },
    inputStyle: {
      borderBottomWidth: 0.6,
      borderColor: theme.GREEN_MERCURY,
      color: theme.GREEN_MERCURY,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      width: wp('90%'),
      fontSize: FONT_SIZE_EXTRA_SMALL,
    },
    label: {
      fontSize: FONT_SIZE_SMALL_16,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: theme.PRIMARY_TEXT_COLOR,
      lineHeight: 19,
      marginTop: hp('1%'),
    },
    block: {
      backgroundColor: GREY_DARK_EXTRA,
      borderRadius: 14,
      marginVertical: hp('1.5%'),
      borderWidth: 1,
      borderColor: GREY_EXTRA_DARK_1,
      marginHorizontal: wp('3%'),
      justifyContent: 'center',
      width: 155,
    },
    labelText: {
      fontSize: FONT_SIZE_EXTRA_SMALL,
      fontFamily: FONT_FAMILY_NETTO_PRO,
      color: GREY_MEDIUM,
    },
    upperCase: {
      textTransform: 'uppercase',
    },
    bankLogo: {
      height: 115,
      width: 120,
      resizeMode: 'contain',
    },
    bankIdContainer: {
      flex: 1,
      alignItems: 'center',
    },
  });
