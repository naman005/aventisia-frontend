import React from 'react';
import { Bell, Search, ChevronDown, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

interface TopbarProps {
  onMenuClick: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const Topbar: React.FC<TopbarProps> = ({ onMenuClick, collapsed, onToggleCollapse }) => {
  return (
    <header className="h-14 bg-[#1E1B4B] flex items-center justify-between px-3 sm:px-4 flex-shrink-0 z-40">
      {/* Left: Hamburger (mobile) | Collapse toggle (md+) | Logo | Workspace */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuClick}
          className="md:hidden text-gray-300 hover:text-white p-1.5 rounded transition-colors flex-shrink-0"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        {/* Desktop collapse toggle */}
        <button
          onClick={onToggleCollapse}
          className="hidden md:flex text-gray-300 hover:text-white p-1.5 rounded transition-colors flex-shrink-0"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#4F46E5] rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              <path d="M3 9C3 5.686 5.686 3 9 3s6 2.686 6 6-2.686 6-6 6-6-2.686-6-6z" stroke="white" strokeWidth="1.5" />
              <path d="M6 9h6M9 6v6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-white font-semibold text-sm sm:text-base tracking-wide hidden xs:block sm:block">
            Worcspace
          </span>
        </div>

        {/* Workspace selector — hidden on very small screens */}
        <button className="hidden sm:flex items-center gap-1.5 bg-[#2d2a5e] hover:bg-[#363370] text-white text-xs sm:text-sm px-2 sm:px-3 py-1.5 rounded-md transition-colors flex-shrink-0">
          <span className="truncate max-w-[80px] sm:max-w-none">Worcspace 1</span>
          <ChevronDown size={13} className="text-gray-300 flex-shrink-0" />
        </button>
      </div>

      {/* Center: Search — hidden on mobile, visible md+ */}
      <div className="hidden md:flex flex-1 max-w-xs lg:max-w-md mx-4 lg:mx-8">
        <div className="relative flex items-center w-full">
          <Search size={13} className="absolute left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-[#2d2a5e] text-white text-sm placeholder-gray-400 pl-8 pr-10 lg:pr-12 py-1.5 rounded-md border border-[#3d3a6e] focus:outline-none focus:border-[#4F46E5] transition-colors"
            readOnly
          />
          <span className="absolute right-3 text-gray-400 text-xs font-mono border border-[#4a4880] rounded px-1 py-0.5 hidden lg:block">
            ⌘K
          </span>
        </div>
      </div>

      {/* Right: Search icon (mobile) | Bell | Avatar */}
      <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
        {/* Search icon on mobile */}
        <button className="md:hidden text-gray-300 hover:text-white transition-colors p-1.5 rounded">
          <Search size={18} />
        </button>
        <button className="text-gray-300 hover:text-white transition-colors p-1 rounded">
          <Bell size={17} sm-size={18} />
        </button>
        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#4F46E5] rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
          GK
        </div>
      </div>
    </header>
  );
};

export default Topbar;
