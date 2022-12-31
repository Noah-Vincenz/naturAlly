global.crypto = require('crypto');

/**
 * Get random number between 0 and 100.
 * @returns {number}
 */
export function getRandomNumber() {
  let array = new Uint32Array(1);
  // eslint-disable-next-line no-undef
  self.crypto.getRandomValues(array);
  return (array[0] / 2 ** 32) * 100;
}
