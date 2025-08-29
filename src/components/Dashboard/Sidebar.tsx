import React from "react";
import {
  LayoutDashboard,
  Target,
  BarChart3,
  FileText,
  Shield,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const menuItems = [
  { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { id: "simulation", label: "Threat Simulation", icon: Target },
  { id: "analytics", label: "Risk Analytics", icon: BarChart3 },
  { id: "incidents", label: "Incident Reports", icon: FileText },
  { id: "compliance", label: "Compliance & Advisory", icon: Shield },
  { id: "team", label: "Team & Operations", icon: Users },
];

export default function Sidebar({
  activeTab,
  onTabChange,
  isCollapsed,
  onToggleCollapse,
}: SidebarProps) {
  return (
    <div
      className={`fixed top-[72px] bottom-0 left-0 bg-slate-900 border-r border-slate-700 transition-all duration-300 overflow-y-auto ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      <div className='p-4'>
        <div className='flex items-center justify-between'>
          {!isCollapsed && (
            <div className='flex items-center space-x-2'>
              <img src='/favicon.ico' alt='Logo' className='h-20 w-20' />
              <div>
                <h1 className='text-lg font-bold text-white'>AiBleak</h1>
                <p className='text-xs text-slate-400'>Offensive AI</p>
              </div>
            </div>
          )}
          <button
            onClick={onToggleCollapse}
            className='p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors'
          >
            {isCollapsed ? (
              <ChevronRight className='h-5 w-5' />
            ) : (
              <ChevronLeft className='h-5 w-5' />
            )}
          </button>
        </div>
      </div>

      <nav className='mt-8'>
        <div className='px-2 space-y-1'>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-all ${
                  isActive
                    ? "bg-primary-gradient text-white"
                    : "text-slate-300 hover:text-white hover:bg-slate-800"
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon
                  className={`h-5 w-5 ${isCollapsed ? "mx-auto" : "mr-3"}`}
                />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
