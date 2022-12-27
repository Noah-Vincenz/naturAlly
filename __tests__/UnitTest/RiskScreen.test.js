import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';
import axios from 'axios';
import {baseurl} from '../../src/main/config/authConfig';
import {
  fireEvent,
  render,
  screen,
  toHaveProp,
} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from '../../src/main/store';
import {RiskScreen} from '../../src/main/scenes/risk/RiskScreen';

const getTestData = () => {
  const mock = jest.fn();
  const mockedParams = {
    route: {params: {timeHorizonScore: ''}},
    navigation: '',
  };
  return ({getByText, getByTestId} = render(
    <Provider store={store}>
      <RiskScreen {...mockedParams}/>
    </Provider>,
  ));
};

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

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

describe('Test Risk Screen', () => {
  it('test screen Component', () => {
    const testIdName = '@RiskScreen';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName);
    expect(foundScreen).toBeTruthy();
  });

  it('test screen title name should be Risk', () => {
    const testIdName = '@RiskId';
    const testId = getTestData();
    const foundScreen = testId.getByTestId(testIdName).children[0]
    expect(foundScreen.props.titleName).toBe('Risk');
  });

  it('test risk sub text', () => {
    const testId = getTestData();
    const text = testId.getByText('ImpactScreen.venusSubText');
    expect(text).toBeTruthy();
  });

  it('test image source', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Image');
    expect(element).toHaveProp(
      'source',
      require('../../resources/img/image_yellow_bg_border.png'),
    );
  });

//   it('test background image source', () => {
//     const testId = getTestData();
//     const element = testId.getByTestId('@ImageBG');
//     expect(element).toHaveProp(
//       'source',
//       require('../../resources/img/square.png'),
//     );
//   });

  it('test Button should visible', () => {
    const testId = getTestData();
    const element = testId.getByTestId('@Button');
    expect(element).toBeVisible();
  });
});
