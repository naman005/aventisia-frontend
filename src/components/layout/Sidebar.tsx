import React from 'react';
import {
  Bot,
  Cpu,
  Library,
  FileText,
  Monitor,
  ListOrdered,
  Zap,
  Briefcase,
  Play,
  Shield,
  BookOpen,
  KeyRound,
  Users,
  Plug,
  UserCog,
  X,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    title: 'MY PROJECTS',
    items: [
      { id: 'agents', label: 'Agents', icon: <Bot size={16} /> },
      { id: 'ai-models', label: 'AI Models', icon: <Cpu size={16} /> },
      { id: 'library', label: 'Library', icon: <Library size={16} /> },
    ],
  },
  {
    title: 'ORCHESTRATOR',
    items: [
      { id: 'published', label: 'Published', icon: <FileText size={16} /> },
      { id: 'machines', label: 'Machines', icon: <Monitor size={16} /> },
      { id: 'queues', label: 'Queues', icon: <ListOrdered size={16} /> },
      { id: 'triggers', label: 'Triggers', icon: <Zap size={16} /> },
      { id: 'jobs', label: 'Jobs', icon: <Briefcase size={16} /> },
      { id: 'executions', label: 'Executions', icon: <Play size={16} /> },
      { id: 'vault', label: 'Vault', icon: <Shield size={16} /> },
      { id: 'knowledge-base', label: 'Knowledge Base', icon: <BookOpen size={16} />, active: true },
      { id: 'key-store', label: 'Key Store', icon: <KeyRound size={16} /> },
    ],
  },
  {
    title: 'ADMIN',
    items: [
      { id: 'tenant', label: 'Tenant', icon: <Users size={16} /> },
      { id: 'integrations', label: 'Integrations', icon: <Plug size={16} /> },
      { id: 'audit-logs', label: 'Audit Logs', icon: <UserCog size={16} /> },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, mobileOpen, onMobileClose }) => {
  const renderNav = (showLabels: boolean) => (
    <nav className="flex-1 py-4 overflow-y-auto scrollbar-hide">
      {navSections.map((section) => (
        <div key={section.title} className="mb-4">
          {/* Section title: hidden when collapsed (icon-only), shown as dot separator */}
          {showLabels ? (
            <p className="text-[10px] font-semibold text-gray-400 tracking-widest px-4 mb-1.5 uppercase">
              {section.title}
            </p>
          ) : (
            <div className="mx-auto w-4 h-px bg-gray-200 mb-2 mt-1" />
          )}

          {section.items.map((item) => (
            <button
              key={item.id}
              title={!showLabels ? item.label : undefined}
              className={`w-full flex items-center transition-colors relative
                ${showLabels ? 'gap-2.5 px-4 py-2 text-sm' : 'justify-center py-2.5'}
                ${item.active
                  ? 'text-[#4F46E5] bg-[#EEF2FF] font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
            >
              {item.active && showLabels && (
                <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#4F46E5] rounded-r" />
              )}
              {item.active && !showLabels && (
                <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#4F46E5] rounded-r" />
              )}
              <span className={`flex-shrink-0 ${item.active ? 'text-[#4F46E5]' : 'text-gray-500'}`}>
                {item.icon}
              </span>
              {showLabels && <span className="truncate">{item.label}</span>}
            </button>
          ))}
        </div>
      ))}
    </nav>
  );

  return (
    <>
      {/* ── MOBILE: full-width drawer (slides in from left, z-40) ── */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200
          flex flex-col z-40 transform transition-transform duration-300 ease-in-out
          md:hidden
          ${mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
        `}
      >
        {/* Mobile drawer header */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-gray-100 bg-[#1E1B4B] flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#4F46E5] rounded-lg flex items-center justify-center">
              <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
                <path d="M3 9C3 5.686 5.686 3 9 3s6 2.686 6 6-2.686 6-6 6-6-2.686-6-6z" stroke="white" strokeWidth="1.5" />
                <path d="M6 9h6M9 6v6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-white font-semibold text-sm">Worcspace</span>
          </div>
          <button
            onClick={onMobileClose}
            className="text-gray-300 hover:text-white p-1 rounded transition-colors"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>
        {renderNav(true)}
      </aside>

      {/* ── DESKTOP: static sidebar (icon-only when collapsed, full when not) ── */}
      <aside
        className={`
          hidden md:flex flex-col bg-white border-r border-gray-200
          flex-shrink-0 overflow-hidden transition-all duration-300 ease-in-out
          ${collapsed ? 'w-14' : 'w-56'}
        `}
      >
        {renderNav(!collapsed)}
      </aside>
    </>
  );
};

export default Sidebar;
