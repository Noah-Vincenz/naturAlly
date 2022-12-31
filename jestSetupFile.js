jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

module.exports = {
    preset: '@testing-library/react-native',
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
    setupFilesAfterEnv: ['./jest-setup.js'],
  };
