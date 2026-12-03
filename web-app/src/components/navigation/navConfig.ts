import {
  Award,
  BarChart3,
  BookOpen,
  Bot,
  FileText,
  HelpCircle,
  Home,
  Layers,
  Network,
  RotateCcw,
  Settings,
  User,
  Palette,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const SIDEBAR_NAV_GROUPS: NavGroup[] = [
  {
    title: 'Core',
    items: [
      { label: 'Home', to: '/home', icon: Home },
      { label: 'Learn', to: '/learn', icon: BookOpen },
      { label: 'Quiz', to: '/quiz', icon: HelpCircle },
      { label: 'Notes', to: '/notes', icon: FileText },
    ],
  },
  {
    title: 'AI & Study Tools',
    items: [
      { label: 'AI Tutor', to: '/ai-tutor', icon: Bot, badge: 'RAG' },
      { label: 'Mistake Vault', to: '/mistake-vault', icon: RotateCcw },
      { label: 'Flashcards', to: '/flashcards', icon: Layers },
      { label: 'BrainMap', to: '/brainmap', icon: Network },
    ],
  },
  {
    title: 'Insights & Account',
    items: [
      { label: 'Analytics', to: '/analytics', icon: BarChart3 },
      { label: 'Achievements', to: '/achievements', icon: Award },
      { label: 'Profile', to: '/profile', icon: User },
      { label: 'Settings', to: '/settings', icon: Settings },
      { label: 'Design System', to: '/design-system', icon: Palette },
    ],
  },
];

export const MOBILE_BOTTOM_NAV: NavItem[] = [
  { label: 'Home', to: '/home', icon: Home },
  { label: 'Learn', to: '/learn', icon: BookOpen },
  { label: 'Quiz', to: '/quiz', icon: HelpCircle },
  { label: 'Notes', to: '/notes', icon: FileText },
  { label: 'Profile', to: '/profile', icon: User },
];
