import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Lock, Mail } from 'lucide-react';
import { Button, Input } from '../../components/ui';
import { authService } from '../../services/authService';
import { useToast } from '../../hooks/useToast';
import { ApiError } from '../../services/apiClient';

interface ResetLocationState {
  email?: string;
  user_id?: number;
  name?: string;
}

export function ResetPasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const state = (location.state as ResetLocationState | null) ?? {};

  const [email, setEmail] = useState(state.email || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleReset = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() && !state.user_id) {
      setErrorMsg('Please enter your registered email address.');
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('New Password and Confirm Password do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.resetPassword({
        email: email.trim() ? email.trim().toLowerCase() : undefined,
        user_id: state.user_id,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      showToast({
        title: 'Password Updated',
        description: 'You can now sign in with your new password.',
        variant: 'success',
      });
      navigate('/login', { replace: true });
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to reset password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleReset} className="space-y-4" noValidate>
      <div>
        <Link
          to="/forgot-password"
          className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Reset Password
        </h1>
        {state.name ? (
          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> Account verified for {state.name}
          </p>
        ) : (
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Enter your email and choose a new password.
          </p>
        )}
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
        label="Registered Email"
        type="email"
        placeholder="student@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        leftIcon={<Mail className="h-4 w-4" />}
      />

      <Input
        label="New Password"
        type="password"
        placeholder="At least 6 characters"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        leftIcon={<Lock className="h-4 w-4" />}
      />

      <Input
        label="Confirm New Password"
        type="password"
        placeholder="Re-enter new password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        leftIcon={<Lock className="h-4 w-4" />}
      />

      <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting}>
        Update Password
      </Button>
    </form>
  );
}
