import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Mail } from 'lucide-react';
import { Button, Input } from '../../components/ui';
import { authService } from '../../services/authService';
import { ApiError } from '../../services/apiClient';

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const clean = identifier.trim();
    if (!clean) {
      setErrorMsg('Please enter your registered Gmail address or User ID.');
      return;
    }

    const isNumeric = /^\d+$/.test(clean);
    if (!isNumeric && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setErrorMsg('Please enter a valid email format or numeric User ID.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = isNumeric ? { user_id: Number(clean) } : { email: clean.toLowerCase() };
      const res = await authService.forgotPassword(payload);
      navigate('/reset-password', {
        state: {
          email: res.email || (isNumeric ? '' : clean.toLowerCase()),
          user_id: res.user_id || (isNumeric ? Number(clean) : undefined),
          name: res.name,
        },
      });
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Account lookup failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleVerify} className="space-y-5" noValidate>
      <div>
        <Link
          to="/login"
          className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Forgot Password
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Verify your registered Gmail address or User ID to set a new password directly.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-400"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <Input
        label="Registered Gmail or User ID"
        type="text"
        placeholder="student@gmail.com or 1"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        leftIcon={<Mail className="h-4 w-4" />}
      />

      <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting}>
        Verify Account
      </Button>
    </form>
  );
}
