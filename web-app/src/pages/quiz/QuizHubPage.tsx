import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle, RefreshCw, RotateCcw, Timer } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeaderCell,
  TableRow,
  TableSkeleton,
} from '../../components/ui';
import { quizService } from '../../services';
import { ApiError } from '../../services/apiClient';
import { QUIZ_SUBJECTS } from '../../data/quizQuestionBank';

interface QuizRecordRow {
  id: number;
  subject_id: string;
  score: number;
  total_questions: number;
  score_percentage?: number;
  completed_at?: string;
}

export function QuizHubPage() {
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [averageScore, setAverageScore] = useState(0);
  const [records, setRecords] = useState<QuizRecordRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const loadQuizStats = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await quizService.getQuizSubjects();
      setTotalAttempts(Number(res?.total_attempts ?? 0));
      setAverageScore(Number(res?.average_score ?? 0));
      setRecords(Array.isArray(res?.records) ? res.records.slice(0, 10) : []);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load quiz history.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQuizStats();
  }, [loadQuizStats]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Quiz Hub &amp; Timed Practice
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            Every quiz runs a 10:00 countdown timer and syncs scores directly to MySQL.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="h-3.5 w-3.5" />} onClick={loadQuizStats}>
            Refresh
          </Button>
          <Link to="/mistake-vault">
            <Button variant="outline" size="sm" leftIcon={<RotateCcw className="h-3.5 w-3.5 text-[#FF5500]" />}>
              Mistake Vault
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Quiz Attempts" value={totalAttempts} icon={<HelpCircle className="h-5 w-5" />} />
        <StatCard label="Average Score" value={`${averageScore}%`} icon={<Timer className="h-5 w-5" />} />
        <Card className="flex flex-col justify-between p-5">
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)]">Mixed Placement Quiz</p>
            <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">10 Adaptive Questions · 10:00</p>
          </div>
          <Link to="/quiz/MIXED/1" className="mt-3 block">
            <Button className="w-full" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
              Start Mixed Quiz
            </Button>
          </Link>
        </Card>
      </div>

      {/* Subject Quiz Picker */}
      <Card>
        <CardHeader>
          <CardTitle>Choose a Subject Quiz</CardTitle>
          <CardDescription>10-minute timed MCQ assessment with instant answer review</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {QUIZ_SUBJECTS.map((sub) => (
            <Link
              key={sub.id}
              to={`/quiz/${sub.id}/1`}
              className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 transition-all hover:border-[#FF5500]"
            >
              <div>
                <Badge variant="amber">10:00 Timed</Badge>
                <p className="mt-2.5 text-sm font-bold text-[var(--text-primary)] group-hover:text-[#FF5500]">
                  {sub.short}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">{sub.name}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#FF8C00]">
                Start Quiz <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </CardContent>
      </Card>

      {/* Recent Quiz Records */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-[var(--text-primary)]">Recent Quiz Records</h3>
        {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}
        {isLoading ? (
          <TableSkeleton rows={4} />
        ) : (
          <Table>
            <TableHead>
              <tr>
                <TableHeaderCell>Subject</TableHeaderCell>
                <TableHeaderCell>Score</TableHeaderCell>
                <TableHeaderCell>Percentage</TableHeaderCell>
                <TableHeaderCell>Completed At</TableHeaderCell>
              </tr>
            </TableHead>
            <TableBody>
              {records.length === 0 ? (
                <TableEmpty colSpan={4} message="No quiz records found yet." />
              ) : (
                records.map((rec) => {
                  const pct =
                    rec.score_percentage ??
                    (rec.total_questions > 0 ? Math.round((rec.score / rec.total_questions) * 100) : 0);
                  return (
                    <TableRow key={rec.id}>
                      <TableCell className="font-semibold uppercase">{rec.subject_id}</TableCell>
                      <TableCell>
                        {rec.score} / {rec.total_questions}
                      </TableCell>
                      <TableCell>
                        <Badge variant={pct >= 70 ? 'success' : pct >= 40 ? 'warning' : 'danger'}>
                          {pct}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-[var(--text-muted)]">
                        {rec.completed_at || 'Recent'}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
