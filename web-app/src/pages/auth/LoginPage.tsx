import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Button, Input } from '../../components/ui';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { ApiError } from '../../services/apiClient';

export function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/home';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedId = identifier.trim();
    if (!trimmedId) {
      setErrorMsg('Please enter your email or numeric User ID.');
      return;
    }
    if (!password) {
      setErrorMsg('Please enter your password.');
      return;
    }

    const isNumericId = /^\d+$/.test(trimmedId);
    if (!isNumericId && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedId)) {
      setErrorMsg('Please enter a valid email address or numeric User ID.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = isNumericId
        ? { user_id: Number(trimmedId), password }
        : { email: trimmedId.toLowerCase(), password };
      const loggedIn = await login(payload);
      showToast({
        title: `Welcome back${loggedIn?.name ? `, ${loggedIn.name}` : ''}!`,
        description: 'Your study workspace is synced.',
        variant: 'success',
      });
      navigate(fromPath, { replace: true });
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Unable to sign in. Please try again.';
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Sign In</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Use your SYNAPSE email or User ID to continue.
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

      <div className="space-y-4">
        <Input
          label="Email or User ID"
          type="text"
          autoComplete="username"
          placeholder="student@gmail.com or 1"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          leftIcon={<Mail className="h-4 w-4" />}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          leftIcon={<Lock className="h-4 w-4" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
        />
      </div>

      <div className="flex items-center justify-end">
        <Link
          to="/forgot-password"
          className="text-xs font-semibold text-[#FF8C00] hover:text-[#FF5500]"
        >
          Forgot password?
        </Link>
      </div>

      <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting}>
        Sign In
      </Button>

      <p className="text-center text-xs text-[var(--text-secondary)]">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="font-semibold text-[#FF8C00] hover:text-[#FF5500]">
          Create Account
        </Link>
      </p>
    </form>
  );
}
