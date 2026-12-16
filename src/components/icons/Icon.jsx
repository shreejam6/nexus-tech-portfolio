import {
  AppWindow, ArrowUpRight, BellRing, Bot, Briefcase, Building2, Cable, CalendarCheck, ChartColumnBig, ChartPie, CodeXml, Compass,
  Contact, Eye, Globe, GraduationCap, Handshake, Heart, House, Inbox, Kanban, Layers, LayoutDashboard, Lightbulb,
  ListChecks, MessagesSquare, Network, Package, PenTool, Puzzle, Repeat, Rocket, Scale, Share2, ShieldCheck, ShoppingBag,
  Smartphone, Sparkles, Tags, Target, UsersRound, Workflow,
} from 'lucide-react'

/**
 * Icon registry: data files reference icons by name (string) so content
 * stays serialisable and CMS-friendly. Add new icons here when needed.
 */
const registry = {
  AppWindow, ArrowUpRight, BellRing, Bot, Briefcase, Building2, Cable, CalendarCheck, ChartColumnBig, ChartPie, CodeXml, Compass,
  Contact, Eye, Globe, GraduationCap, Handshake, Heart, House, Inbox, Kanban, Layers, LayoutDashboard, Lightbulb,
  ListChecks, MessagesSquare, Network, Package, PenTool, Puzzle, Repeat, Rocket, Scale, Share2, ShieldCheck, ShoppingBag,
  Smartphone, Sparkles, Tags, Target, UsersRound, Workflow,
}

export default function Icon({ name, ...props }) {
  const Cmp = registry[name] ?? Sparkles
  return <Cmp aria-hidden="true" strokeWidth={1.75} {...props} />
}
