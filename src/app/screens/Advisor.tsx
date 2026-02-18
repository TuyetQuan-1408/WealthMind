import { mockRiskProfile, mockAIInsights } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { Sparkles, CheckCircle2, TrendingUp } from 'lucide-react';

export default function Advisor() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <Sparkles className="size-8 text-blue-600" />
        <h1 className="text-2xl font-semibold">AI Advisor Hub</h1>
      </div>

      <Tabs defaultValue="insights" className="space-y-6">
        <TabsList className="bg-blue-50">
          <TabsTrigger value="insights" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            Financial Insights
          </TabsTrigger>
          <TabsTrigger value="risk" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            Risk Profile
          </TabsTrigger>
          <TabsTrigger value="products" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            Recommended Products
          </TabsTrigger>
        </TabsList>

        <TabsContent value="insights" className="space-y-6">
          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Health Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{mockAIInsights.summary}</p>
            </CardContent>
          </Card>

          {/* Strengths */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-green-600" />
                Your Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {mockAIInsights.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="size-2 rounded-full bg-green-600 mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{strength}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Areas for Improvement */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="size-5 text-blue-600" />
                Areas for Improvement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {mockAIInsights.improvements.map((improvement, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="size-2 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{improvement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Action Items */}
          <Card>
            <CardHeader>
              <CardTitle>Priority Action Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockAIInsights.actionItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 border rounded-lg">
                    <Badge 
                      variant={item.priority === 'high' ? 'destructive' : 'secondary'}
                      className={item.priority === 'high' ? '' : 'bg-blue-100 text-blue-700'}
                    >
                      {item.priority}
                    </Badge>
                    <span className="flex-1">{item.text}</span>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Take Action</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risk" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Risk Score */}
            <Card>
              <CardHeader>
                <CardTitle>Risk Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-6xl font-bold text-blue-600">
                    {mockRiskProfile.riskScore}
                  </div>
                  <div className="text-xl text-gray-600 mt-2">
                    {mockRiskProfile.riskLevel}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">Risk Score (1-10)</div>
                </div>
                <p className="text-gray-700">{mockRiskProfile.explanation}</p>
                <Button className="w-full">Retake Risk Quiz</Button>
              </CardContent>
            </Card>

            {/* Allocation Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Recommended Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={mockRiskProfile.allocation}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {mockRiskProfile.allocation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-6 space-y-2">
                  {mockRiskProfile.allocation.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="size-4 rounded"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Risk Factors */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Factors Considered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { factor: 'Age & Time Horizon', value: 'Long-term (25+ years)' },
                  { factor: 'Income Stability', value: 'High' },
                  { factor: 'Emergency Fund', value: 'Well-funded (6 months)' },
                  { factor: 'Investment Experience', value: 'Moderate' },
                  { factor: 'Risk Tolerance', value: 'Moderate' },
                  { factor: 'Financial Goals', value: 'Mixed (short & long-term)' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-500 mb-1">{item.factor}</div>
                    <div className="font-medium">{item.value}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recommended Financial Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: 'High-Yield Savings Account',
                    provider: 'Online Bank',
                    rate: '4.5% APY',
                    recommended: true,
                    reason: 'Best for emergency fund and short-term goals',
                    features: ['FDIC insured', 'No minimum balance', 'Easy access'],
                  },
                  {
                    name: 'S&P 500 Index Fund',
                    provider: 'Vanguard',
                    rate: '10.2% avg return',
                    recommended: true,
                    reason: 'Long-term growth for retirement and major goals',
                    features: ['Low fees (0.04%)', 'Diversified', 'Tax-efficient'],
                  },
                  {
                    name: 'Total Bond Market Fund',
                    provider: 'Vanguard',
                    rate: '4.8% avg return',
                    recommended: false,
                    reason: 'Stability and income for conservative allocation',
                    features: ['Lower volatility', 'Regular income', 'Diversified bonds'],
                  },
                  {
                    name: 'Roth IRA',
                    provider: 'Fidelity',
                    rate: 'Tax-free growth',
                    recommended: true,
                    reason: 'Tax-advantaged retirement savings',
                    features: ['Tax-free withdrawals', 'No RMDs', 'Contribution: $7,000/year'],
                  },
                ].map((product, idx) => (
                  <Card
                    key={idx}
                    className={
                      product.recommended ? 'border-2 border-blue-500 bg-blue-50' : ''
                    }
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-lg">{product.name}</h3>
                          <p className="text-sm text-gray-500">{product.provider}</p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-blue-600">{product.rate}</div>
                          {product.recommended && (
                            <Badge className="mt-1">Recommended</Badge>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{product.reason}</p>
                      <div className="flex flex-wrap gap-2">
                        {product.features.map((feature, fidx) => (
                          <Badge key={fidx} variant="outline">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full mt-4" variant={product.recommended ? 'default' : 'outline'}>
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}