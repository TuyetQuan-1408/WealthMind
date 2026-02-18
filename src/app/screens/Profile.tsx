import { useParams } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { Separator } from '../components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { User, DollarSign, Bell, Settings, Building } from 'lucide-react';

export default function Profile() {
  const { section } = useParams();

  const renderSection = () => {
    switch (section) {
      case 'account':
        return <MyAccountSection />;
      case 'financial':
        return <FinancialProfileSection />;
      case 'baseline':
        return <BaselinePreferencesSection />;
      case 'alert-settings':
        return <AlertSettingsSection />;
      default:
        return <MyAccountSection />;
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {renderSection()}
    </div>
  );
}

function MyAccountSection() {
  return (
    <>
      <h1 className="text-2xl font-semibold">My Account</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="size-5" />
            User Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="size-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-semibold">
              JD
            </div>
            <div>
              <h3 className="text-xl font-semibold">John Doe</h3>
              <p className="text-sm text-gray-500">john.doe@email.com</p>
            </div>
          </div>
          <Separator />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Full Name</Label>
              <Input defaultValue="John Doe" />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" defaultValue="john.doe@email.com" />
            </div>
            <div>
              <Label>Phone</Label>
              <Input type="tel" defaultValue="+1 (555) 123-4567" />
            </div>
            <div>
              <Label>Date of Birth</Label>
              <Input type="date" defaultValue="1990-01-15" />
            </div>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
        </CardContent>
      </Card>
    </>
  );
}

function FinancialProfileSection() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Financial Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="size-5" />
            Financial Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Monthly Income</Label>
              <Input type="number" defaultValue="8500" />
            </div>
            <div>
              <Label>Employment Status</Label>
              <Select defaultValue="fulltime">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fulltime">Full-time</SelectItem>
                  <SelectItem value="parttime">Part-time</SelectItem>
                  <SelectItem value="selfemployed">Self-employed</SelectItem>
                  <SelectItem value="unemployed">Unemployed</SelectItem>
                  <SelectItem value="retired">Retired</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Industry</Label>
              <Input defaultValue="Technology" />
            </div>
            <div>
              <Label>Years of Experience</Label>
              <Input type="number" defaultValue="8" />
            </div>
          </div>
          <Separator />
          <div>
            <h4 className="font-medium mb-3">Banking Information</h4>
            <div className="space-y-3">
              <div className="p-4 border rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Building className="size-8 text-gray-400" />
                  <div>
                    <div className="font-medium">Chase Bank</div>
                    <div className="text-sm text-gray-500">Checking •••• 4567</div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Remove
                </Button>
              </div>
              <Button variant="outline" className="w-full">
                <Building className="size-4 mr-2" />
                Add Bank Account
              </Button>
            </div>
          </div>
          <Button>Update Financial Profile</Button>
        </CardContent>
      </Card>
    </>
  );
}

function BaselinePreferencesSection() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Baseline Preferences</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="size-5" />
            Baseline Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Baseline Calculation Method</Label>
            <Select defaultValue="average">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="average">3-Month Average</SelectItem>
                <SelectItem value="median">3-Month Median</SelectItem>
                <SelectItem value="6month">6-Month Average</SelectItem>
                <SelectItem value="custom">Custom Period</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-gray-500 mt-2">
              This determines how your spending baseline is calculated
            </p>
          </div>
          <div>
            <Label>Baseline Update Frequency</Label>
            <Select defaultValue="monthly">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Auto-categorize transactions</Label>
              <p className="text-sm text-gray-500">
                Automatically categorize transactions using AI
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Include anomalies in baseline</Label>
              <p className="text-sm text-gray-500">
                Include anomalous transactions when calculating baseline
              </p>
            </div>
            <Switch />
          </div>
          <Button>Save Preferences</Button>
        </CardContent>
      </Card>
    </>
  );
}

function AlertSettingsSection() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Alert Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="size-5" />
            Alert Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {[
              { label: 'Anomaly Detection', description: 'Alert when unusual spending is detected' },
              { label: 'Goal Milestones', description: 'Celebrate when you reach goal milestones' },
              { label: 'Budget Warnings', description: 'Warn when approaching budget limits' },
              { label: 'Weekly Summary', description: 'Weekly financial summary email' },
              { label: 'Monthly Report', description: 'Detailed monthly financial report' },
            ].map((setting, idx) => (
              <div key={idx} className="flex items-center justify-between py-2">
                <div>
                  <Label>{setting.label}</Label>
                  <p className="text-sm text-gray-500">{setting.description}</p>
                </div>
                <Switch defaultChecked={idx < 3} />
              </div>
            ))}
          </div>
          <Separator />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Quiet Hours Start</Label>
              <Input type="time" defaultValue="22:00" />
            </div>
            <div>
              <Label>Quiet Hours End</Label>
              <Input type="time" defaultValue="08:00" />
            </div>
          </div>
          <div>
            <Label>Max Alerts Per Day</Label>
            <Input type="number" defaultValue="5" min="1" max="20" />
          </div>
          <div>
            <Label>Minimum Severity</Label>
            <Select defaultValue="info">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button>Save Alert Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}