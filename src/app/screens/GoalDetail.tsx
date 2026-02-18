import { useParams, Link } from 'react-router';
import { mockGoals } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import { ArrowLeft, CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts';

export default function GoalDetail() {
  const { id } = useParams();
  const goal = mockGoals.find((g) => g.id === id);

  if (!goal) {
    return (
      <div className="p-6">
        <p>Goal not found</p>
      </div>
    );
  }

  const getDriftIcon = (status: string) => {
    switch (status) {
      case 'ON_TRACK':
        return <CheckCircle2 className="size-5 text-green-600" />;
      case 'MINOR_DRIFT':
        return <AlertCircle className="size-5 text-yellow-600" />;
      case 'MAJOR_DRIFT':
        return <AlertTriangle className="size-5 text-red-600" />;
      default:
        return null;
    }
  };

  // Mock timeline projection data
  const timelineData = [
    { month: 'Feb', actual: goal.currentAmount, projected: goal.currentAmount },
    { month: 'Mar', projected: goal.currentAmount + goal.monthlyRequired },
    { month: 'Apr', projected: goal.currentAmount + goal.monthlyRequired * 2 },
    { month: 'May', projected: goal.currentAmount + goal.monthlyRequired * 3 },
    { month: 'Jun', projected: goal.currentAmount + goal.monthlyRequired * 4 },
    { month: 'Jul', projected: goal.currentAmount + goal.monthlyRequired * 5 },
  ];

  // Mock scenario data
  const scenarios = [
    {
      name: 'Conservative',
      monthlyContribution: goal.monthlyRequired * 0.8,
      completionDate: '2027-01-15',
      successProbability: 95,
      risk: 'Very Low',
      isRecommended: false,
    },
    {
      name: 'Baseline',
      monthlyContribution: goal.monthlyRequired,
      completionDate: goal.deadline,
      successProbability: 85,
      risk: 'Low',
      isRecommended: true,
    },
    {
      name: 'Optimistic',
      monthlyContribution: goal.monthlyRequired * 1.2,
      completionDate: '2026-10-01',
      successProbability: 65,
      risk: 'Moderate',
      isRecommended: false,
    },
  ];

  // Mock feasibility factors
  const feasibilityFactors = [
    { name: 'Income Stability', score: 90 },
    { name: 'Expense Control', score: goal.feasibilityScore },
    { name: 'Timeline Realism', score: goal.feasibilityScore - 10 },
    { name: 'Market Conditions', score: 75 },
    { name: 'Savings Rate', score: goal.feasibilityScore + 5 },
  ];

  // Mock recommended products
  const recommendedProducts = [
    {
      name: 'High-Yield Savings Account',
      allocation: 40,
      reason: 'Safe, liquid option for short-term goals',
    },
    {
      name: 'Index Fund (S&P 500)',
      allocation: 50,
      reason: 'Long-term growth potential',
    },
    {
      name: 'Bonds',
      allocation: 10,
      reason: 'Stability and income generation',
    },
  ];

  // Mock adjustment options
  const adjustmentOptions = [
    {
      label: 'A',
      action: 'Increase monthly contribution',
      amount: `+$${Math.round(goal.monthlyRequired * 0.2)}`,
      impact: 'Back on track in 2 months',
      difficulty: 'Medium',
    },
    {
      label: 'B',
      action: 'Extend deadline',
      amount: '+3 months',
      impact: 'Reduce monthly by $100',
      difficulty: 'Easy',
    },
    {
      label: 'C',
      action: 'Reduce target amount',
      amount: `-$${Math.round(goal.targetAmount * 0.1)}`,
      impact: 'Back on track immediately',
      difficulty: 'Hard',
    },
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <Link to="/goals">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="size-4 mr-2" /> Back to Goals
        </Button>
      </Link>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
          <TabsTrigger value="feasibility">Feasibility</TabsTrigger>
          {goal.driftStatus !== 'ON_TRACK' && (
            <TabsTrigger value="adjust">Adjust</TabsTrigger>
          )}
          <TabsTrigger value="contributions">Contributions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overview Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{goal.name}</span>
                {getDriftIcon(goal.driftStatus)}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Big Progress Circle */}
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative size-48">
                  <svg className="size-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="12"
                      fill="transparent"
                      className="text-gray-200"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray={`${
                        ((goal.currentAmount / goal.targetAmount) * 100 * 552.92) / 100
                      } 552.92`}
                      className="text-blue-600"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <div className="text-4xl font-bold text-blue-600">
                      {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                    </div>
                    <div className="text-sm text-gray-500">Complete</div>
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Current Amount</div>
                      <div className="text-2xl font-semibold">
                        ${goal.currentAmount.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Target Amount</div>
                      <div className="text-2xl font-semibold">
                        ${goal.targetAmount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Monthly Required</div>
                      <div className="text-xl font-semibold">
                        ${goal.monthlyRequired.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Deadline</div>
                      <div className="text-xl font-semibold">
                        {format(new Date(goal.deadline), 'MMM dd, yyyy')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="font-medium">On Track Status:</span>
                <Badge
                  variant={
                    goal.driftStatus === 'ON_TRACK'
                      ? 'default'
                      : goal.driftStatus === 'MINOR_DRIFT'
                      ? 'secondary'
                      : 'destructive'
                  }
                  className="text-base"
                >
                  {goal.driftStatus.replace('_', ' ')}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Timeline Projection */}
          <Card>
            <CardHeader>
              <CardTitle>Timeline Projection</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Actual"
                  />
                  <Line
                    type="monotone"
                    dataKey="projected"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Projected"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Current Scenario */}
          <Card>
            <CardHeader>
              <CardTitle>Current Scenario</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className="mb-4">Baseline Scenario</Badge>
              <p className="text-gray-600">
                You're currently following the baseline scenario with monthly contributions of{' '}
                ${goal.monthlyRequired.toLocaleString()}. This gives you an 85% probability of 
                reaching your goal by {format(new Date(goal.deadline), 'MMMM yyyy')}.
              </p>
            </CardContent>
          </Card>

          {/* Recommended Products */}
          <Card>
            <CardHeader>
              <CardTitle>Recommended Products</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recommendedProducts.map((product) => (
                <div
                  key={product.name}
                  className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">{product.name}</h4>
                    <Badge>{product.allocation}%</Badge>
                  </div>
                  <p className="text-sm text-gray-600">{product.reason}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {scenarios.map((scenario) => (
              <Card
                key={scenario.name}
                className={scenario.isRecommended ? 'border-2 border-blue-500' : ''}
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {scenario.name}
                    {scenario.isRecommended && (
                      <Badge className="bg-blue-500">Recommended</Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Monthly Contribution</div>
                    <div className="text-2xl font-semibold">
                      ${Math.round(scenario.monthlyContribution).toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Completion Date</div>
                    <div className="font-medium">
                      {format(new Date(scenario.completionDate), 'MMM dd, yyyy')}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Success Probability</div>
                    <div className="flex items-center gap-2">
                      <Progress value={scenario.successProbability} className="flex-1" />
                      <span className="font-medium">{scenario.successProbability}%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Risk Level</div>
                    <Badge variant="outline">{scenario.risk}</Badge>
                  </div>
                  <Button
                    variant={scenario.isRecommended ? 'default' : 'outline'}
                    className="w-full"
                  >
                    Select Scenario
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="feasibility" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Feasibility Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-6xl font-bold text-blue-600">{goal.feasibilityScore}</div>
                <div className="text-xl text-gray-600 mt-2">
                  {goal.feasibilityScore >= 80
                    ? 'Highly Feasible'
                    : goal.feasibilityScore >= 60
                    ? 'Feasible'
                    : goal.feasibilityScore >= 40
                    ? 'Challenging'
                    : 'High Risk'}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Factor Breakdown</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={feasibilityFactors} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="name" type="category" width={150} />
                    <Tooltip />
                    <Bar dataKey="score" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {goal.feasibilityScore < 80 && (
                <>
                  <div>
                    <h3 className="font-semibold mb-2">Risks</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-sm">
                        <AlertTriangle className="size-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <span>Timeline may be too aggressive for current saving rate</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <AlertTriangle className="size-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <span>Unexpected expenses could impact progress</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Recommendations</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Consider extending deadline by 3-6 months</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Reduce discretionary spending by 15%</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Set up automatic monthly transfers</span>
                      </li>
                    </ul>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {goal.driftStatus !== 'ON_TRACK' && (
          <TabsContent value="adjust" className="space-y-6">
            <Card className="border-yellow-200 bg-yellow-50">
              <CardHeader>
                <CardTitle>Goal Adjustment Required</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Your {goal.name} goal is currently{' '}
                  <strong>
                    $
                    {Math.round(
                      goal.monthlyRequired * 3 - goal.currentAmount * 0.1
                    ).toLocaleString()}
                  </strong>{' '}
                  behind schedule. Choose one of the following options to get back on track:
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {adjustmentOptions.map((option) => (
                <Card key={option.label} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="size-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                        {option.label}
                      </div>
                      {option.action}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Change Amount</div>
                      <div className="text-2xl font-semibold text-blue-600">
                        {option.amount}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Impact</div>
                      <p className="text-sm">{option.impact}</p>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Difficulty</div>
                      <Badge
                        variant={
                          option.difficulty === 'Easy'
                            ? 'default'
                            : option.difficulty === 'Medium'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {option.difficulty}
                      </Badge>
                    </div>
                    <Button className="w-full">Apply Option {option.label}</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        )}

        <TabsContent value="contributions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contribution History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: '2026-02-01', amount: goal.monthlyRequired, status: 'completed' },
                  { date: '2026-01-01', amount: goal.monthlyRequired, status: 'completed' },
                  { date: '2025-12-01', amount: goal.monthlyRequired * 0.8, status: 'partial' },
                  { date: '2025-11-01', amount: goal.monthlyRequired, status: 'completed' },
                ].map((contribution, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div>
                      <div className="font-medium">
                        {format(new Date(contribution.date), 'MMMM dd, yyyy')}
                      </div>
                      <div className="text-sm text-gray-500">Monthly contribution</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-lg">
                        ${contribution.amount.toLocaleString()}
                      </div>
                      <Badge
                        variant={contribution.status === 'completed' ? 'default' : 'secondary'}
                      >
                        {contribution.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
