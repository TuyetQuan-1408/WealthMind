// Mock Data for Personal Finance App

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  merchant: string;
  date: string;
  type: 'essential' | 'discretionary';
  isAnomaly: boolean;
  anomalySeverity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  description?: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  monthlyRequired: number;
  feasibilityScore: number;
  driftStatus: 'ON_TRACK' | 'MINOR_DRIFT' | 'MAJOR_DRIFT';
  category: string;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  severity: 'INFO' | 'WARNING' | 'HIGH' | 'CRITICAL';
  isRead: boolean;
  relatedGoalId?: string;
}

export interface FinancialSnapshot {
  monthlyIncome: number;
  monthlyExpense: number;
  savingCapacity: number;
  netWorth: number;
  healthScore: number;
  lastUpdated: string;
}

export interface SpendingBaseline {
  baselineAverage: number;
  thisMonthTotal: number;
  differencePercent: number;
  trend: 'up' | 'down' | 'stable';
}

export const mockFinancialSnapshot: FinancialSnapshot = {
  monthlyIncome: 8500,
  monthlyExpense: 5200,
  savingCapacity: 3300,
  netWorth: 45000,
  healthScore: 78,
  lastUpdated: '2026-02-16T10:30:00Z',
};

export const mockSpendingBaseline: SpendingBaseline = {
  baselineAverage: 4800,
  thisMonthTotal: 5200,
  differencePercent: 8.3,
  trend: 'up',
};

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    amount: -125.50,
    category: 'Groceries',
    merchant: 'Whole Foods',
    date: '2026-02-15',
    type: 'essential',
    isAnomaly: false,
  },
  {
    id: '2',
    amount: -450.00,
    category: 'Entertainment',
    merchant: 'Concert Tickets',
    date: '2026-02-14',
    type: 'discretionary',
    isAnomaly: true,
    anomalySeverity: 'HIGH',
  },
  {
    id: '3',
    amount: -89.99,
    category: 'Utilities',
    merchant: 'Electric Company',
    date: '2026-02-13',
    type: 'essential',
    isAnomaly: false,
  },
  {
    id: '4',
    amount: -55.00,
    category: 'Dining',
    merchant: 'Italian Restaurant',
    date: '2026-02-12',
    type: 'discretionary',
    isAnomaly: false,
  },
  {
    id: '5',
    amount: 8500.00,
    category: 'Income',
    merchant: 'Salary Deposit',
    date: '2026-02-01',
    type: 'essential',
    isAnomaly: false,
  },
  {
    id: '6',
    amount: -1200.00,
    category: 'Rent',
    merchant: 'Property Management',
    date: '2026-02-01',
    type: 'essential',
    isAnomaly: false,
  },
  {
    id: '7',
    amount: -250.00,
    category: 'Shopping',
    merchant: 'Online Retailer',
    date: '2026-02-10',
    type: 'discretionary',
    isAnomaly: true,
    anomalySeverity: 'MEDIUM',
  },
  {
    id: '8',
    amount: -75.00,
    category: 'Transportation',
    merchant: 'Gas Station',
    date: '2026-02-09',
    type: 'essential',
    isAnomaly: false,
  },
];

export const mockGoals: Goal[] = [
  {
    id: '1',
    name: 'Emergency Fund',
    targetAmount: 25000,
    currentAmount: 18000,
    deadline: '2026-12-31',
    monthlyRequired: 700,
    feasibilityScore: 85,
    driftStatus: 'ON_TRACK',
    category: 'Safety Net',
  },
  {
    id: '2',
    name: 'Home Down Payment',
    targetAmount: 60000,
    currentAmount: 22000,
    deadline: '2028-06-30',
    monthlyRequired: 1400,
    feasibilityScore: 62,
    driftStatus: 'MINOR_DRIFT',
    category: 'Major Purchase',
  },
  {
    id: '3',
    name: 'Vacation Fund',
    targetAmount: 5000,
    currentAmount: 1200,
    deadline: '2026-08-01',
    monthlyRequired: 650,
    feasibilityScore: 45,
    driftStatus: 'MAJOR_DRIFT',
    category: 'Lifestyle',
  },
  {
    id: '4',
    name: 'Retirement Savings',
    targetAmount: 500000,
    currentAmount: 45000,
    deadline: '2055-12-31',
    monthlyRequired: 1300,
    feasibilityScore: 92,
    driftStatus: 'ON_TRACK',
    category: 'Long-term',
  },
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    title: 'Unusual spending detected',
    message: 'Your entertainment spending is 80% higher than usual this week.',
    timestamp: '2026-02-15T09:00:00Z',
    severity: 'WARNING',
    isRead: false,
  },
  {
    id: '2',
    title: 'Goal at risk',
    message: 'Vacation Fund is off track. You need to increase monthly contributions.',
    timestamp: '2026-02-14T15:30:00Z',
    severity: 'HIGH',
    isRead: false,
    relatedGoalId: '3',
  },
  {
    id: '3',
    title: 'Milestone reached',
    message: 'Congratulations! You\'ve reached 70% of your Emergency Fund goal.',
    timestamp: '2026-02-13T12:00:00Z',
    severity: 'INFO',
    isRead: true,
    relatedGoalId: '1',
  },
  {
    id: '4',
    title: 'Monthly budget review',
    message: 'You\'ve spent 65% of your monthly budget with 2 weeks remaining.',
    timestamp: '2026-02-12T08:00:00Z',
    severity: 'INFO',
    isRead: true,
  },
  {
    id: '5',
    title: 'Large transaction alert',
    message: 'A large transaction of $450 was detected in Entertainment category.',
    timestamp: '2026-02-14T18:45:00Z',
    severity: 'CRITICAL',
    isRead: false,
  },
];

export const mockAIInsights = {
  summary: 'Your financial health is stable with a score of 78. You\'re making good progress on most goals, but there are some areas that need attention.',
  strengths: [
    'Emergency fund is on track and growing steadily',
    'Retirement savings are healthy and consistent',
    'Monthly income covers expenses with good saving capacity',
  ],
  improvements: [
    'Reduce discretionary spending, especially in entertainment',
    'Increase monthly contribution to vacation fund by $200',
    'Review and cut unnecessary subscriptions',
  ],
  actionItems: [
    { priority: 'high', text: 'Review entertainment expenses from last month' },
    { priority: 'medium', text: 'Set up automatic transfer for vacation fund' },
  ],
};

export const mockRiskProfile = {
  riskScore: 6,
  riskLevel: 'Moderate',
  allocation: [
    { name: 'Stocks', value: 60, color: '#10b981' },
    { name: 'Bonds', value: 30, color: '#3b82f6' },
    { name: 'Cash', value: 10, color: '#f59e0b' },
  ],
  explanation: 'Based on your age, goals, and risk tolerance, a moderate portfolio with 60% stocks and 30% bonds is recommended.',
};
