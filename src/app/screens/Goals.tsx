import { Link } from 'react-router';
import { mockGoals } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Plus, CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

export default function Goals() {
  const getFeasibilityColor = (score: number) => {
    if (score >= 80) return 'bg-green-500 text-white';
    if (score >= 60) return 'bg-blue-500 text-white';
    if (score >= 40) return 'bg-yellow-500 text-white';
    return 'bg-red-500 text-white';
  };

  const getDriftBadgeVariant = (status: string) => {
    switch (status) {
      case 'ON_TRACK':
        return 'default';
      case 'MINOR_DRIFT':
        return 'secondary';
      case 'MAJOR_DRIFT':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const getDriftIcon = (status: string) => {
    switch (status) {
      case 'ON_TRACK':
        return <CheckCircle2 className="size-4 mr-1" />;
      case 'MINOR_DRIFT':
        return <AlertCircle className="size-4 mr-1" />;
      case 'MAJOR_DRIFT':
        return <AlertTriangle className="size-4 mr-1" />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Goals</h1>
        <Button>
          <Plus className="size-4 mr-2" /> Create Goal
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockGoals.map((goal) => (
          <Link key={goal.id} to={`/goals/${goal.id}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle>{goal.name}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">{goal.category}</p>
                  </div>
                  <Badge
                    className={getFeasibilityColor(goal.feasibilityScore)}
                  >
                    {goal.feasibilityScore}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">
                      {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                    </span>
                  </div>
                  <Progress value={(goal.currentAmount / goal.targetAmount) * 100} className="h-2" />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>${goal.currentAmount.toLocaleString()}</span>
                    <span>${goal.targetAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Deadline</div>
                    <div className="font-medium text-sm">
                      {format(new Date(goal.deadline), 'MMM dd, yyyy')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Monthly Required</div>
                    <div className="font-medium text-sm">
                      ${goal.monthlyRequired.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <span className="text-sm text-gray-600">Status:</span>
                  <Badge variant={getDriftBadgeVariant(goal.driftStatus)}>
                    {getDriftIcon(goal.driftStatus)}
                    {goal.driftStatus.replace('_', ' ')}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {mockGoals.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Target className="size-16 text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No goals yet</h3>
            <p className="text-gray-500 text-center mb-4">
              Start tracking your financial goals to see your progress
            </p>
            <Button>
              <Plus className="size-4 mr-2" /> Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
