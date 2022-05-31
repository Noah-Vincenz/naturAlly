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
