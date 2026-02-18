import { useParams, Link } from 'react-router';
import { mockTransactions } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

export default function TransactionDetail() {
  const { id } = useParams();
  const transaction = mockTransactions.find((t) => t.id === id);

  if (!transaction) {
    return (
      <div className="p-6">
        <p>Transaction not found</p>
      </div>
    );
  }

  const pillarData = [
    { pillar: 'Priority', score: 75 },
    { pillar: 'Time', score: 60 },
    { pillar: 'Funding', score: 80 },
    { pillar: 'Flexibility', score: 55 },
    { pillar: 'Relevance', score: 70 },
  ];

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <Link to="/transactions">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="size-4 mr-2" /> Back to Transactions
        </Button>
      </Link>

      <h1 className="text-2xl font-semibold">Transaction Detail</h1>

      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-500 mb-1">Amount</div>
              <div className="text-3xl font-semibold">
                {transaction.amount >= 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Date</div>
              <div className="text-xl font-medium">
                {format(new Date(transaction.date), 'MMMM dd, yyyy')}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-500 mb-1">Merchant</div>
              <div className="font-medium">{transaction.merchant}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Category</div>
              <div className="font-medium">{transaction.category}</div>
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-500 mb-1">Type</div>
            <Badge variant={transaction.type === 'essential' ? 'default' : 'secondary'}>
              {transaction.type}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Classification Result */}
      <Card>
        <CardHeader>
          <CardTitle>Classification Result</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Transaction Type:</span>
            <Badge variant={transaction.type === 'essential' ? 'default' : 'secondary'}>
              {transaction.type === 'essential' ? 'Essential' : 'Discretionary'}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Category:</span>
            <span className="font-medium">{transaction.category}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Confidence Score:</span>
            <span className="font-medium">92%</span>
          </div>
        </CardContent>
      </Card>

      {/* Anomaly Analysis */}
      {transaction.isAnomaly && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="size-5 text-orange-600" />
              Anomaly Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Severity Level:</span>
              <Badge variant="destructive">{transaction.anomalySeverity}</Badge>
            </div>
            <div>
              <span className="text-sm text-gray-600">Reason:</span>
              <p className="mt-1 text-sm">
                This transaction is {transaction.anomalySeverity === 'HIGH' ? '80%' : '45%'} higher 
                than your average spending in the {transaction.category} category. Your typical 
                spending in this category is around ${transaction.category === 'Entertainment' ? '250' : '150'}.
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Recommendations:</span>
              <ul className="mt-1 text-sm list-disc list-inside space-y-1">
                <li>Review if this expense was planned</li>
                <li>Consider setting a spending limit for this category</li>
                <li>Mark as reviewed to dismiss this alert</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 5-Pillar Impact Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>5-Pillar Impact Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={pillarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="pillar" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar
                name="Impact Score"
                dataKey="score"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-3">
            {pillarData.map((pillar) => (
              <div key={pillar.pillar} className="text-center">
                <div className="text-sm text-gray-500">{pillar.pillar}</div>
                <div className="text-lg font-semibold">{pillar.score}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              <strong>Delay Impact:</strong> This transaction will delay your "Vacation Fund" goal by approximately <strong>3 days</strong>.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="outline">View Related Goal</Button>
        <Button variant="outline">View Alert</Button>
        <Button>Mark as Reviewed</Button>
      </div>
    </div>
  );
}
