export const paymentMethods = [
  {
    id: 'paybox',
    name: 'Paybox',
    description: 'Local mobile payment and QR-based settlement supported by Israeli banks.',
    status: 'Recommended for fast clearing'
  },
  {
    id: 'bit',
    name: 'Bit',
    description: 'Israel’s leading instant payment app for transfers between banks and wallets.',
    status: 'Common and fast'
  },
  {
    id: 'card',
    name: 'Credit Card (Isracard / Visa / Mastercard)',
    description: 'Standard card payment option using local Israeli card networks.',
    status: 'Supported via local provider integration'
  },
  {
    id: 'bank-transfer',
    name: 'Bank Transfer',
    description: 'IBAN transfer through Israeli banks (Hapoalim, Leumi, Mizrahi Tefahot, etc.).',
    status: 'Manual reconciliation required'
  },
  {
    id: 'wallet',
    name: 'Apple Pay / Google Pay',
    description: 'Mobile wallet payments using local cards and digital wallets.',
    status: 'Available on compatible devices'
  }
];
