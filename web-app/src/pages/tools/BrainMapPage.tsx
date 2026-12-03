import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, HelpCircle, Network, RefreshCw } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardSkeleton,
  EmptyState,
  StatCard,
} from '../../components/ui';
import { toolsService } from '../../services';
import { ApiError } from '../../services/apiClient';

interface BrainNode {
  id: string;
  title?: string;
  name?: string;
  subject_id?: string | number;
  percentage?: number;
  chaptersCompleted?: number;
  totalChapters?: number;
}

interface BrainMapSummary {
  totalSubjectsStudied?: number;
  totalSubjectsAvailable?: number;
  totalChaptersCompleted?: number;
  totalChaptersAvailable?: number;
  averageQuizScore?: number;
  overallKnowledgePercentage?: number;
  overallKnowledgeText?: string;
  strongestSubject?: string;
  weakestSubject?: string;
}

export function BrainMapPage() {
  const [summary, setSummary] = useState<BrainMapSummary | null>(null);
  const [nodes, setNodes] = useState<BrainNode[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const loadBrainMap = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await toolsService.getBrainMap();
      const data = res?.data || res;
      setSummary(data?.summary || null);
      setNodes(Array.isArray(data?.nodes) ? data.nodes : []);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load BrainMap.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBrainMap();
  }, [loadBrainMap]);

  if (errorMsg && nodes.length === 0) {
    return (
      <Card className="p-8">
        <EmptyState
          icon={<Network className="h-6 w-6" />}
          title="Unable to Load BrainMap"
          description={errorMsg}
          action={<Button onClick={loadBrainMap}>Retry</Button>}
        />
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            BrainMap Knowledge Graph
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            {summary?.overallKnowledgeText || 'Subject mastery and knowledge connections.'}
          </p>
        </div>
        <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="h-3.5 w-3.5" />} onClick={loadBrainMap}>
          Refresh
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Overall Knowledge"
          value={`${summary?.overallKnowledgePercentage ?? 0}%`}
          icon={<Network className="h-5 w-5" />}
        />
        <StatCard
          label="Chapters Completed"
          value={`${summary?.totalChaptersCompleted ?? 0} / ${summary?.totalChaptersAvailable ?? 0}`}
          icon={<BookOpen className="h-5 w-5" />}
        />
        <StatCard
          label="Average Quiz Score"
          value={`${summary?.averageQuizScore ?? 0}%`}
          icon={<HelpCircle className="h-5 w-5" />}
        />
        <StatCard
          label="Strongest Subject"
          value={summary?.strongestSubject || '—'}
          hint={summary?.weakestSubject ? `Focus next: ${summary.weakestSubject}` : undefined}
          icon={<Award className="h-5 w-5" />}
        />
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {nodes.map((node) => {
            const pct = node.percentage ?? 0;
            return (
              <Card key={node.id} interactive>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{node.title || node.name || `Subject ${node.id}`}</CardTitle>
                    <Badge variant={pct >= 70 ? 'success' : pct > 0 ? 'accent' : 'neutral'}>
                      {pct}%
                    </Badge>
                  </div>
                  <CardDescription>
                    {node.chaptersCompleted ?? 0} / {node.totalChapters ?? 5} chapters mastered
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-elevated)]">
                    <div
                      className="h-full rounded-full bg-[#FF5500]"
                      style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                    />
                  </div>
                  <Link to={`/learn/${node.subject_id || node.id}`} className="block">
                    <Button variant="outline" size="sm" className="w-full">
                      Explore Subject
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
