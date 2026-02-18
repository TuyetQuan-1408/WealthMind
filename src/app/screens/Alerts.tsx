import { useState } from 'react';
import { Link } from 'react-router';
import { mockAlerts } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Settings } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function Alerts() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [activeTab, setActiveTab] = useState('all');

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

  const unreadCount = alerts.filter((a) => !a.isRead).length;
  const filteredAlerts =
    activeTab === 'all'
      ? alerts
      : activeTab === 'unread'
      ? alerts.filter((a) => !a.isRead)
      : alerts.filter((a) => a.isRead);

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Alerts</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-gray-500 mt-1">
              You have {unreadCount} unread alert{unreadCount !== 1 ? 's' : ''}
            </p>
          )}
        </div>
        <Link to="/alerts/settings">
          <Button variant="outline" size="sm">
            <Settings className="size-4 mr-2" />
            Settings
          </Button>
        </Link>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({alerts.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
          <TabsTrigger value="read">Read ({alerts.length - unreadCount})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-3 mt-6">
          {filteredAlerts.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <div className="size-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <Settings className="size-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No alerts</h3>
                <p className="text-gray-500 text-center">
                  {activeTab === 'unread'
                    ? 'All caught up! No unread alerts.'
                    : 'No alerts to display.'}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredAlerts.map((alert) => (
              <Link key={alert.id} to={`/alerts/${alert.id}`}>
                <Card
                  className={`cursor-pointer hover:shadow-md transition-shadow ${
                    !alert.isRead ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-1 h-16 rounded ${getSeverityColor(alert.severity)}`}
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-semibold">{alert.title}</h3>
                          <div className="flex items-center gap-2">
                            {!alert.isRead && (
                              <div className="size-2 rounded-full bg-blue-500 flex-shrink-0" />
                            )}
                            <Badge variant={alert.severity === 'CRITICAL' ? 'destructive' : 'secondary'}>
                              {alert.severity}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{alert.message}</p>
                        <p className="text-xs text-gray-400">
                          {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
