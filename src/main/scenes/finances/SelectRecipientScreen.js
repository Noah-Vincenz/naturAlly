import React, { useEffect, useState, useReducer } from 'react';
import { ActivityIndicator, StyleSheet, FlatList, Text, View, TouchableOpacity, Image, Button } from 'react-native';
import { FONT_WEIGHT_BOLD, FONT_SIZE_HEADING, FONT_WEIGHT_REGULAR, FONT_SIZE_STANDARD, FONT_SIZE_SMALL } from 'resources/styles/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAsyncStorage } from '../../util/StorageHelper';
import { queryTurnovers, base_url, joinPath, getChallengeTypes, initiateTransactionRequest, answerChallenge, getCounterParties, getAccountByRouting } from '../../util/BanksApiUtils';
import { GREY_LIGHT, GREY_MEDIUM, GREY_DARK, WHITE, GREY_EXTRA_LIGHT } from 'resources/styles/colours';
import { StackActions } from '@react-navigation/native';
import { getLogoSourcePath } from 'src/util/AccountUtils';
import { Icon } from 'react-native-elements';
import { selectRecipientReducer, initialState } from 'src/scenes/finances/reducers/SelectRecipientReducer.js';

export function SelectRecipientScreen({ route, navigation }) {
    const { fromAccount, counterParty } = route.params;
    const [state, dispatch] = useReducer(selectRecipientReducer, initialState);
    const [counterParties, setCounterParties] = useState([]);
    const [isLoading, setLoading] = useState(true);

    const retrieveCounterParties = () => {
        // call getTransactions and then insert each transaction into map counterparty->count
        // sort this by decreasing count so that most used counter party is displayed at top
        getAsyncStorage('userToken')
        .then((userAccess) => {
            let counterPartiesMap = new Map()
            queryTurnovers(fromAccount.bankAccessId, fromAccount.id, userAccess)
            .then((transactionsReturned) => {
                transactionsReturned.forEach(tx => {
                    if (counterPartiesMap.has(tx.gegenkontoIban)) {
                        const mapEntry = counterPartiesMap.get(tx.gegenkontoIban)
                        counterPartiesMap.set(tx.gegenkontoIban, 
                            {
                                bic: mapEntry.bic,
                                iban: mapEntry.iban,
                                name: mapEntry.name,
                                count: mapEntry.count + 1
                            }
                        )
                    } else {
                        counterPartiesMap.set(tx.gegenkontoIban, 
                            {
                                bic: tx.gegenkontoBic,
                                iban: tx.gegenkontoIban,
                                name: tx.gegenkontoInhaber,
                                count: 1  
                            }
                        )
                    }
                });
                setCounterParties(Array.from(counterPartiesMap.values()).sort(compare));
                setLoading(false);
            });
        });
    }

    useEffect(() => {
        retrieveCounterParties()
    }, [navigation]);

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.paySomeoneNewContainer} onPress={() => { 
                navigation.navigate('Pay someone new', {
                    fromAccount: fromAccount
                });
            }}>
                <Text style={styles.paySomeoneNewText}>Add new recipient</Text>
                <View style={styles.paySomeoneNewIcon}>
                    <Icon
                    name='chevron-right'
                    color={GREY_DARK}
                    size={35}
                    />
                </View>
            </TouchableOpacity>
            {isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
                <FlatList 
                    style={styles.counterPartiesContainer}
                    data={counterParties}
                    keyExtractor={(item, index) => `list-item-${index}`}
                    renderItem={({item}) => 
                        <TouchableOpacity style={styles.counterPartyContainer} onPress={() => {
                            navigation.navigate('Make a payment', { 
                                screen: 'Make a payment', // this needs to be specifically stated to allow passing of params into nested navigator
                                counterParty: item,
                                params: {
                                    fromAccount: fromAccount
                                }
                            });
                            }}>
                            <View style={styles.counterPartyContainerTop}>
                                <Text style={styles.counterPartyContainerTopText}>{item.name}</Text>
                            </View>
                            <View style={styles.counterPartyContainerMiddle}>
                                <Text style={styles.counterPartyContainerMiddleText}>{item.iban}</Text>
                                <Text style={styles.counterPartyContainerMiddleText}>{item.bic}</Text>
                            </View>
                        </TouchableOpacity>
                    }
                />
            )}
        </View>
    );
};

function compare(a, b) {
    if (a.count > b.count){
      return -1;
    }
    return 1;
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: GREY_EXTRA_LIGHT,
        flex: 1,
        alignItems: 'center',
    },
    activityIndicator: {
        marginTop: '5%'
    },
    paySomeoneNewContainer: {
        backgroundColor: WHITE,
        alignSelf: 'center',
        width: '99.5%',
        margin: '0.5%',
        borderColor: GREY_MEDIUM,
        borderWidth: 1,
        borderTopWidth: 1.5,
        paddingVertical: '4%',
        paddingLeft: '2%',
        flexDirection: 'row'
    },
    paySomeoneNewText: {
        color: GREY_DARK
    },
    paySomeoneNewIcon: {
        alignSelf: 'center',
        position: 'absolute',
        right: 0
    },
    counterPartiesContainer: {
        width: '99.5%',
    },
    counterPartyContainer: {
        alignSelf: 'center',
        width: '100%',
        marginVertical: '0.5%',
        borderColor: GREY_MEDIUM,
        borderWidth: 1,
        borderTopWidth: 1.5,
    },
    counterPartyContainerTop: {
        flexDirection: 'row',
        backgroundColor: WHITE,
        padding: '2%',
    },
    counterPartyContainerMiddle: {
        backgroundColor: WHITE,
        alignItems: 'flex-start',
        padding: '1%',
    },
    counterPartyContainerTopText: {
        color: GREY_DARK
    },
    counterPartyContainerMiddleText: {
        fontSize: FONT_SIZE_SMALL,
        color: GREY_DARK
    }
});