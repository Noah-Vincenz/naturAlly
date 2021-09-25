import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, FlatList, Text, View, TouchableOpacity, Image, TextInput, ScrollView, Linking } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_STANDARD_LARGE, FONT_SIZE_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from 'src/util/StorageHelper';
import { base_url, joinPath, getChallengeTypes, initiateTransactionRequest, answerChallenge, triggerPayment } from 'src/util/BanksApiUtils';
import { GREY_LIGHT, BLACK, GREY_MEDIUM, GREY_DARK, GREEN_TARGETS, WHITE, GREEN_SACRAMENTO, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { StackActions } from '@react-navigation/native';
import { getLogoSourcePath } from 'src/util/AccountUtils';
import { RadioButtonWithText } from 'src/model/RadioButtons.js';
import Picker from '@gregfrench/react-native-wheel-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Moment from 'moment';
import { DARK_BACKGROUND, GREY_EXTRA_DARK, WHITE_DARK } from '../../resources/styles/colours';

var PickerItem = Picker.Item;

// for redirect
const useMount = func => useEffect(() => func(), []);
// for redirect also
const useInitialURL = () => {
    const [url, setUrl] = useState(null);
    const [processing, setProcessing] = useState(true);
  
    useMount(() => {
      const getUrlAsync = async () => {
        // Get the deep link used to open the app
        const initialUrl = await Linking.getInitialURL();
        // The setTimeout is just for testing purpose
        setTimeout(() => {
          setUrl(initialUrl);
          setProcessing(false);
        }, 1000);
      };
      getUrlAsync();
    });
    return { url, processing };
};

export function TransferScreen({ route, navigation }) {
    const { url: initialUrl, processing } = useInitialURL();
    const { accountsList, fromAccount, url, toAccount } = route.params;
    const [amount, setAmount] = useState('');
    const [reference, setReference] = useState('');
    const [transferType, setTransferType] = useState('');
    const [transferTypeList, setTransferTypeList] = useState([
        { id: 1, name: "One Off Payment", selected: true },
        { id: 2, name: "Standing Order", selected: false }
    ]);
    const [frequency, setFrequency ] = useState(0); // default is 'Daily'
    const [frequencyList , setFrequencyList ] = useState([
        'Daily', 'Bi-Weekly', 'Weekly', 'Monthly', 'Yearly'
    ]);
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showFrequencyPicker, setShowFrequencyPicker] = useState(false);
  
    const onDateChange = (event, selectedDate) => {
      const currentDate = selectedDate || date;
      setDate(currentDate);
    };

    const updateShowDatePicker = () => {
        setShowDatePicker (showDatePicker ? false : true);
    };

    const updateShowFrequencyPicker = () => {
        setShowFrequencyPicker (showFrequencyPicker ? false : true);
    };
  
    const onRadioBtnClick = (item) => {
        if (item.name != "Standing Order") { // disable standing orders for Banks API
            let updatedState = transferTypeList.map((it) =>
            it.id === item.id
                ? { ...it, selected: true }
                : { ...it, selected: false }
            );
            setTransferTypeList(updatedState);
            setTransferType(item.name);
        }
    };

    const pay = () => {
        getAsyncStorage('userToken')
        .then((userTokenFromStorage) => {
          triggerPayment(userTokenFromStorage, url, toAccount.bezeichnung.trim(), reference, toAccount.iban, 'EUR', amount)
          .then((response) => {
            const location = response.headers.get('Location')
            if (location == null) {
              console.log('Could not create payment URL.')
            } else {
              const redirectURL = location + `&callbackUrl=${initialUrl}`
              Linking.openURL(redirectURL);
            }
          });
        });
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.accountsListContainer}>
                    <View style={styles.accountContainer}>
                        <View style={styles.accountContainerTop}>
                            <Image
                                style={styles.bankLogo}
                                source={getLogoSourcePath(fromAccount.kreditinstitut, false)}
                            />
                            <View style={styles.labelAndBankIdContainer}>
                                <Text style={styles.accountContainerTopText}>{fromAccount.bezeichnung}</Text>
                            </View>
                        </View>
                        <View style={styles.accountContainerMiddle}>
                            <Text style={styles.accountContainerMiddleText}>{fromAccount.kategorie}</Text>
                            <Text style={styles.accountContainerMiddleText}>{fromAccount.saldo} ({fromAccount.waehrung})</Text>
                        </View>
                    </View>
                </View>
                {toAccount == null ? (
                    <TouchableOpacity style={styles.counterPartyContainerTopPrefilled} onPress={() => {
                        navigation.navigate('Choose account', {
                            accountsList: accountsList,
                            fromAccount: fromAccount
                        });
                        }}>
                        <View style={styles.accountContainerTop}>
                            <View style={styles.labelAndBankIdContainer}>
                                <Text style={styles.accountContainerTopText}>To:</Text>
                            </View>
                        </View>
                        <View style={styles.accountContainerMiddle}>
                            <Text style={styles.accountContainerMiddleText}>Choose Account</Text>
                        </View>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity style={styles.counterPartyContainer} onPress={() => { 
                        navigation.navigate('Choose account', {
                            accountsList: accountsList,
                            fromAccount: fromAccount
                        });
                        }}>
                        <View style={styles.counterPartyContainerTop}>
                            <Image
                                style={styles.bankLogo}
                                source={getLogoSourcePath(toAccount.kreditinstitut, false)}
                            />
                            <View style={styles.labelAndBankIdContainer}>
                                <Text style={styles.counterPartyContainerTopText}>{toAccount.bezeichnung}</Text>
                            </View>
                        </View>
                        <View style={styles.counterPartyContainerMiddle}>
                            <Text style={styles.counterPartyContainerMiddleText}>{toAccount.kategorie}</Text>
                            <Text style={styles.counterPartyContainerMiddleText}>{toAccount.saldo} ({toAccount.waehrung})</Text>
                        </View>
                    </TouchableOpacity>
                )}
                <View style={styles.amountContainer}>
                    <Text style={styles.inputViewText}>Amount</Text>
                    <TextInput style={styles.inputViewTextInput}
                        keyboardType = 'numeric'
                        placeholder = '0'
                        placeholderTextColor={GREY_DARK}
                        value={amount}
                        onChangeText={setAmount}
                    />
                </View>
                <View style={styles.amountContainer}>
                    <Text style={styles.inputViewText}>Reference</Text>
                    <TextInput style={styles.inputViewTextInput}
                        placeholder = 'Reference'
                        placeholderTextColor={GREY_DARK}
                        value={reference}
                        onChangeText={setReference}
                    />
                </View>
                <View style={styles.standingOrderContainer}>
                    {transferTypeList.map((item) => (
                        <RadioButtonWithText
                            onPress={() => onRadioBtnClick(item)}
                            selected={item.selected}
                            key={item.id}
                        >
                        {item.name}
                        </RadioButtonWithText>
                    ))}
                    {transferType == 'Standing Order' && (
                        <View>
                            <TouchableOpacity onPress={() => {updateShowFrequencyPicker()}}>
                                <Text style={styles.inputViewText}>Frequency</Text>
                                <Text style={styles.inputViewTextInput}>{frequencyList[frequency]}</Text>
                            </TouchableOpacity>
                            {showFrequencyPicker && (
                                <Picker style={styles.frequencyPicker}
                                    lineColor="#000000" //to set top and bottom line color (Without gradients)
                                    lineGradientColorFrom="#008000" //to set top and bottom starting gradient line color
                                    lineGradientColorTo="#FF5733" //to set top and bottom ending gradient
                                    selectedValue={frequency}
                                    itemStyle={styles.frequencyPickerItem}
                                    onValueChange={(index) => setFrequency(index) }>
                                    {frequencyList.map((value, i) => (
                                        <PickerItem label={value} value={i} key={i}/>
                                    ))}
                                </Picker>
                            )}
                            <TouchableOpacity onPress={() => {updateShowDatePicker()}}>
                                <Text style={styles.inputViewText}>Date of first payment</Text>
                                <Text style={styles.inputViewTextInput}>{Moment(date).format('DD MMM YYYY')}</Text>
                            </TouchableOpacity>
                            {showDatePicker && (
                                <DateTimePicker
                                    testID="dateTimePicker"
                                    value={date}
                                    mode='date'
                                    is24Hour={true}
                                    display="spinner"
                                    onChange={onDateChange}
                                />          
                            )}
                        </View>
                    )}
                </View>
                <TouchableOpacity style={amount > 0 && toAccount != undefined && reference != '' ? styles.doneButtonEnabled : styles.doneButtonDisabled} disabled={amount == 0 || toAccount == undefined || reference == ''} onPress={() => {
                    // Banks API
                    pay()
                    // OpenBankProject API
                    // transfer(fromAccount.bank_id, fromAccount.id, toAccount.bank_id, toAccount.id, amount, fromAccount.balance.currency, reference)
                    // apply timeout to show updated account balances - unless transfer is taking longer than expected
                    // we could add another API call here to check for the status of the transaction request
                    setTimeout(navigation.goBack,
                        250
                    );
                }}>
                    <Text style={amount > 0 && toAccount != undefined && reference != '' ? styles.doneButtonEnabledText : styles.doneButtonDisabledText}>Done</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

function transfer (fromBankId, fromAccountId, toBankId, toAccountId, amount, currency, description) {
    getAsyncStorage('managementToken')
    .then((token) => {
        getChallengeTypes(fromBankId, fromAccountId, token)
        .then((challengeTypes) => {
            const challengeType = challengeTypes[0] // just gets first challenge type from available types
            initiateTransactionRequest(fromBankId, fromAccountId, toBankId, toAccountId, challengeType, token, amount, currency, description) // TODO: can get receiving account label here and change description
            .then((initiateResponse) => {
                if(initiateResponse.code != null && initiateResponse.code == 400 || initiateResponse.code == 404) {
                console.error(initiateResponse)
                }
                else if (initiateResponse.challenges != null) {
                    // answer the challenge
                    const challengeQuery = initiateResponse.challenges[0].id
                    const transactionReqId = initiateResponse.id
        
                    const challengeResponse = answerChallenge(fromBankId, fromAccountId, transactionReqId, challengeQuery) 
                    if("error" in challengeResponse) {
                        console.error(challengeResponse)
                    }
                    console.log(`Transaction status: ${challengeResponse.status}`);
                    console.log(`Transaction created: ${challengeResponse.transaction_ids}`);
                }
                else {
                    // There was no challenge, transaction was created immediately
                    console.log("Transaction was successfully created:")
                    console.log(initiateResponse)
                }
            });
        });
    })
    .catch((error) => console.error(error));
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContainer: {
    },
    accountsListContainer: {
        width: '100%',
    },
    accountContainer: {
        backgroundColor: GREY_EXTRA_DARK,
        alignSelf: 'center',
        width: '97%',
        marginTop: '1%',
        borderRadius: 5
    },
    counterPartyContainerTopPrefilled: {
        backgroundColor: GREY_EXTRA_DARK,
        alignSelf: 'center',
        marginTop: '1%',
        width: '100%',
        borderColor: GREY_DARK,
        borderTopWidth: 0.5,
        borderBottomWidth: 0.5,
    },
    accountContainerTop: {
        flexDirection: 'row',
        padding: '2%',
    },
    bankLogo: {
        flex: 1,
        width: null,
        height: null,
        resizeMode: 'contain',
        marginRight: '1%'
    },
    labelAndBankIdContainer: {
        flex: 10
    },
    accountContainerMiddle: {
        alignItems: 'flex-start',
        padding: '2%',
    },
    accountContainerTopText: {
    },
    accountContainerMiddleText: {
        fontSize: FONT_SIZE_SMALL,
        color: GREY_MEDIUM
    },
    counterPartyContainer: {
        alignSelf: 'center',
        width: '100%',
        backgroundColor: GREY_EXTRA_DARK,
        borderColor: GREY_DARK,
        borderTopWidth: 0.5,
        borderBottomWidth: 0.5,
        marginTop: '1%',
        borderRadius: 5
    },
    counterPartyContainerTop: {
        flexDirection: 'row',
        padding: '2%',
    },
    counterPartyContainerMiddle: {
        alignItems: 'flex-start',
        padding: '2%',
    },
    counterPartyContainerTopText: {
    },
    counterPartyContainerMiddleText: {
        fontSize: FONT_SIZE_SMALL,
        color: GREY_MEDIUM
    },

    amountContainer: {
        paddingVertical: '2%',
        alignSelf: 'center',
        backgroundColor: GREY_EXTRA_DARK,
        alignItems: 'center',
        width: '100%',
        borderColor: GREY_DARK,
        borderTopWidth: 0.5,
        borderBottomWidth: 0.5,
        marginTop: '1%',
    },
    standingOrderContainer: {
        backgroundColor: WHITE,
        alignSelf: 'center',
        width: '100%',
        marginTop: '1%',
        borderColor: GREY_DARK,
        borderTopWidth: 0.5,
        borderBottomWidth: 0.5,
    },
    inputView: {
        paddingTop: '2%',
        alignItems: 'center',
    },
    inputViewText: {
        fontSize: FONT_SIZE_SMALL,
        alignSelf: 'flex-start',
        paddingLeft: '2%',
    },
    inputViewTextInput: {
        width: '100%',
        fontSize: FONT_SIZE_STANDARD_LARGE,
        alignSelf: 'flex-start',
        paddingLeft: '2%',
    },
    frequencyPicker: {
        height: 140,
    },
    frequencyPickerItem: {
        height: '100%',
    },
    doneButtonEnabled: {
        alignSelf: 'center',
        width: '60%',
        padding: '1.5%',
        borderRadius: 10,
        marginVertical: '2%'
    },
    doneButtonDisabled: {
        alignSelf: 'center',
        width: '60%',
        padding: '1.5%',
        backgroundColor: GREY_EXTRA_DARK,
        borderRadius: 10,
        marginVertical: '2%'
    },
    doneButtonEnabledText: {
        textAlign: 'center',
        fontSize: FONT_SIZE_HEADING,
        color: DARK_BACKGROUND
    },
    doneButtonDisabledText: {
        textAlign: 'center',
        fontSize: FONT_SIZE_HEADING
    }
});