import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, FlatList, Text, View, TouchableOpacity, TouchableHighlight, Image, TextInput, Button } from 'react-native';
import { Icon } from 'react-native-elements';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../../util/StorageHelper';
import { base_url, joinPath, getChallengeTypes, initiateTransactionRequest, answerChallenge, getCounterParties } from 'src/util/BanksApiUtils';
import { GREY_LIGHT, GREY_MEDIUM, GREY_DARK } from 'resources/styles/colours';
import { StackActions, useNavigation } from '@react-navigation/native';
import { getLogoSourcePath } from 'src/util/AccountUtils';
import { BLACK, GREEN_FOREST, GREEN_HOME_DARK, GREEN_MINT, GREEN_TARGETS, GREEN_SACRAMENTO, WHITE, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import DropDownPicker from 'react-native-dropdown-picker';
import { createCounterParty } from '../../util/BanksApiUtils';
import { GREEN_DARK, GREY_EXTRA_DARK, GREY_EXTRA_DARK_2, NEON_TURQUOISE, WHITE_DARK } from '../../resources/styles/colours';
import { FONT_SIZE_STANDARD_SMALL } from '../../resources/styles/typography';

export function PaySomeoneNewScreen({ route, navigation }) {
    const { fromAccount } = route.params;
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [currency, setCurrency] = useState('EUR');
    const [routingScheme, setRoutingScheme] = useState('IBAN');
    const [routingAddress, setRoutingAddress] = useState('');

    const onCreateButtonPressed = () => {
        navigation.navigate('Make a payment', { 
            screen: 'Make a payment',
            counterParty: {
                name: name, 
                iban: routingAddress
            }
        });
    }

    return (
        <View style={styles.container}>
            <View style={styles.textInputView}>
                <TextInput style={styles.textInput}
                    placeholder="Name"
                    placeholderTextColor={GREY_DARK}
                    value={name}
                    onChangeText={setName}
                />
            </View>
            {/* <View style={styles.textInputView}>
                <TextInput style={styles.textInput}
                    placeholder="Description"
                    value={description}
                    onChangeText={setDescription}
                />
            </View> */}
            <View style={styles.currencyContainer}>
                <Text style={styles.currencyText}>Currency:</Text>
                <DropDownPicker
                    items={[
                        {label: 'EUR - Euro', value: 'EUR', textStyle: styles.itemText},
                        {label: 'CHF - Swiss franc', value: 'CHF', disabled: true, textStyle: styles.itemText},
                        {label: 'GBP - British pound', value: 'GBP', disabled: true, textStyle: styles.itemText},
                    ]}
                    style={styles.currencyDropDownStyle}
                    dropDownStyle={styles.currencyDropDownDropDownStyle}
                    containerStyle={styles.currencyDropDownContainerStyle}
                    itemStyle={styles.dropDownItem}
                    labelStyle={styles.dropDownLabel}
                    defaultValue={'EUR'}
                    onChangeItem={item => setCurrency(item)}
                    selectedLabelStyle={{ color: GREY_DARK, backgroundColor: 'transparent' }}
                    activeLabelStyle={{ color: GREY_DARK }}   
                    arrowColor={NEON_TURQUOISE}
                />
            </View>
            <View style={styles.toggleGroup}>
                <TouchableOpacity style={styles.toggleButtonPressed} onPress={() => { setRoutingScheme('IBAN') }}>
                    <Text style={styles.toggleButtonTextPressed}>IBAN</Text>
                </TouchableOpacity>  
                <TouchableOpacity disabed={true} style={styles.toggleButtonNormal}>
                    <Text style={styles.toggleButtonTextNormal}>Account Number</Text>
                </TouchableOpacity>
                {/* {routingScheme == 'IBAN' ? (
                    <TouchableOpacity style={styles.toggleButtonPressed} onPress={() => { setRoutingScheme('IBAN') }}>
                        <Text style={styles.toggleButtonTextPressed}>IBAN</Text>
                    </TouchableOpacity>   
                ) : (
                    <TouchableOpacity style={styles.toggleButtonNormal} onPress={() => { setRoutingScheme('IBAN') }}>
                        <Text style={styles.toggleButtonTextNormal}>IBAN</Text>
                    </TouchableOpacity>  
                )}   
                {routingScheme == 'Account Number' ? (
                    <TouchableOpacity style={styles.toggleButtonPressed} onPress={() => { setRoutingScheme('Account Number') }}>
                        <Text style={styles.toggleButtonTextPressed}>Account Number</Text>
                    </TouchableOpacity>   
                ) : (
                    <TouchableOpacity style={styles.toggleButtonNormal} onPress={() => { setRoutingScheme('Account Number') }}>
                        <Text style={styles.toggleButtonTextNormal}>Account Number</Text>
                    </TouchableOpacity>  
                )}           */}
            </View>
            <View style={styles.textInputView}>
                <TextInput style={styles.textInput}
                    placeholder={routingScheme}
                    placeholderTextColor={GREY_DARK}
                    value={routingAddress}
                    onChangeText={setRoutingAddress}
                    autoCapitalize='characters'
                />
            </View>
            <TouchableOpacity 
                style={name != '' && routingAddress != '' ? styles.createButtonEnabled : styles.createButtonDisabled} 
                disabled={name == '' || routingAddress == ''} 
                onPress={onCreateButtonPressed}>
                <Text style={name != '' && routingAddress != '' ? styles.createButtonEnabledText : styles.createButtonDisabledText}>Create</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: '2%'
    },
    textInputView: {
        borderRadius: 5,
        width: '95%',
        backgroundColor: GREY_EXTRA_DARK,
        height: 50,
        marginBottom: '2%',
        justifyContent: "center",
        padding: '2%'
    },
    textInput: {
    },
    currencyContainer: {
        height: 70,
        width: '95%',
        marginBottom: '2%',
        zIndex: 1,
    },
    currencyText: {
        fontSize: FONT_SIZE_SMALL,
        color: GREY_LIGHT,
    },
    currencyDropDownStyle: {
        backgroundColor: GREY_EXTRA_DARK,
        borderWidth: 0
    },
    currencyDropDownDropDownStyle: {
        backgroundColor: GREY_MEDIUM,
        borderWidth: 0
    },
    currencyDropDownContainerStyle: {
        height: 50,
        // backgroundColor: 'transparent',
        color: GREY_MEDIUM,
        borderWidth: 0
    },
    dropDownItem: {
        justifyContent: 'flex-start',
        backgroundColor: GREY_MEDIUM,
        color: GREY_DARK
    },
    dropDownLabel: {
        fontSize: FONT_SIZE_STANDARD_SMALL,
        backgroundColor: GREY_MEDIUM,
        color: GREY_DARK,
    },
    toggleGroup: {
        backgroundColor: GREY_MEDIUM,
        borderRadius: 15,
        height: 30,
        flexDirection: 'row',
        width: '95%',
        marginBottom: '2%',
    },
    toggleButtonNormal: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'transparent'
    },
    toggleButtonPressed: {
        flex: 1,
        borderColor: GREY_DARK,
        borderRadius: 15,
        borderWidth: 1,
        justifyContent: 'center',
    },
    toggleButtonTextNormal: {
        alignSelf: 'center',
        fontSize: FONT_SIZE_SMALL,
        color: GREY_EXTRA_DARK
    },
    toggleButtonTextPressed: {
        alignSelf: 'center',
        fontSize: FONT_SIZE_SMALL,
        color: GREY_EXTRA_DARK
    },
    createButtonEnabled: {
        alignSelf: 'center',
        width: '85%',
        padding: '1.5%',
        borderRadius: 20,
        marginVertical: '1%'
    },
    createButtonDisabled: {
        alignSelf: 'center',
        width: '85%',
        padding: '1.5%',
        backgroundColor: GREY_EXTRA_DARK,
        borderRadius: 20,
        marginVertical: '1%'
    },
    createButtonDisabledText: {
        color: WHITE_DARK,
        textAlign: 'center',
        fontSize: FONT_SIZE_HEADING
    },
    createButtonEnabledText: {
        color: GREY_EXTRA_DARK,
        textAlign: 'center',
        fontSize: FONT_SIZE_HEADING
    }
});