import {v4 as uuidv4} from 'uuid';
import {loadingFunc} from '../state/auth/action-creator';

export const joinPath = (...paths) => paths.map(it=> it.replace(/^\/|\/$/g, '')).join('/')

export const base_url = 'https://REDACTED_BANKS_HOST' // 'https://test.REDACTED_BANKS_HOST'

// Banks API
// TODO: to be replaced with our own access token endpoints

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
