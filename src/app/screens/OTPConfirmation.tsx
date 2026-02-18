import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Mail, ArrowLeft } from 'lucide-react';

export default function OTPConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || 'your email';
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    setIsVerifying(true);
    // Simulate verification
    setTimeout(() => {
      navigate('/connect-bank');
    }, 1500);
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    // Simulate resend
    alert('A new verification code has been sent to your email.');
  };

  const isOtpComplete = otp.every((digit) => digit !== '');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="size-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-4">
            <Mail className="size-8" />
          </div>
          <CardTitle className="text-2xl">Verify Your Email</CardTitle>
          <p className="text-sm text-gray-500 mt-2">
            We've sent a 6-digit code to<br />
            <strong>{email}</strong>
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center gap-2">
            {otp.map((digit, index) => (
              <Input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="size-12 text-center text-xl font-semibold"
              />
            ))}
          </div>

          <Button
            onClick={handleVerify}
            disabled={!isOtpComplete || isVerifying}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            {isVerifying ? 'Verifying...' : 'Verify Email'}
          </Button>

          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              Didn't receive the code?{' '}
              <button
                onClick={handleResend}
                className="text-blue-600 hover:underline font-medium"
              >
                Resend
              </button>
            </p>
            <button
              onClick={() => navigate('/signup')}
              className="text-sm text-gray-600 hover:text-gray-900 flex items-center justify-center gap-1 mx-auto"
            >
              <ArrowLeft className="size-4" />
              Back to Sign Up
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
