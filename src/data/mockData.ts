export type AccountType = 'Checking' | 'Savings' | 'Credit Card' | 'Investment';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
}

export type TransactionCategory =
  | 'Housing'
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Utilities'
  | 'Income'
  | 'Shopping'
  | 'Other';

export interface Transaction {
  id: string;
  accountId: string;
  date: string;
  amount: number;
  category: TransactionCategory;
  description: string;
  type: 'income' | 'expense';
}

export const accountsData: Account[] = [
  {
    id: 'acc_1',
    name: 'Chase Checking',
    type: 'Checking',
    balance: 4250.75,
  },
  {
    id: 'acc_2',
    name: 'Ally High Yield Savings',
    type: 'Savings',
    balance: 15400.0,
  },
  {
    id: 'acc_3',
    name: 'Amex Gold',
    type: 'Credit Card',
    balance: -1250.25,
  },
  {
    id: 'acc_4',
    name: 'Fidelity Brokerage',
    type: 'Investment',
    balance: 45200.5,
  },
];

export const transactionsData: Transaction[] = [
  {
    id: 'txn_1',
    accountId: 'acc_1',
    date: '2023-10-25',
    amount: 3200.0,
    category: 'Income',
    description: 'Tech Corp Salary',
    type: 'income',
  },
  {
    id: 'txn_2',
    accountId: 'acc_1',
    date: '2023-10-26',
    amount: 1500.0,
    category: 'Housing',
    description: 'November Rent',
    type: 'expense',
  },
  {
    id: 'txn_3',
    accountId: 'acc_3',
    date: '2023-10-27',
    amount: 85.5,
    category: 'Food',
    description: 'Whole Foods Market',
    type: 'expense',
  },
  {
    id: 'txn_4',
    accountId: 'acc_3',
    date: '2023-10-28',
    amount: 45.0,
    category: 'Transportation',
    description: 'Uber Ride',
    type: 'expense',
  },
  {
    id: 'txn_5',
    accountId: 'acc_1',
    date: '2023-10-29',
    amount: 120.0,
    category: 'Utilities',
    description: 'Electric Bill',
    type: 'expense',
  },
  {
    id: 'txn_6',
    accountId: 'acc_3',
    date: '2023-10-30',
    amount: 15.99,
    category: 'Entertainment',
    description: 'Netflix Subscription',
    type: 'expense',
  },
  {
    id: 'txn_7',
    accountId: 'acc_3',
    date: '2023-10-31',
    amount: 65.2,
    category: 'Shopping',
    description: 'Amazon Purchase',
    type: 'expense',
  },
  {
    id: 'txn_8',
    accountId: 'acc_1',
    date: '2023-11-01',
    amount: 250.0,
    category: 'Other',
    description: 'Transfer to Savings',
    type: 'expense', // from checking's perspective
  },
];
