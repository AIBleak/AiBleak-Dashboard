import React from "react";
import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import MetricsGrid from "./MetricsGrid";
import ThreatMap from "./ThreatMap";
import SimulationPanel from "./SimulationPanel";
import VulnerabilityList from "./VulnerabilityList";
import ActivityFeed from "./ActivityFeed";
import ThreatSimulationTab from "./ThreatSimulation/ThreatSimulationTab";
import RiskAnalyticsTab from "./RiskAnalytics/RiskAnalyticsTab";
import IncidentReportsTab from "./IncidentReports/IncidentReportsTab";
import ComplianceTab from "./Compliance/ComplianceTab";
import TeamTab from "./Team/TeamTab";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderTabContent = () => {
    switch (activeTab) {
      case "simulation":
        return <ThreatSimulationTab />;
      case "analytics":
        return <RiskAnalyticsTab />;
      case "incidents":
        return <IncidentReportsTab />;
      case "compliance":
        return <ComplianceTab />;
      case "team":
        return <TeamTab />;
      default:
        return (
          <>
            <div className='mb-8'>
              <h2 className='text-2xl font-bold text-white mb-2'>
                Cybersecurity Command Center
              </h2>
              <p className='text-slate-400'>
                Monitor threats, run AI simulations, and analyze security
                posture in real-time
              </p>
            </div>

            <MetricsGrid />

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6'>
              <ThreatMap />
              <SimulationPanel />
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
              <VulnerabilityList />
              <ActivityFeed />
            </div>
          </>
        );
    }
  };

  return (
    <div className='min-h-screen bg-slate-900'>
      <Header />
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <main
        className={`pt-[100px] ${
          sidebarCollapsed ? "ml-16" : "ml-64"
        } min-h-screen transition-all duration-300`}
      >
        <div className='p-6'>
          <div className='max-w-7xl mx-auto'>{renderTabContent()}</div>
        </div>
      </main>
    </div>
  );
}
