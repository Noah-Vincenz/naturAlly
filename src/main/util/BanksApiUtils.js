import {v4 as uuidv4} from 'uuid';
import {loadingFunc} from '../state/auth/action-creator';

export const joinPath = (...paths) => paths.map(it=> it.replace(/^\/|\/$/g, '')).join('/')

export const base_url = 'https://REDACTED_BANKS_HOST' // 'https://test.REDACTED_BANKS_HOST'

// Banks API

export const createManagementAccessToken = async (consumerKey) => {
    try {
        let response = await fetch(joinPath(base_url, '/auth/oauth2/token'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': `Basic ${consumerKey}`
            },
            body:
                'grant_type=client_credentials'
        });
        let json = await response.json();
        return json;
    } catch (error) {
        console.error('Error occurred when sending access token request');
        throw error;
    }
}

export const createUserAccessToken = async (username, password, consumerKey, dispatch) => {
    dispatch(loadingFunc())
    // dispatch({ type: 'LOADING' });
    try {
        let response = await fetch(joinPath(base_url, '/auth/oauth2/token'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': `Basic ${consumerKey}`
            },
            body:
                `grant_type=password&username=${username}&password=${password}`
        });
        let json = await response.json();
        return json;
    } catch (error) {
        console.error('User access token could not be created.');
    }
}

export const createUser = async (managementAccess, usernameIn, passwordIn) => {
    try {
        let response = await fetch(joinPath(base_url, `/auth/mgmt/v1/tenants/${managementAccess.tenant}/users`), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${managementAccess.access_token}`
            },
            body: JSON.stringify({
                username: usernameIn,
                password: passwordIn
            })
        });
        let json = await response.json();
        return json;
    } catch (error) {
        console.error('Error occurred when trying to send user creation request');
        throw error;
    }
}

export const getBankAccesses = async (userAccess) => {
    try {
        let response = await fetch(joinPath(base_url, `/customer/v2/bankzugaenge`), {
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${userAccess.access_token}`
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Error occurred when trying to send GET bank accesses request');
        throw error;
    }
}

export const deleteAllBankAccesses = async (userAccess) => {
    try {
        return await fetch(joinPath(base_url, `/customer/v2/bankzugaenge`), {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${userAccess.access_token}`
            },
        });
    } catch (error) {
        console.error('Error occurred when trying to send DELETE bank accesses request');
        throw error;
    }
}

export const createBankAccess = async (userAccess) => {
    var obj = {};
    obj[uuidv4()] = {}; // create new random uuid
    try {
        return await fetch(joinPath(base_url, `/customer/v2/bankzugaenge`), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userAccess.access_token}`
            },
            body: JSON.stringify(obj),
            refresh: true
            // maxTransactions: 'all'
        });
    } catch (error) {
        console.error('Error occurred when trying to send POST bank accesses request');
        throw error;
    }
}

export const renewUserConsent = async (userAccess, href) => {
    try {
        return await fetch(joinPath(href), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userAccess.access_token}`
            },
        });
    } catch (error) {
        console.error('Error occurred when trying to send renew user consent request');
        throw error;
    }
}

export const getProviders = async (userAccess) => {
    try {
        let response = await fetch(joinPath(base_url, '/providers/v2'), {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userAccess.access_token}`
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Error occurred when trying to send GET providers request');
        throw error;
    }
}

export const queryTurnovers = async (bankAccessId, id, userAccess) => {
    try {
        // use ?tag=categories if this is returning too much info
        let response = await fetch(joinPath(base_url, `/customer/v2/bankzugaenge/${bankAccessId}/${id}/kontoumsaetze?tag=true`), {
            headers: {
                'Authorization': `Bearer ${userAccess.access_token}`
            }
            // from: isoDateTime need to add this param to allow retrieval of turnovers > 90 days (if we use maxTransactions above)
        });
        return await response.json();
    } catch (error) {
        console.error('Error occurred when trying to send GET turnovers request');
        throw error;
    }
}

export const queryCategorisedTurnovers = async (bankAccessId, id, userAccess) => {
    return new Promise(resolve => {
        fetch(joinPath(base_url, `/customer/v2/bankzugaenge/${bankAccessId}/${id}/kontoumsaetze?tag=true`), {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${userAccess.access_token}`
            // from: isoDateTime need to add this param to allow retrieval of turnovers > 90 days (if we use maxTransactions above)
          },
        })
        .then((response) => response.json())
        .then((json) => resolve(json.map((transaction) => {
            return {
                category: transaction.tags[0]['tagTreeItem']['displayName'],
                betrag: transaction.betrag
            }
        })))
        .catch((error) => {
            console.error('Error occurred when trying to send categorised turnovers request');
            throw error;
        });
    });
}


export const refreshBankAccess = async (userAccess, bankAccessId) => {
    var obj = {};
    obj[bankAccessId] = {};
    try {
        return await fetch(joinPath(base_url, `/customer/v2/bankzugaenge?refresh=true`), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userAccess.access_token}`
            },
            body: JSON.stringify(obj)
        });
    } catch (error) {
        console.error('Error occurred when trying to send refresh bank access request');
        throw error;
    }
}

export const triggerPayment = async (userAccess, url, recipient, reference, iban, currency, amount) => {
    var obj = {};
    // pre-filling info from my UI
    obj["empfaenger"] = recipient
    obj["verwendungszweck"] = reference
    obj["iban"] = iban
    // obj["bic"] = "NTSBDEB1XXX" -- not needed?
    obj["waehrung"] = currency
    obj["betrag"] = amount
    // obj["ausfuehrungsdatum"] = "2021-05-04" -- not needed?
    try {
        let response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userAccess.access_token}`
            },
            body: JSON.stringify(obj),
        });
        return response;
    } catch (error) {
        console.error('Error occurred when trying to send POST trigger payment request');
        throw error;
    }
}

export const getBankProduct = async (userAccess, accessId, productId) => {
    try {
        let response = await fetch(joinPath(base_url, `/customer/v2/bankzugaenge/${accessId}/${productId}`), {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userAccess.access_token}`
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Error occurred when trying to send GET bank product request');
        throw error;
    }
}

export const getPortfolioPositions = async (userAccess, bankAccessId, id) => {
    try {
        let response = await fetch(joinPath(base_url, `/customer/v2/bankzugaenge/${bankAccessId}/${id}/depotpositionen`), {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${userAccess.access_token}`
          },
        });
        return await response.json();
    } catch (error) {
        console.error('Error occurred when trying to send GET portfolio positions request');
        throw error;
    }
}

// OpenBankProject API

export const login = async (username, password, consumerKey) => {
    try {
        let response = await fetch(joinPath(base_url, '/my/logins/direct'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `DirectLogin username="${username}",password="${password}",consumer_key="${consumerKey}"`
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Error occurred when trying to send POST login request');
        throw error;
    }
}

export const getBankIdsAndAccountIdsAndAccountTypesAndRoutings = async (token) => {
    try {
      let response = await fetch(joinPath(base_url, `/obp/v4.0.0/my/accounts`), {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `DirectLogin token="${token}"`
        },
      })
      let json = await response.json();
      const bankIds = json.accounts.map(x => x.bank_id) // return array of account ids
      const accountIds = json.accounts.map(x => x.id) // return array of account ids
      const accountTypes = json.accounts.map(x => x.account_type) // return array of account types
      const accountRoutings = json.accounts.map(x => x.account_routings) // return array of account types
      return {bankIds, accountIds, accountTypes, accountRoutings};
    } catch(error) {
        console.error('Error occurred when trying to send GET bank ids and account ids and account types and routings request');
        throw error;
    }
}

/**
 * This function gets an account with given bank id and account id.
 * It adds the retrieved account to a given listOfAccounts `Array`. This function returns a Promise,
 * because where it is used we want to wait for all promises to have been collected, ie. the listOfAccounts `Array`
 * to be populated. Using promises here allows us to run multiple calls of this asynchronous function in parallel.
 * @param {string} bankId
 * @param {string} accountId
 * @param {Array} listOfAccounts
 * @param {string} token
 */
export function getAccount(bankId, accountId, accountType, accountRoutings, token) {
    return new Promise(resolve => {
      fetch(joinPath(base_url, `/obp/v4.0.0/my/banks/${bankId}/accounts/${accountId}/account`), {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `DirectLogin token="${token}"`
        },
      })
      .then((response) => response.json())
      .then((json) => {
        json['account_type'] = accountType;
        json['account_routings'] = accountRoutings;
        resolve(json);
      })
      .catch((error) => {
          console.error('Error occurred when trying to send GET account request');
          throw error;
      });
    });
}

export const getCounterParties = async (bankId, accountId, token) => {
    try {
        let response = await fetch(joinPath(base_url, `/obp/v4.0.0/banks/${bankId}/accounts/${accountId}/owner/counterparties`), {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `DirectLogin token="${token}"`
            }
        });
        let json = await response.json();
        return json.counterparties;
    } catch (error) {
        console.error('Error occurred when trying to send GET counterparties request');
        throw error;
    }
}

export const answerChallenge = async (bankId, accountId, transactionReqId, challengeQuery) => {
    try {
        let response = await fetch(joinPath(base_url, `/obp/v4.0.0/banks/${bankId}/accounts/${accountId}/owner/transaction-request-types/sandbox/transaction-requests/${transactionReqId}/challenge`), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `DirectLogin token="${token}"`
            },
            body: JSON.stringify({
                id: challengeQuery,
                answer: 123456
            })
        });
        return await response.json();
    }
    catch (error) {
        console.error('Error occurred when trying to send POST challenge request');
        throw error;
    }
}

export const getChallengeTypes = async (bankId, accountId, token) => {
    try {
        let response = await fetch(joinPath(base_url, `/obp/v4.0.0/banks/${bankId}/accounts/${accountId}/owner/transaction-request-types`), {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `DirectLogin token="${token}"`
            }
        });
        let json = await response.json();
        const challengeTypes = []
        json.transaction_request_types.forEach(function (type, index) {
            challengeTypes.push(type.value)
        });
        return challengeTypes;
    } catch (error) {
        console.error('Error occurred when trying to send GET challenge types request');
        throw error;
    }
}

export const initiateTransactionRequest = async (senderBankId, senderAccountId, recipientBankId, recipientAccountId, challengeType, token, amountIn, currencyIn, descriptionIn) => {
    try {
        let response = await fetch(joinPath(base_url, `/obp/v4.0.0/banks/${senderBankId}/accounts/${senderAccountId}/owner/transaction-request-types/${challengeType}/transaction-requests`), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `DirectLogin token="${token}"`
            },
            body: JSON.stringify({
                to: {
                    account_id: recipientAccountId,
                    bank_id: recipientBankId
                },
                value: {
                    currency: currencyIn,
                    amount: amountIn
                },
                description: descriptionIn, // maybe add description in here or receiving bank label; need to check whether receiving money (get sender details) or sending money (get recipient details)
                challenge_type: challengeType
            })
        });
        return await response.json()
    } catch(error) {
        console.error('Error occurred when trying to send POST transaction request');
        throw error;
    }
}

export const initiateCounterPartyTransactionRequest = async (senderBankId, senderAccountId, counterPartyId, challengeType, token, currencyIn, descriptionIn, amountIn) => {
    try {
        let response = await fetch(joinPath(base_url, `/obp/v4.0.0/banks/${senderBankId}/accounts/${senderAccountId}/owner/transaction-request-types/${challengeType}/transaction-requests`), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `DirectLogin token="${token}"`
            },
            body: JSON.stringify({
                to: {
                    counterparty_id: counterPartyId
                },
                value: {
                    currency: currencyIn,
                    amount: amountIn
                },
                description: descriptionIn,
                // challenge_type: challengeType,
                charge_policy: 'SHARED'
            })
        });
        return await response.json()
    } catch(error) {
        console.error('Error occurred when trying to send POST counterparty transaction request');
        throw error;
    }
}

export const createCounterParty = async (senderBankId, senderAccountId, counterpartyName, counterpartyDescription, counterpartyCurrency, counterpartyRoutingScheme, counterpartyRoutingAddress, bankId, token) => {
    try {
        let response = await fetch(joinPath(base_url, `/obp/v4.0.0/banks/${senderBankId}/accounts/${senderAccountId}/firehose/counterparties`), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `DirectLogin token="${token}"`
            },
            body: JSON.stringify({
                name: counterpartyName,
                description: counterpartyDescription,
                currency: counterpartyCurrency,
                other_account_routing_scheme: counterpartyRoutingScheme,
                other_account_routing_address: counterpartyRoutingAddress,
                other_account_secondary_routing_scheme: '',
                other_account_secondary_routing_address: '',
                other_bank_routing_scheme: 'OBP',
                other_bank_routing_address: bankId,
                other_branch_routing_scheme: 'OBP',
                other_branch_routing_address: '',
                is_beneficiary: true,
            })
        });
        return await response.json()
    } catch(error) {
        console.error('Error occurred when trying to send POST create counterparty request');
        throw error;
    }
}

export const getBanks = async (token) => {
    try {
        let response = await fetch(joinPath(base_url, `/obp/v4.0.0/banks`), {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `DirectLogin token="${token}"`
            }
        });
        let json = await response.json();
        return json.banks
    } catch(error) {
        console.error('Error occurred when trying to send GET banks request');
        throw error;
    }
}

export const getTransactions = async (bankId, accountId, token) => {
    try {
        let response = await fetch(joinPath(base_url, `/obp/v4.0.0/banks/${bankId}/accounts/${accountId}/owner/transactions`), {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `DirectLogin token="${token}"`
            }
        });
        let json = await response.json();
        return json.transactions
    } catch(error) {
        console.error('Error occurred when trying to send GET transactions request');
        throw error;
    }
}

function getCurrentDateTime() {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Europe/Berlin' };
    const currentDtStr = new Date().toLocaleString('de-DE', options);
    const arr = currentDtStr.split(', ');
    const dArr = arr[0].split('.');
    const day = dArr[0];
    const month = dArr[1] - 1;
    const year = dArr[2];
    const tArr = arr[1].split(':');
    const hour = tArr[0];
    const minute = tArr[1];
    const second = tArr[2];
    return new Date(year, month, day, hour, minute, second);
  }
