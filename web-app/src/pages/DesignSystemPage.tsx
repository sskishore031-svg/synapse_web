import { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  HelpCircle,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardSkeleton,
  ConfirmDialog,
  Dialog,
  EmptyState,
  Input,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
  TableSkeleton,
  Textarea,
} from '../components/ui';
import { useToast } from '../hooks/useToast';

export function DesignSystemPage() {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [showSkeletons, setShowSkeletons] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge variant="accent">Sunset Amber &amp; Orange System</Badge>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            SYNAPSE AI Web Design System
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Desktop, tablet, and mobile-adapted UI components matching the Android brand tokens.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => setShowSkeletons((s) => !s)}>
            {showSkeletons ? 'Hide Skeletons' : 'Preview Skeletons'}
          </Button>
          <Button
            size="sm"
            leftIcon={<Sparkles className="h-3.5 w-3.5" />}
            onClick={() =>
              showToast({
                title: 'Progress Synced',
                description: 'All lessons and quiz scores are up to date.',
                variant: 'success',
              })
            }
          >
            Trigger Toast
          </Button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {showSkeletons ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : (
          <>
            <StatCard label="Study Streak" value="7 Days" hint="Keep going today" icon={<Flame className="h-5 w-5" />} />
            <StatCard label="Lessons Completed" value="24 / 40" hint="60% overall mastery" icon={<BookOpen className="h-5 w-5" />} />
            <StatCard label="Quiz Accuracy" value="84%" hint="Last 10 timed quizzes" icon={<HelpCircle className="h-5 w-5" />} />
            <StatCard label="Badges Earned" value="5 / 8" hint="Placement track" icon={<Award className="h-5 w-5" />} />
          </>
        )}
      </section>

      {/* Buttons & Badges */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Buttons &amp; Actions</CardTitle>
            <CardDescription>Primary Sunset Orange (#FF5500), secondary, outline, ghost, and danger states.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />}>
                Delete
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button isLoading>Syncing</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Badges, Dialogs &amp; Notifications</CardTitle>
            <CardDescription>Status indicators, modals, and toast triggers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="accent">Python Track</Badge>
              <Badge variant="amber">10:00 Timed</Badge>
              <Badge variant="success">Completed</Badge>
              <Badge variant="warning">Review Due</Badge>
              <Badge variant="danger">Mistake Vault</Badge>
              <Badge variant="neutral">Offline Ready</Badge>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Button variant="secondary" size="sm" onClick={() => setModalOpen(true)}>
                Open Modal Dialog
              </Button>
              <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
                Open Confirm Dialog
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  showToast({
                    title: 'Quiz Reminder',
                    description: 'You have 3 items waiting in Mistake Vault.',
                    variant: 'warning',
                  })
                }
              >
                Warning Toast
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inputs & Table */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Form Inputs</CardTitle>
            <CardDescription>Consistent spacing, focus rings, and validation states.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Search Topics"
              placeholder="Search Python, SQL Joins, DSA..."
              leftIcon={<Search className="h-4 w-4" />}
            />
            <Input
              label="Study Goal"
              defaultValue="25 min / day"
              helperText="Synced with your Android profile settings."
            />
            <Input
              label="Invalid Field Example"
              defaultValue="abc"
              error="Please enter a valid email address."
            />
            <Textarea label="Quick Study Note" placeholder="Write a concise summary..." />
          </CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-3">
          {showSkeletons ? (
            <TableSkeleton rows={4} />
          ) : (
            <Table>
              <TableHead>
                <tr>
                  <TableHeaderCell>Subject</TableHeaderCell>
                  <TableHeaderCell>Module</TableHeaderCell>
                  <TableHeaderCell>Score</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                </tr>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell className="font-semibold">Python</TableCell>
                  <TableCell>Polymorphism &amp; OOP</TableCell>
                  <TableCell>9 / 10</TableCell>
                  <TableCell>
                    <Badge variant="success">
                      <CheckCircle2 className="h-3 w-3" /> Passed
                    </Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-semibold">SQL &amp; DBMS</TableCell>
                  <TableCell>JOINs &amp; GROUP BY</TableCell>
                  <TableCell>8 / 10</TableCell>
                  <TableCell>
                    <Badge variant="accent">Mastered</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-semibold">DSA</TableCell>
                  <TableCell>Binary Search &amp; Trees</TableCell>
                  <TableCell>5 / 10</TableCell>
                  <TableCell>
                    <Badge variant="warning">Needs Review</Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          )}

          <EmptyState
            icon={<BookOpen className="h-6 w-6" />}
            title="Ready for Feature Development"
            description="Design tokens, reusable UI components, responsive layouts, and all application routes are configured."
          />
        </div>
      </div>

      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Custom Subject"
        description="Example modal dialog adapting cleanly across screen sizes."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setModalOpen(false);
                showToast({ title: 'Subject Added', variant: 'success' });
              }}
            >
              Save Subject
            </Button>
          </>
        }
      >
        <Input label="Subject Name" placeholder="e.g., System Design" />
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          showToast({ title: 'Confirmed action', variant: 'info' });
        }}
        title="Remove Item?"
        description="This action cannot be undone. Are you sure you want to proceed?"
        confirmLabel="Remove"
        variant="danger"
      />
    </div>
  );
}
