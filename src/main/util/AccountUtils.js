export function getLogoSourcePath(bankId, large) {
    switch (bankId) {
      case 'rbs': return large ? require('resources/img/rbs-logo-large.png') : require('resources/img/rbs-logo.png');
      case 'hsbc-test': return large ? require('resources/img/hsbc-logo-large.png') : require('resources/img/hsbc-logo.png');
      case 'testowy_bank_id': return large ? require('resources/img/db-logo-large.png') : require('resources/img/db-logo.png');
      case 'gh.29.us': return large ? require('resources/img/db-logo-large.png') : require('resources/img/db-logo.png');
      case 'chase': return large ? require('resources/img/hsbc-logo-large.png') : require('resources/img/hsbc-logo.png');
      case 'test-bank': return large ? require('resources/img/natwest-logo-large.png') : require('resources/img/natwest-logo.png');
      case 'nordea': return large ? require('resources/img/lloyds-logo-large.png') : require('resources/img/lloyds-logo.png');
      case 'nordeaab': return large ? require('resources/img/revolut-logo-large.png') : require('resources/img/revolut-logo.png');
      default: return large ? require('resources/img/rbs-logo-large.png') : require('resources/img/rbs-logo.png');
    }
}

export function getRealBankId(bankId) {
  switch (bankId) {
    case 'rbs': return 'RBS';
    case 'hsbc-test': return 'HSBC';
    case 'testowy_bank_id': return 'Deutsche Bank';
    case 'gh.29.us': return 'Deutsche Bank';
    case 'chase': return 'HSBC';
    case 'test-bank': return 'NatWest';
    case 'nordea': return 'Lloyds';
    case 'nordeaab': return 'Revolut';
    default: return 'RBS';
  }
}

export function getRealBankName(bankId) {
  switch (bankId) {
    case 'rbs': return 'The Royal Bank of Scotland';
    case 'hsbc-test': return 'HSBC';
    case 'testowy_bank_id': return 'Deutsche Bank';
    case 'gh.29.us': return 'Deutsche Bank';
    case 'chase': return 'HSBC';
    case 'test-bank': return 'NatWest';
    case 'nordea': return 'Lloyds';
    case 'nordeaab': return 'Revolut';
    default: return 'The Royal Bank of Scotland';
  }
}