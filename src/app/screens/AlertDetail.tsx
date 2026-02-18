import { useParams, Link } from 'react-router';
import { mockAlerts, mockGoals } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, CheckCircle2, ThumbsUp, ThumbsDown, X, Clock } from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';

export default function AlertDetail() {
  const { id } = useParams();
  const alert = mockAlerts.find((a) => a.id === id);

  if (!alert) {
    return (
      <div className="p-6">
        <p>Alert not found</p>
      </div>
    );
  }

  const relatedGoal = alert.relatedGoalId
    ? mockGoals.find((g) => g.id === alert.relatedGoalId)
    : null;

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
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <Link to="/alerts">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="size-4 mr-2" /> Back to Alerts
        </Button>
      </Link>

      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
            <div className={`w-1 h-24 rounded ${getSeverityColor(alert.severity)}`} />
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h1 className="text-2xl font-semibold">{alert.title}</h1>
                <Badge variant={alert.severity === 'CRITICAL' ? 'destructive' : 'secondary'}>
                  {alert.severity}
                </Badge>
              </div>
              <p className="text-sm text-gray-500">
                {format(new Date(alert.timestamp), 'MMMM dd, yyyy • h:mm a')}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* What Happened */}
      <Card>
        <CardHeader>
          <CardTitle>What Happened</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700">{alert.message}</p>
        </CardContent>
      </Card>

      {/* Why It Happened */}
      <Card>
        <CardHeader>
          <CardTitle>Why It Happened</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {alert.severity === 'CRITICAL' && alert.title.includes('transaction') && (
            <>
              <p className="text-gray-700">
                A transaction of $450 was detected, which is significantly higher than your 
                typical spending pattern in this category.
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Your average Entertainment spending is $250/month</li>
                <li>This single transaction represents 180% of your monthly average</li>
                <li>Similar large purchases have historically impacted your goals</li>
              </ul>
            </>
          )}
          {alert.severity === 'HIGH' && alert.title.includes('Goal') && (
            <>
              <p className="text-gray-700">
                Your Vacation Fund goal is falling behind schedule due to:
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Higher than expected discretionary spending this month (+15%)</li>
                <li>Missed contribution in January</li>
                <li>Unexpected car maintenance expense of $450</li>
              </ul>
            </>
          )}
          {alert.severity === 'WARNING' && alert.title.includes('spending') && (
            <>
              <p className="text-gray-700">
                Your spending patterns have changed compared to your baseline:
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Entertainment spending increased by 80%</li>
                <li>Several high-value discretionary purchases detected</li>
                <li>Current pace suggests 15% over-budget by month end</li>
              </ul>
            </>
          )}
          {alert.severity === 'INFO' && (
            <p className="text-gray-700">
              This is a routine update to keep you informed about your financial progress. 
              Continue your current saving and spending habits to maintain this positive trajectory.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Impact on Goals */}
      {relatedGoal && (
        <Card>
          <CardHeader>
            <CardTitle>Impact on Goals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-semibold">{relatedGoal.name}</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Target: ${relatedGoal.targetAmount.toLocaleString()} by{' '}
                  {format(new Date(relatedGoal.deadline), 'MMM yyyy')}
                </p>
              </div>
              <Badge
                variant={
                  relatedGoal.driftStatus === 'ON_TRACK'
                    ? 'default'
                    : relatedGoal.driftStatus === 'MINOR_DRIFT'
                    ? 'secondary'
                    : 'destructive'
                }
              >
                {relatedGoal.driftStatus.replace('_', ' ')}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-semibold text-orange-600">+5</div>
                <div className="text-sm text-gray-500">Days Delayed</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-semibold text-blue-600">+$200</div>
                <div className="text-sm text-gray-500">Extra Monthly Required</div>
              </div>
            </div>
            <Link to={`/goals/${relatedGoal.id}`}>
              <Button variant="outline" className="w-full">
                View Goal Details
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Suggested Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Suggested Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alert.severity === 'CRITICAL' && (
              <>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Review and categorize transaction</div>
                    <div className="text-sm text-gray-500 mt-1">
                      Ensure this expense is properly categorized and mark as reviewed
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Adjust monthly budget</div>
                    <div className="text-sm text-gray-500 mt-1">
                      Consider reducing discretionary spending for the rest of the month
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Review goal timelines</div>
                    <div className="text-sm text-gray-500 mt-1">
                      Check if any goals need timeline adjustments
                    </div>
                  </div>
                </div>
              </>
            )}
            {alert.severity === 'HIGH' && (
              <>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Increase monthly contribution by $200</div>
                    <div className="text-sm text-gray-500 mt-1">
                      This will get you back on track within 2 months
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Extend deadline by 3 months</div>
                    <div className="text-sm text-gray-500 mt-1">
                      Keep current contribution rate but adjust timeline
                    </div>
                  </div>
                </div>
              </>
            )}
            {alert.severity === 'WARNING' && (
              <>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Review recent discretionary purchases</div>
                    <div className="text-sm text-gray-500 mt-1">
                      Identify areas where you can reduce spending
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Set spending alerts</div>
                    <div className="text-sm text-gray-500 mt-1">
                      Get notified when approaching category limits
                    </div>
                  </div>
                </div>
              </>
            )}
            {alert.severity === 'INFO' && (
              <div className="flex items-start gap-3 p-3 border rounded-lg">
                <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium">Keep up the great work!</div>
                  <div className="text-sm text-gray-500 mt-1">
                    Continue your current saving and spending habits
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button className="flex-1">
          <CheckCircle2 className="size-4 mr-2" />
          Mark as Read
        </Button>
        <Button variant="outline">
          <Clock className="size-4 mr-2" />
          Snooze
        </Button>
        <Button variant="outline">
          <X className="size-4 mr-2" />
          Dismiss
        </Button>
      </div>

      {/* Feedback */}
      <Card>
        <CardHeader>
          <CardTitle>Was this alert helpful?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              <ThumbsUp className="size-4 mr-2" />
              Yes
            </Button>
            <Button variant="outline" className="flex-1">
              <ThumbsDown className="size-4 mr-2" />
              No
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
