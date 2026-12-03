import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Bot, HelpCircle, Sparkles } from 'lucide-react';
import { Badge, Button } from '../../components/ui';

export function WelcomePage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Badge variant="accent">
          <Sparkles className="h-3 w-3" /> Welcome to SYNAPSE AI
        </Badge>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Your Placement &amp; Study Hub
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Sign in with your existing SYNAPSE Android account or create a new student profile to sync lessons, quizzes, and notes across devices.
        </p>
      </div>

      <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 text-xs text-[var(--text-secondary)]">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-4 w-4 text-[#FF5500]" />
          <span>Interactive CS, Python, SQL, Java &amp; Aptitude tracks</span>
        </div>
        <div className="flex items-center gap-2.5">
          <HelpCircle className="h-4 w-4 text-[#FF5500]" />
          <span>10-minute timed quizzes &amp; Mistake Vault review</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Bot className="h-4 w-4 text-[#FF5500]" />
          <span>Local Python LLM AI Tutor for instant explanations</span>
        </div>
      </div>

      <div className="space-y-3">
        <Link to="/login" className="block">
          <Button className="w-full" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
            Sign In to Account
          </Button>
        </Link>
        <Link to="/signup" className="block">
          <Button variant="outline" className="w-full" size="lg">
            Create New Student Account
          </Button>
        </Link>
      </div>
    </div>
  );
}
