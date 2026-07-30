import { useState, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function OtpPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (i: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[i] = value;
    setOtp(newOtp);
    if (value && i < 5) refs.current[i + 1]?.focus();
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Enter OTP</h1>
        <p className="text-sm text-muted-foreground mt-1">
          We've sent a 6-digit code to your email
        </p>
      </div>

      <div className="flex justify-center gap-2 mb-6">
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            className="h-12 w-11 rounded-lg border border-border/50 bg-background text-center text-lg font-semibold outline-none focus:border-foreground/30 transition-colors"
            maxLength={1}
          />
        ))}
      </div>

      <button className="w-full rounded-full bg-foreground text-background py-3 text-sm font-medium hover:opacity-90 transition-all flex items-center justify-center gap-2">
        Verify OTP <ArrowRight className="h-4 w-4" />
      </button>

      <Link
        to="/forgot-password"
        className="flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mt-6"
      >
        <ArrowLeft className="h-4 w-4" /> Resend code
      </Link>
    </div>
  );
}
