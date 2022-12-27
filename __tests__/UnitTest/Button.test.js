import 'react-native-gesture-handler/jestSetup';
import {fireEvent, render} from '@testing-library/react-native';
import Button from '../../src/main/scenes/components/Button';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';

jest.mock('react-i18next', () => ({
  useTranslation: () => {
    return {
      t: str => str,
      i18n: {
        changeLanguage: () => new Promise(() => {}),
      },
    };
  },
}));

test('test Button Component', () => {
  const onPressMock = jest.fn();

  const {getByText, getByTestId} = render(
    <Provider store={store}>
      <Button
        backgroundColor={'#ffffff'}
        onPressData={onPressMock}
        btnTitle={'Button Children'}
        btnTextColor={'#ffffff'}
        fontSize={16}
        fontFamily={'nettoPro'}
        borderWidth={12}
        borderColor={'#ffffff'}
        showIcon={false}
      />
    </Provider>,
  );

  fireEvent.press(getByText('Button Children'));
  expect(onPressMock).toHaveBeenCalled();
  expect(onPressMock.mock.calls.length).toBe(1);
  fireEvent.press(getByTestId('ButtonComponent'));
  expect(onPressMock).toHaveBeenCalled();
  expect(onPressMock.mock.calls.length).toBe(2);
});
