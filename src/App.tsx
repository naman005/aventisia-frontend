import React, { useState, useEffect } from 'react';
import Topbar from './components/layout/Topbar';
import Sidebar from './components/layout/Sidebar';
import KnowledgeBasePage from './components/knowledge-base/KnowledgeBasePage';

const App: React.FC = () => {
  // mobile: full-screen drawer (hidden by default)
  // md (768-1023px): icon-only collapsed sidebar
  // lg (1024px+): full label sidebar
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setCollapsed(false);
        setMobileSidebarOpen(false);
      } else if (window.innerWidth >= 768) {
        setCollapsed(true);
        setMobileSidebarOpen(false);
      } else {
        setCollapsed(false);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      <Topbar
        onMenuClick={() => setMobileSidebarOpen((v) => !v)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
      />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile backdrop */}
        {mobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-30 md:hidden"
            onClick={() => setMobileSidebarOpen(false)}
          />
        )}

        <Sidebar
          collapsed={collapsed}
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() => setMobileSidebarOpen(false)}
        />

        <main className="flex flex-col flex-1 overflow-hidden bg-white min-w-0">
          <KnowledgeBasePage />
        </main>
      </div>
    </div>
  );
};

export default App;
