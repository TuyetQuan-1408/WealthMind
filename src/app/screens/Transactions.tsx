import { useState } from 'react';
import { Link } from 'react-router';
import { mockTransactions } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { cn } from '../components/ui/utils';
import { format } from 'date-fns';
import { CalendarIcon, Filter, Plus, AlertTriangle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function Transactions() {
  const [activeTab, setActiveTab] = useState('list');
  const [showAnomaliesOnly, setShowAnomaliesOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});
  const [simulateAmount, setSimulateAmount] = useState('');
  const [simulateCategory, setSimulateCategory] = useState('');

  const getAnomalySeverityColor = (severity?: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'destructive';
      case 'HIGH':
        return 'destructive';
      case 'MEDIUM':
        return 'secondary';
      case 'LOW':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const filteredTransactions = mockTransactions.filter((t) => {
    if (showAnomaliesOnly && !t.isAnomaly) return false;
    if (selectedCategory !== 'all' && t.category !== selectedCategory) return false;
    return true;
  });

  const categories = Array.from(new Set(mockTransactions.map((t) => t.category)));
  
  // Data for pie chart (spending by category, excluding income)
  const spendingByCategory = mockTransactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => {
      const existing = acc.find((item) => item.name === t.category);
      if (existing) {
        existing.value += Math.abs(t.amount);
      } else {
        acc.push({ name: t.category, value: Math.abs(t.amount) });
      }
      return acc;
    }, [] as { name: string; value: number }[]);

  // Data for bar chart (essential vs discretionary)
  const essentialTotal = mockTransactions
    .filter((t) => t.type === 'essential' && t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  
  const discretionaryTotal = mockTransactions
    .filter((t) => t.type === 'discretionary' && t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const typeData = [
    { name: 'Essential', value: essentialTotal },
    { name: 'Discretionary', value: discretionaryTotal },
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const baselineAvg = 4800;
  const actualSpending = essentialTotal + discretionaryTotal;
  const percentChange = ((actualSpending - baselineAvg) / baselineAvg * 100).toFixed(1);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Transactions</h1>
        <Button>
          <Plus className="size-4 mr-2" /> Add Transaction
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="list">List</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
          <TabsTrigger value="simulate">Simulate</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="size-5" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>Date Range</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          'w-full justify-start text-left',
                          !dateRange.from && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 size-4" />
                        {dateRange.from ? (
                          dateRange.to ? (
                            <>
                              {format(dateRange.from, 'LLL dd')} - {format(dateRange.to, 'LLL dd')}
                            </>
                          ) : (
                            format(dateRange.from, 'LLL dd, y')
                          )
                        ) : (
                          <span>Pick a date range</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        initialFocus
                        mode="range"
                        selected={dateRange}
                        onSelect={(range: any) => setDateRange(range || {})}
                        numberOfMonths={2}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <Label>Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showAnomaliesOnly}
                      onChange={(e) => setShowAnomaliesOnly(e.target.checked)}
                      className="size-4"
                    />
                    <span className="text-sm">Show anomalies only</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transaction List */}
          <Card>
            <CardHeader>
              <CardTitle>Transactions ({filteredTransactions.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredTransactions.map((transaction) => (
                  <Link key={transaction.id} to={`/transactions/${transaction.id}`}>
                    <div className="flex items-center gap-4 p-4 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-semibold text-lg">
                              {transaction.amount >= 0 ? '+' : ''}$
                              {Math.abs(transaction.amount).toFixed(2)}
                            </div>
                            <div className="text-sm text-gray-500">{transaction.merchant}</div>
                          </div>
                          <div className="text-right">
                            <Badge
                              variant={transaction.type === 'essential' ? 'default' : 'secondary'}
                            >
                              {transaction.type}
                            </Badge>
                            <div className="text-xs text-gray-500 mt-1">
                              {format(new Date(transaction.date), 'MMM dd, yyyy')}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-sm text-gray-600">{transaction.category}</span>
                          {transaction.isAnomaly && (
                            <Badge variant={getAnomalySeverityColor(transaction.anomalySeverity)}>
                              <AlertTriangle className="size-3 mr-1" />
                              {transaction.anomalySeverity} Anomaly
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summary" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={spendingByCategory}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {spendingByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Essential vs Discretionary</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={typeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Baseline Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Baseline Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Baseline Average</div>
                  <div className="text-2xl font-semibold">${baselineAvg.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Actual Spending</div>
                  <div className="text-2xl font-semibold">${actualSpending.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Difference</div>
                  <div className={cn(
                    "text-2xl font-semibold",
                    Number(percentChange) > 0 ? "text-red-600" : "text-green-600"
                  )}>
                    {Number(percentChange) > 0 ? '+' : ''}{percentChange}%
                  </div>
                  <Badge variant={Number(percentChange) > 10 ? 'destructive' : 'secondary'}>
                    {Number(percentChange) > 10 ? 'Over Budget' : 'Within Range'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="anomalies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Anomalous Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockTransactions
                  .filter((t) => t.isAnomaly)
                  .map((transaction) => (
                    <Link key={transaction.id} to={`/transactions/${transaction.id}`}>
                      <div className="flex items-center gap-4 p-4 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer">
                        <AlertTriangle className="size-6 text-orange-500" />
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="font-semibold text-lg">
                                ${Math.abs(transaction.amount).toFixed(2)}
                              </div>
                              <div className="text-sm text-gray-500">{transaction.merchant}</div>
                            </div>
                            <Badge variant={getAnomalySeverityColor(transaction.anomalySeverity)}>
                              {transaction.anomalySeverity}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600 mt-1">{transaction.category}</div>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="simulate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Simulate Before Spending</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Amount</Label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={simulateAmount}
                    onChange={(e) => setSimulateAmount(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Category</Label>
                  <Select value={simulateCategory} onValueChange={setSimulateCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {simulateAmount && simulateCategory && (
                <Card className="border-2 border-blue-200 bg-blue-50">
                  <CardContent className="pt-6 space-y-3">
                    <h3 className="font-semibold">Impact Analysis</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Goals Affected:</span>
                        <span className="font-medium">2 goals</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Delay Days:</span>
                        <span className="font-medium text-orange-600">+5 days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Will Trigger Alert:</span>
                        <Badge variant="destructive">Yes</Badge>
                      </div>
                    </div>
                    <div className="pt-3 border-t">
                      <p className="text-sm text-gray-700">
                        <strong>Recommendation:</strong> This purchase will impact your "Vacation Fund" 
                        and "Home Down Payment" goals. Consider reducing the amount or delaying this purchase.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}