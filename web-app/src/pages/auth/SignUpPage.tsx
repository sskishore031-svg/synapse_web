import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';
import { Button, Input } from '../../components/ui';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { ApiError } from '../../services/apiClient';

export function SignUpPage() {
  const { signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[A-Za-z0-9._%+-]+@gmail\.com$/i.test(cleanEmail)) {
      setErrorMsg('Please enter a valid @gmail.com address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Password and Confirm Password do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signup({
        name: cleanName,
        email: cleanEmail,
        phone: phone.trim() || undefined,
        password,
        confirm_password: confirmPassword,
      });
      showToast({
        title: 'Account Created!',
        description: 'Let us personalize your learning tracks.',
        variant: 'success',
      });
      navigate('/setup-profile', { replace: true });
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Unable to create account.';
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Create Account
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Register once to sync across SYNAPSE Web and Android.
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
        label="Full Name"
        type="text"
        autoComplete="name"
        placeholder="e.g., Tharun Kishore"
        value={name}
        onChange={(e) => setName(e.target.value)}
        leftIcon={<User className="h-4 w-4" />}
      />

      <Input
        label="Gmail Address"
        type="email"
        autoComplete="email"
        placeholder="student@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        leftIcon={<Mail className="h-4 w-4" />}
      />

      <Input
        label="Phone (Optional)"
        type="tel"
        autoComplete="tel"
        placeholder="+91 98765 43210"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        leftIcon={<Phone className="h-4 w-4" />}
      />

      <Input
        label="Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="new-password"
        placeholder="At least 6 characters"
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

      <Input
        label="Confirm Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="new-password"
        placeholder="Re-enter password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        leftIcon={<Lock className="h-4 w-4" />}
      />

      <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting}>
        Create Account
      </Button>

      <p className="text-center text-xs text-[var(--text-secondary)]">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-[#FF8C00] hover:text-[#FF5500]">
          Sign In
        </Link>
      </p>
    </form>
  );
}
