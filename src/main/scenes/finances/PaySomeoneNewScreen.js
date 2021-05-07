import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, FlatList, Text, View, TouchableOpacity, TouchableHighlight, Image, TextInput, Button } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../../util/StorageHelper';
import { base_url, joinPath, getChallengeTypes, initiateTransactionRequest, answerChallenge, getCounterParties } from 'src/util/BanksApiUtils';
import { GREY_LIGHT, GREY_MEDIUM, GREY_DARK } from 'resources/styles/colours';
import { StackActions, useNavigation } from '@react-navigation/native';
import { getLogoSourcePath } from 'src/util/AccountUtils';
import { BLACK, GREEN_FOREST, GREEN_KELLY, GREEN_MINT, GREEN_TARGETS, GREEN_SACRAMENTO, WHITE, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import DropDownPicker from 'react-native-dropdown-picker';
import { createCounterParty } from '../../util/BanksApiUtils';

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
                    defaultValue={'EUR'}
                    containerStyle={styles.currencyDropDown}
                    itemStyle={styles.dropDownItem}
                    labelStyle={styles.dropDownLabel}
                    onChangeItem={item => setCurrency(item)}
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
                    value={routingAddress}
                    onChangeText={setRoutingAddress}
                    autoCapitalize='characters'
                />
            </View>
            <TouchableOpacity 
                style={name != '' && routingAddress != '' ? styles.createButtonEnabled
                    : styles.createButtonDisabled} 
                disabled={name == '' || routingAddress == ''} 
                onPress={onCreateButtonPressed}>
                <Text style={styles.createButtonText}>Create</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: GREY_EXTRA_LIGHT,
        flex: 1,
        alignItems: 'center',
        paddingTop: '2%'
    },
    textInputView: {
        borderRadius: 5,
        width: '95%',
        backgroundColor: WHITE,
        height: 50,
        marginBottom: '2%',
        justifyContent: "center",
        padding: '2%'
    },
    textInput: {
        color: GREY_DARK,
    },
    currencyContainer: {
        height: 70,
        width: '95%',
        marginBottom: '2%',
        zIndex: 1
    },
    currencyText: {
        fontSize: FONT_SIZE_SMALL,
        color: GREY_DARK
    },
    currencyDropDown: {
        height: 50,
    },
    dropDownItem: {
        justifyContent: 'flex-start',
    },
    dropDownLabel: {
        fontSize: FONT_SIZE_SMALL,
        color: GREY_DARK
    },
    toggleGroup: {
        backgroundColor: WHITE,
        borderColor: GREEN_SACRAMENTO,
        borderRadius: 15,
        borderWidth: 0.5,
        height: 30,
        flexDirection: 'row',
        width: '95%',
        marginBottom: '2%',
    },
    toggleButtonNormal: {
        flex: 1,
        justifyContent: 'center',
    },
    toggleButtonPressed: {
        flex: 1,
        backgroundColor: GREEN_TARGETS,
        borderColor: GREEN_SACRAMENTO,
        borderRadius: 15,
        borderWidth: 1,
        justifyContent: 'center',
    },
    toggleButtonTextNormal: {
        alignSelf: 'center',
        fontSize: FONT_SIZE_SMALL,
        color: GREY_DARK
    },
    toggleButtonTextPressed: {
        alignSelf: 'center',
        fontSize: FONT_SIZE_SMALL,
        color: WHITE
    },
    createButtonEnabled: {
        alignSelf: 'center',
        width: '85%',
        padding: '1.5%',
        backgroundColor: GREEN_TARGETS,
        borderRadius: 20,
        marginVertical: '1%'
    },
    createButtonDisabled: {
        alignSelf: 'center',
        width: '85%',
        padding: '1.5%',
        backgroundColor: GREY_LIGHT,
        borderRadius: 20,
        marginVertical: '1%'
    },
    createButtonText: {
        color: WHITE,
        textAlign: 'center',
        fontSize: FONT_SIZE_HEADING
    }
});