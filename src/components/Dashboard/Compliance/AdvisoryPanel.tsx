import React from "react";
import {
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  category: "security" | "compliance" | "performance" | "governance";
  impact: string;
  effort: "low" | "medium" | "high";
  timeline: string;
}

const recommendations: Recommendation[] = [
  {
    id: "1",
    title: "Implement Zero Trust Architecture",
    description:
      "Transition from perimeter-based security to zero trust model for enhanced protection",
    priority: "high",
    category: "security",
    impact: "Reduces breach risk by 80%",
    effort: "high",
    timeline: "6-12 months",
  },
  {
    id: "2",
    title: "Automate Compliance Reporting",
    description:
      "Deploy automated tools for continuous compliance monitoring and reporting",
    priority: "medium",
    category: "compliance",
    impact: "Reduces manual effort by 70%",
    effort: "medium",
    timeline: "2-3 months",
  },
  {
    id: "3",
    title: "Enhanced Threat Intelligence",
    description:
      "Integrate advanced threat intelligence feeds for proactive threat detection",
    priority: "high",
    category: "security",
    impact: "Improves threat detection by 60%",
    effort: "medium",
    timeline: "1-2 months",
  },
  {
    id: "4",
    title: "Security Metrics Dashboard",
    description:
      "Create executive dashboard for security KPIs and compliance metrics",
    priority: "low",
    category: "governance",
    impact: "Improves visibility and decision making",
    effort: "low",
    timeline: "2-4 weeks",
  },
];

const priorityColors = {
  high: "text-primary-end bg-primary-start/20 border-primary-end/20",
  medium: "text-yellow-400 bg-yellow-900/20 border-yellow-500/20",
  low: "text-green-400 bg-green-900/20 border-green-500/20",
};

const categoryIcons = {
  security: AlertTriangle,
  compliance: CheckCircle,
  performance: TrendingUp,
  governance: Lightbulb,
};

const effortColors = {
  low: "text-green-400",
  medium: "text-yellow-400",
  high: "text-red-400",
};

export default function AdvisoryPanel() {
  return (
    <div className='bg-slate-800 border border-slate-700 rounded-lg p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-white'>
          Security Advisory Recommendations
        </h3>
        <div className='flex items-center space-x-2'>
          <Lightbulb className='h-4 w-4 text-yellow-400' />
          <span className='text-sm text-slate-400'>AI-Powered Insights</span>
        </div>
      </div>

      <div className='space-y-4'>
        {recommendations.map((rec) => {
          const CategoryIcon = categoryIcons[rec.category];

          return (
            <div
              key={rec.id}
              className={`border rounded-lg p-4 transition-all hover:border-slate-500 ${
                priorityColors[rec.priority]
              }`}
            >
              <div className='flex items-start space-x-4'>
                <div className='p-2 bg-slate-700 rounded-lg'>
                  <CategoryIcon className='h-5 w-5 text-slate-300' />
                </div>

                <div className='flex-1'>
                  <div className='flex items-center justify-between mb-2'>
                    <h4 className='font-medium text-white'>{rec.title}</h4>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        priorityColors[rec.priority]
                      }`}
                    >
                      {rec.priority} priority
                    </span>
                  </div>

                  <p className='text-sm text-slate-400 mb-3'>
                    {rec.description}
                  </p>

                  <div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-xs'>
                    <div>
                      <p className='text-slate-500'>Impact</p>
                      <p className='text-slate-300'>{rec.impact}</p>
                    </div>
                    <div>
                      <p className='text-slate-500'>Effort</p>
                      <p className={`font-medium ${effortColors[rec.effort]}`}>
                        {rec.effort}
                      </p>
                    </div>
                    <div>
                      <p className='text-slate-500'>Timeline</p>
                      <p className='text-slate-300'>{rec.timeline}</p>
                    </div>
                    <div>
                      <p className='text-slate-500'>Category</p>
                      <p className='text-slate-300 capitalize'>
                        {rec.category}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='mt-4 pt-3 border-t border-slate-700 flex justify-end'>
                <button className='text-sm text-red-400 hover:text-red-300 transition-colors'>
                  View Implementation Guide
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className='mt-6 pt-4 border-t border-slate-700'>
        <div className='flex items-center justify-between text-sm'>
          <span className='text-slate-400'>Recommendations updated</span>
          <span className='text-white'>15 minutes ago</span>
        </div>
      </div>
    </div>
  );
}
