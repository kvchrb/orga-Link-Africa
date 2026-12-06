import type { ComponentType, SVGProps } from 'react';
import {
  IconBudget,
  IconGoals,
  IconHabits,
  IconStats,
  IconToday,
} from '../ui/icons';

export type TabId = 'today' | 'habitudes' | 'budget' | 'objectifs' | 'stats';

export interface TabDef {
  id: TabId;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const TABS: TabDef[] = [
  { id: 'today', label: "Aujourd'hui", icon: IconToday },
  { id: 'habitudes', label: 'Habitudes', icon: IconHabits },
  { id: 'budget', label: 'Budget', icon: IconBudget },
  { id: 'objectifs', label: 'Objectifs', icon: IconGoals },
  { id: 'stats', label: 'Stats', icon: IconStats },
];
