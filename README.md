# naturAlly
<p>
  <!-- iOS -->
  <a href="https://itunes.apple.com/app/apple-store/id982107779">
    <img alt="Supports Expo iOS" longdesc="Supports Expo iOS" src="https://img.shields.io/badge/iOS-4630EB.svg?style=flat-square&logo=APPLE&labelColor=999999&logoColor=fff" />
  </a>
  <!-- Android -->
  <a href="https://play.google.com/store/apps/details?id=host.exp.exponent&referrer=blankexample">
    <img alt="Supports Expo Android" longdesc="Supports Expo Android" src="https://img.shields.io/badge/Android-4630EB.svg?style=flat-square&logo=ANDROID&labelColor=A4C639&logoColor=fff" />
  </a>
  <!-- Web -->
  <a href="https://docs.expo.io/workflow/web/">
    <img alt="Supports Expo Web" longdesc="Supports Expo Web" src="https://img.shields.io/badge/web-4630EB.svg?style=flat-square&logo=GOOGLE-CHROME&labelColor=4285F4&logoColor=fff" />
  </a>
</p>

A smart financial advisor leveraging open banking that will allow users to have an overview of as well as interact with their bank accounts from different institutions, insurances, contracts, and capital investments in a single location

Login                      |  View accounts            |  Add account              |  Create counterparty      |  Make payment
:-------------------------:|:-------------------------:|:-------------------------:|:-------------------------:|:-------------------------:
<img src="https://user-images.githubusercontent.com/16804823/112833784-20350200-908f-11eb-91a5-048d9ece5543.png" alt="login" width="210"/>  |  <img src="https://user-images.githubusercontent.com/16804823/112833793-24f9b600-908f-11eb-9ac7-4246a470cc34.png" alt="accounts" width="210"/>  |  <img src="https://user-images.githubusercontent.com/16804823/112833821-2c20c400-908f-11eb-923f-9c9cdfcaeff6.png" alt="addaccount" width="210"/>  |  <img src="https://user-images.githubusercontent.com/16804823/112836097-0c3ecf80-9092-11eb-8276-497acf6e6547.png" alt="pay" width="210"/>  |  <img src="https://user-images.githubusercontent.com/16804823/112833838-2e831e00-908f-11eb-8d44-75faf901cfec.png" alt="pay" width="210"/>

## Pre-requisites

- Homebrew
- Node v14.21.3
- Android emulator or iOS emulator
> **_NOTE:_**  You may run into dependency issues when using an Apple M1 MacBook.

## Initial One Time Setup

- Clone this repository into your local environment using a terminal
- Change directory in the terminal into the root of this project
- Delete the `package-lock.json` and `ios/Podfile.lock` files as well as the `node_modules` directory. This is safe to do and ensures that your local environment is clean
- Execute `sudo gem install cocoapods` (or if you are using an M1 silicon Mac then use homebrew by executing `brew install cocoapods`)
- Then continue with the steps in the following section...

## 🚀 How to use

- Install packages with `yarn install` or `npm install` in the root directory of the project.
- Then to clean the project execute the following
  * Android: `cd android` followed by `./gradlew clean` followed by `./gradlew build` followed by `cd ..`
  * iOS: `cd ios` followed by `pod install` followed by `cd ..`
- Start the local bundler with `yarn start` or `npm start --reset-cache`
- Open a new terminal and run the following to start up the app in an emulator
  * Android: `yarn android` or `npm run android`
  * iOS: `yarn ios` or `npm run ios`

  - If you have native iOS code run `npx pod-install`

## 📝 Notes

- Learn more about [Universal React](https://docs.expo.io/).
- See what API and components are [available in the React runtimes](https://docs.expo.io/versions/latest/).
- Find out more about developing apps and websites: [Guides](https://docs.expo.io/guides/).
- Learn more about [Open Bank Project](https://www.openbankproject.com).
