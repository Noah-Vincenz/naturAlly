export function getLogoSourcePath(bankId, large) {
  switch (bankId) {
    case 'Deutsche Bank':
      return large
        ? require('resources/img/db-logo-large.png')
        : require('resources/img/db-logo.png');
    case 'N26 Bank':
      return large
        ? require('resources/img/N26-logo-large.png')
        : require('resources/img/N26-logo.png');
    case 'Revolut':
      return large
        ? require('resources/img/revolut-logo-large.png')
        : require('resources/img/revolut-logo.png');
    default:
      return large
        ? require('resources/img/monzo-logo-large.png')
        : require('resources/img/monzo-logo.png');
  }
}

export function getImageSourcePath(bankId) {
  switch (bankId) {
    case 'Deutsche Bank':
      return require('resources/img/Finance_deutsche.png')
    case 'N26':
      return require('resources/img/Finance_n26.png')
    case 'NatWest':
      return require('resources/img/Finance_natwest.png')
    case 'Sparkasse':
      return require('resources/img/Finance_Sparkasse.png')
    case 'Wise':
      return require('resources/img/Finance_Wise.png')
    case 'Revolut':
      return require('resources/img/Finance_Revolut.png')
    default:
      return require('resources/img/db-logo.png');
  }
}
