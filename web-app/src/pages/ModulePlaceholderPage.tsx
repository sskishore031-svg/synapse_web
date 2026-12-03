import { Layers } from 'lucide-react';
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, EmptyState } from '../components/ui';

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
  endpointHint: string;
}

export function ModulePlaceholderPage({
  title,
  description,
  endpointHint,
}: ModulePlaceholderPageProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-xl">{title}</CardTitle>
          <Badge variant="neutral">Layout Ready</Badge>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <EmptyState
          icon={<Layers className="h-6 w-6" />}
          title={`${title} Module`}
          description={`Route and layout scaffolded. Will integrate with ${endpointHint} in the next phase.`}
        />
      </CardContent>
    </Card>
  );
}
