import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout';
import Dashboard from './screens/Dashboard';
import Transactions from './screens/Transactions';
import TransactionDetail from './screens/TransactionDetail';
import Goals from './screens/Goals';
import GoalDetail from './screens/GoalDetail';
import Alerts from './screens/Alerts';
import AlertDetail from './screens/AlertDetail';
import Advisor from './screens/Advisor';
import Profile from './screens/Profile';
import SignUp from './screens/SignUp';
import SignIn from './screens/SignIn';
import OTPConfirmation from './screens/OTPConfirmation';
import ConnectBankAccounts from './screens/ConnectBankAccounts';
import RedirectToProfileAccount from './components/RedirectToProfileAccount';

export const router = createBrowserRouter([
  {
    path: '/signup',
    Component: SignUp,
  },
  {
    path: '/signin',
    Component: SignIn,
  },
  {
    path: '/otp-confirmation',
    Component: OTPConfirmation,
  },
  {
    path: '/connect-bank',
    Component: ConnectBankAccounts,
  },
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'transactions', Component: Transactions },
      { path: 'transactions/:id', Component: TransactionDetail },
      { path: 'goals', Component: Goals },
      { path: 'goals/:id', Component: GoalDetail },
      { path: 'alerts', Component: Alerts },
      { path: 'alerts/:id', Component: AlertDetail },
      { path: 'advisor', Component: Advisor },
      { 
        path: 'profile', 
        Component: RedirectToProfileAccount
      },
      { path: 'profile/:section', Component: Profile },
    ],
  },
]);