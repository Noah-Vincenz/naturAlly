import {useDispatch} from 'react-redux';
import {
  changeColor,
  switchTheme,
  tokenget,
} from '../../src/main/state/theme/action-creator';
import {DarkTheme} from '../../src/main/util/theme/Themes';

it('should switchTheme action defined', () => {
  const result = switchTheme(DarkTheme);
  expect(result).toBeDefined();
});

it('should changeColor action', () => {
  const dispatch = jest.fn();
  const result = dispatch(changeColor('#fff'));
  expect(result).toBeFalsy();
});

it('should tokenget action', () => {
  const dispatch = jest.fn();
  const result = dispatch(tokenget(''));
  expect(result).toBeFalsy();
});
