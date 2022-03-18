import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, FlatList, Text, View, TouchableOpacity, Image } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../../util/StorageHelper';
import { base_url, joinPath, getChallengeTypes, initiateTransactionRequest, answerChallenge } from '../../util/BanksApiUtils';
import { GREY_LIGHT, GREY_MEDIUM, GREY_DARK, WHITE, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { StackActions } from '@react-navigation/native';
import { getLogoSourcePath } from 'src/util/AccountUtils';
import { GREY_EXTRA_DARK } from '../../resources/styles/colours';

export function ChooseAccountScreen({ route, navigation }) {
    const { accountsList, fromAccount } = route.params;

    return (
        <View style={styles.container}>
            <FlatList 
                style={styles.accountsListContainer}
                data={accountsList.filter(item => item.id != fromAccount.id)}
                keyExtractor={(item, index) => `list-item-${index}`}
                renderItem={({item}) => 
                    <TouchableOpacity style={styles.accountContainer} onPress={() => { 
                        navigation.navigate('Transfer between accounts', {
                            accountsList: accountsList,
                            fromAccount: fromAccount,
                            toAccount: item
                        });
                    }}>
                        <View style={styles.accountContainerTop}>
                            <Image
                                style={styles.bankLogo}
                                source={getLogoSourcePath(item.kreditinstitut, false)}
                            />
                            <View style={styles.labelAndBankIdContainer}>
                                <Text style={styles.accountContainerTopText}>{item.bezeichnung.trim()}</Text>
                            </View>
                        </View>
                        <View style={styles.accountContainerMiddle}>
                            <Text style={styles.accountContainerMiddleText}>{item.kategorie}</Text>
                            <Text style={styles.accountContainerMiddleText}>{item.saldo} ({item.waehrung})</Text>
                        </View>
                    </TouchableOpacity>
                }
            /> 
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
    accountsListContainer: {
        width: '100%',
    },
    accountContainer: {
        alignSelf: 'center',
        width: '97%',
        marginVertical: '0.5%',
        backgroundColor: GREY_EXTRA_DARK
    },
    accountContainerTop: {
        flexDirection: 'row',
        padding: '2%',
    },
    bankLogo: {
        flex: 1,
        width: null,
        height: null,
        resizeMode: 'contain'
    },
    labelAndBankIdContainer: {
        flex: 10
    },
    accountContainerMiddle: {
        alignItems: 'flex-start',
        padding: '1%',
    },
    accountContainerTopText: {
    },
    accountContainerMiddleText: {
        fontSize: FONT_SIZE_SMALL,
        color: GREY_MEDIUM
    }
});