import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Reset Password</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {sent
            ? 'Check your email for the reset link'
            : 'Enter your email to receive a reset link'}
        </p>
      </div>

      {!sent ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-4"
        >
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                className="w-full h-11 pl-10 pr-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                placeholder="hello@example.com"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-foreground text-background py-3 text-sm font-medium hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            Send Reset Link <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      ) : (
        <Link
          to="/otp"
          className="w-full rounded-full bg-foreground text-background py-3 text-sm font-medium hover:opacity-90 transition-all flex items-center justify-center gap-2"
        >
          Enter OTP <ArrowRight className="h-4 w-4" />
        </Link>
      )}

      <Link
        to="/login"
        className="flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mt-6"
      >
        <ArrowLeft className="h-4 w-4" /> Back to login
      </Link>
    </div>
  );
}
