// import '@testing-library/jest-native/extend-expect';
// const matchers = require('jest-extended');
// expect.extend(matchers);

// afterEach(() => {
//   jest.useRealTimers();
// });
/* eslint-disable no-undef, import/no-extraneous-dependencies */

// Import Jest Native matchers
import '@testing-library/jest-native/extend-expect';

// Silence the warning: Animated: `useNativeDriver` is not supported because the native animated module is missing
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
