import 'react-native-gesture-handler/jestSetup';
import {fireEvent, render} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import Inputfield from '../../src/main/scenes/components/Inputfield/index';

test('test Input Field Component', () => {
  const onChangeMock = jest.fn();
  const onIconMock = jest.fn();

  const {getByText, getByTestId} = render(
    <Provider store={store}>
      <Inputfield
        style={{}}
        placeholderTextColor={'#ffffff'}
        placeholder={'Enter Input'}
        value={'Enter Input'}
        onChangeText={onChangeMock}
        labelText={'Enter Input'}
        activeIcon={''}
        inActiveIcon={''}
        secureTextEntry={false}
        onIconPress={onIconMock}
        onFocusdata={''}
        borderColorProp={'#ffffff'}
        autoCapitalize={false}
        imageStyle={{}}
        isPhoneInput={false}
        isFocused={false}
        isValueLengthFour={false}
        keyboardType={'numeric'}
      />
    </Provider>,
  );

  const userTextInput = getByTestId('InputFieldComponent');
  fireEvent.changeText(userTextInput, 'Enter Input');
  const user = getByText('Enter Input');
  expect(user).toBeTruthy();
});
