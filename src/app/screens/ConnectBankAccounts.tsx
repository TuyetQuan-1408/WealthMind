import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Building, CheckCircle, AlertCircle, RefreshCw, Trash2, Plus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface ConnectedBank {
  id: string;
  name: string;
  logo: string;
  accountNumber: string;
  status: 'connected' | 'expired' | 'error';
  lastSync: string;
}

export default function ConnectBankAccounts() {
  const navigate = useNavigate();
  const [isOnboarding] = useState(window.location.pathname.includes('connect-bank'));
  const [connectedBanks, setConnectedBanks] = useState<ConnectedBank[]>([
    {
      id: '1',
      name: 'Chase Bank',
      logo: '🏦',
      accountNumber: '****4567',
      status: 'connected',
      lastSync: new Date().toISOString(),
    },
  ]);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectBank = () => {
    setIsConnecting(true);
    // Simulate Open Banking flow
    setTimeout(() => {
      const newBank: ConnectedBank = {
        id: Date.now().toString(),
        name: 'Bank of America',
        logo: '🏛️',
        accountNumber: `****${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'connected',
        lastSync: new Date().toISOString(),
      };
      setConnectedBanks([...connectedBanks, newBank]);
      setIsConnecting(false);
    }, 2000);
  };

  const handleDisconnect = (id: string) => {
    if (confirm('Are you sure you want to disconnect this bank account?')) {
      setConnectedBanks(connectedBanks.filter((bank) => bank.id !== id));
    }
  };

  const handleReAuthenticate = (id: string) => {
    alert('Redirecting to bank authentication...');
  };

  const handleContinue = () => {
    localStorage.setItem('onboarding_complete', 'true');
    navigate('/');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'default';
      case 'expired':
        return 'secondary';
      case 'error':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="size-4" />;
      case 'expired':
        return <AlertCircle className="size-4" />;
      case 'error':
        return <AlertCircle className="size-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="size-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-4">
            <Building className="size-8" />
          </div>
          <CardTitle className="text-2xl">
            {isOnboarding ? 'Connect Your Bank Accounts' : 'Manage Connected Banks'}
          </CardTitle>
          <p className="text-sm text-gray-500 mt-2">
            {isOnboarding
              ? 'Link your bank accounts to automatically track transactions and manage your finances'
              : 'Add or remove bank account connections'}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Connected Banks List */}
          {connectedBanks.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-medium text-sm text-gray-700">Connected Accounts</h3>
              {connectedBanks.map((bank) => (
                <Card key={bank.id} className="border-2">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="size-12 rounded-full bg-gray-100 flex items-center justify-center text-2xl">
                          {bank.logo}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{bank.name}</h4>
                            <Badge variant={getStatusColor(bank.status)}>
                              {getStatusIcon(bank.status)}
                              <span className="ml-1 capitalize">{bank.status}</span>
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500">Account {bank.accountNumber}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            Last synced: {formatDistanceToNow(new Date(bank.lastSync), { addSuffix: true })}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {bank.status === 'expired' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleReAuthenticate(bank.id)}
                          >
                            <RefreshCw className="size-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDisconnect(bank.id)}
                        >
                          <Trash2 className="size-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Connect Another Bank */}
          <Button
            onClick={handleConnectBank}
            variant="outline"
            className="w-full border-2 border-dashed border-blue-300 hover:border-blue-500 hover:bg-blue-50"
            disabled={isConnecting}
          >
            {isConnecting ? (
              <>
                <RefreshCw className="size-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Plus className="size-4 mr-2" />
                Connect Another Bank
              </>
            )}
          </Button>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-sm text-blue-900 mb-2">🔒 Secure Connection</h4>
            <p className="text-xs text-blue-700">
              We use bank-level encryption and never store your login credentials. Your data is
              protected by Open Banking standards.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {isOnboarding ? (
              <>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleContinue()}
                >
                  Skip for Now
                </Button>
                <Button
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                  onClick={() => handleContinue()}
                  disabled={connectedBanks.length === 0}
                >
                  Continue to Dashboard
                </Button>
              </>
            ) : (
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() => navigate(-1)}
              >
                Done
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
