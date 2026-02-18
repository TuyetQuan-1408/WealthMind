import { Link } from 'react-router';
import {
  mockFinancialSnapshot,
  mockGoals,
  mockSpendingBaseline,
  mockAlerts,
  mockAIInsights,
} from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  TrendingUp,
  TrendingDown,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function Dashboard() {
  const { healthScore, monthlyIncome, monthlyExpense, savingCapacity, netWorth, lastUpdated } =
    mockFinancialSnapshot;
  const { baselineAverage, thisMonthTotal, differencePercent, trend } = mockSpendingBaseline;

  const getHealthScoreColor = (score: number) => {
    if (score >= 71) return 'text-green-600';
    if (score >= 41) return 'text-amber-600';
    return 'text-red-600';
  };

  const getHealthScoreLabel = (score: number) => {
    if (score >= 71) return 'Healthy';
    if (score >= 41) return 'Stable';
    return 'Needs Attention';
  };

  const topGoals = mockGoals.slice(0, 3);
  const latestAlerts = mockAlerts.slice(0, 3);
  const onTrackGoals = mockGoals.filter((g) => g.driftStatus === 'ON_TRACK').length;
  const atRiskGoals = mockGoals.filter((g) => g.driftStatus !== 'ON_TRACK').length;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-500';
      case 'HIGH':
        return 'bg-orange-500';
      case 'WARNING':
        return 'bg-yellow-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      {/* Financial Snapshot Card */}
      <Card>
        <CardHeader>
          <CardTitle>Financial Snapshot</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-gray-500">Monthly Income</div>
              <div className="text-2xl font-semibold text-green-600">
                ${monthlyIncome.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Monthly Expense</div>
              <div className="text-2xl font-semibold text-red-600">
                ${monthlyExpense.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Saving Capacity</div>
              <div className="text-2xl font-semibold text-blue-600">
                ${savingCapacity.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Net Worth</div>
              <div className="text-2xl font-semibold">
                ${netWorth.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="relative size-32">
                <svg className="size-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-gray-200"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={`${(healthScore / 100) * 351.86} 351.86`}
                    className={getHealthScoreColor(healthScore)}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <div className={`text-3xl font-bold ${getHealthScoreColor(healthScore)}`}>
                    {healthScore}
                  </div>
                  <div className="text-xs text-gray-500">Score</div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Health Score: {getHealthScoreLabel(healthScore)}
                </h3>
                <p className="text-sm text-gray-500">
                  Last updated: {formatDistanceToNow(new Date(lastUpdated), { addSuffix: true })}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Goals Overview</CardTitle>
          <Link to="/goals">
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="ml-2 size-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-semibold">{mockGoals.length}</div>
              <div className="text-sm text-gray-500">Total Goals</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-green-600">{onTrackGoals}</div>
              <div className="text-sm text-gray-500">On Track</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-yellow-600">{atRiskGoals}</div>
              <div className="text-sm text-gray-500">At Risk</div>
            </div>
          </div>

          {topGoals.map((goal) => (
            <div key={goal.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium">{goal.name}</span>
                <Badge
                  variant={
                    goal.driftStatus === 'ON_TRACK'
                      ? 'default'
                      : goal.driftStatus === 'MINOR_DRIFT'
                      ? 'secondary'
                      : 'destructive'
                  }
                >
                  {goal.driftStatus === 'ON_TRACK' && <CheckCircle2 className="size-3 mr-1" />}
                  {goal.driftStatus === 'MINOR_DRIFT' && <AlertCircle className="size-3 mr-1" />}
                  {goal.driftStatus === 'MAJOR_DRIFT' && <AlertTriangle className="size-3 mr-1" />}
                  {goal.driftStatus.replace('_', ' ')}
                </Badge>
              </div>
              <Progress value={(goal.currentAmount / goal.targetAmount) * 100} />
              <div className="flex justify-between text-sm text-gray-500">
                <span>
                  ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                </span>
                <span>{Math.round((goal.currentAmount / goal.targetAmount) * 100)}%</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Spending vs Baseline */}
      <Card>
        <CardHeader>
          <CardTitle>Spending vs Baseline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-sm text-gray-500 mb-1">This Month Total</div>
              <div className="text-2xl font-semibold">${thisMonthTotal.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Baseline Average</div>
              <div className="text-2xl font-semibold">${baselineAverage.toLocaleString()}</div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            {trend === 'up' ? (
              <TrendingUp className="size-5 text-red-600" />
            ) : trend === 'down' ? (
              <TrendingDown className="size-5 text-green-600" />
            ) : (
              <ArrowRight className="size-5 text-gray-600" />
            )}
            <span className={trend === 'up' ? 'text-red-600' : 'text-green-600'}>
              {differencePercent}% {trend === 'up' ? 'above' : 'below'} baseline
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Latest Alerts */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Latest Alerts</CardTitle>
          <Link to="/alerts">
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="ml-2 size-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="space-y-3">
          {latestAlerts.map((alert) => (
            <Link key={alert.id} to={`/alerts/${alert.id}`}>
              <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <div className={`w-1 h-full rounded ${getSeverityColor(alert.severity)}`} />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-medium">{alert.title}</h4>
                    {!alert.isRead && (
                      <div className="size-2 rounded-full bg-blue-500 mt-1 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{alert.message}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>

      {/* AI Financial Insights */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>AI Financial Insights</CardTitle>
          <Link to="/advisor">
            <Button size="sm">
              Open Advisor <ArrowRight className="ml-2 size-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">{mockAIInsights.summary}</p>
          <div className="space-y-2">
            <h4 className="font-medium">Priority Actions:</h4>
            {mockAIInsights.actionItems.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <Badge variant={item.priority === 'high' ? 'destructive' : 'secondary'}>
                  {item.priority}
                </Badge>
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}