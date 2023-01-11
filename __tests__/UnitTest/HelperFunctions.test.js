import {
  formatAmount,
  parseFloatNumber,
} from '../../src/main/util/HelperFunctions';

it('should check amount format', () => {
  const result = formatAmount(1000);
  expect(result).toBe('1,000');
});

it('should check amount', () => {
  const result = parseFloatNumber('1000', 2);
  expect(result).toBe(10);
});

it('should check amount not be', () => {
  const result = parseFloatNumber('', 2);
  expect(result).toBeFalsy();
});
