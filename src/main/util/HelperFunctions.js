// .toLocaleString("en-US") doesnt work because this will remove our 2 trailing decimal places
export function formatAmount(amount) {
  return amount != null
    ? amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    : 0;
}

/**
 * used for get number after decimal point without rounding off
 * @param {*} str input number
 * @param {*} val number of places after the decimal
 * @returns get value after decimal points
 */
export function parseFloatNumber(str, val) {
  if (str) {
    str = str.toString();
    str = str.slice(0, str.indexOf('.') + val + 1);
  }
  return Number(str);
}
