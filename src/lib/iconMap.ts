import {
  Bot,
  Code,
  Layers,
  Database,
  Cloud,
  Wrench,
  Zap,
  Code2,
  Trophy,
  Rocket,
  Award,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Briefcase,
  Calendar,
  GraduationCap,
  Cpu,
  Server,
  Network,
  Boxes,
  ShieldCheck,
  Terminal,
  Radio,
  Workflow,
  Activity,
  GitBranch,
  Waypoints,
  Sparkles,
  LucideIcon
} from 'lucide-react';

// Map icon strings to Lucide React components
const iconMap: Record<string, LucideIcon> = {
  Bot,
  bot: Bot,
  Code,
  Layers,
  Database,
  Cloud,
  Wrench,
  Zap,
  Code2,
  Trophy,
  Rocket,
  Award,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Briefcase,
  Calendar,
  GraduationCap,
  Cpu,
  Server,
  Network,
  Boxes,
  ShieldCheck,
  Terminal,
  Radio,
  Workflow,
  Activity,
  GitBranch,
  Waypoints,
  Sparkles,
};

/**
 * Get Lucide icon component from string name
 * @param iconName - String name of the icon (e.g., "Code", "Database")
 * @returns Lucide icon component or Code as fallback
 */
export function getIcon(iconName: string): LucideIcon {
  return iconMap[iconName] || Code;
}

export { iconMap };
