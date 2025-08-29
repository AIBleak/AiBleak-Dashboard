import React, { useState } from "react";
import { CheckCircle, Circle, AlertTriangle, Info } from "lucide-react";

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: "iso" | "gdpr" | "nist" | "sox";
  priority: "high" | "medium" | "low";
  completed: boolean;
  impact: string;
}

const initialChecklist: ChecklistItem[] = [
  {
    id: "1",
    title: "Implement Multi-Factor Authentication",
    description:
      "Deploy MFA across all administrative accounts and critical systems",
    category: "iso",
    priority: "high",
    completed: true,
    impact: "Reduces unauthorized access risk by 99.9%",
  },
  {
    id: "2",
    title: "Data Encryption at Rest",
    description:
      "Ensure all sensitive data is encrypted using AES-256 or equivalent",
    category: "gdpr",
    priority: "high",
    completed: true,
    impact: "Protects data confidentiality and meets GDPR requirements",
  },
  {
    id: "3",
    title: "Regular Security Awareness Training",
    description: "Conduct quarterly security training for all employees",
    category: "nist",
    priority: "medium",
    completed: false,
    impact: "Reduces human error incidents by 70%",
  },
  {
    id: "4",
    title: "Incident Response Plan Testing",
    description: "Test incident response procedures quarterly",
    category: "iso",
    priority: "high",
    completed: false,
    impact: "Improves response time by 60% during actual incidents",
  },
  {
    id: "5",
    title: "Access Control Review",
    description: "Review and update user access permissions monthly",
    category: "sox",
    priority: "medium",
    completed: true,
    impact: "Ensures principle of least privilege compliance",
  },
  {
    id: "6",
    title: "Vulnerability Scanning",
    description: "Perform automated vulnerability scans weekly",
    category: "nist",
    priority: "high",
    completed: false,
    impact: "Identifies 95% of known vulnerabilities",
  },
];

const categoryColors = {
  iso: "text-blue-400 bg-blue-900/20",
  gdpr: "text-green-400 bg-green-900/20",
  nist: "text-purple-400 bg-purple-900/20",
  sox: "text-orange-400 bg-orange-900/20",
};

const priorityColors = {
  high: "text-red-400",
  medium: "text-yellow-400",
  low: "text-green-400",
};

export default function SecurityChecklist() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>(initialChecklist);
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all");
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | "iso" | "gdpr" | "nist" | "sox"
  >("all");

  const toggleItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const filteredChecklist = checklist.filter((item) => {
    const statusMatch =
      filter === "all" ||
      (filter === "completed" && item.completed) ||
      (filter === "pending" && !item.completed);
    const categoryMatch =
      categoryFilter === "all" || item.category === categoryFilter;
    return statusMatch && categoryMatch;
  });

  const completedCount = checklist.filter((item) => item.completed).length;
  const completionRate = Math.round((completedCount / checklist.length) * 100);

  return (
    <div className='bg-slate-800 border border-slate-700 rounded-lg p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-white'>
          Security Standards Checklist
        </h3>
        <div className='text-right'>
          <p className='text-2xl font-bold text-white'>
            {completedCount}/{checklist.length}
          </p>
          <p className='text-xs text-slate-400'>{completionRate}% Complete</p>
        </div>
      </div>

      <div className='flex items-center space-x-4 mb-6'>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          className='px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500'
        >
          <option value='all'>All Items</option>
          <option value='completed'>Completed</option>
          <option value='pending'>Pending</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as any)}
          className='px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500'
        >
          <option value='all'>All Standards</option>
          <option value='iso'>ISO 27001</option>
          <option value='gdpr'>GDPR</option>
          <option value='nist'>NIST</option>
          <option value='sox'>SOX</option>
        </select>
      </div>

      <div className='space-y-3 '>
        {filteredChecklist.map((item) => (
          <div
            key={item.id}
            className={`border rounded-lg p-4 transition-all ${
              item.completed
                ? "border-green-500/30 bg-green-900/10"
                : "border-slate-600 hover:border-slate-500"
            }`}
          >
            <div className='flex items-start space-x-4'>
              <button
                onClick={() => toggleItem(item.id)}
                className='mt-1 text-slate-400 hover:text-white transition-colors'
              >
                {item.completed ? (
                  <CheckCircle className='h-5 w-5 text-green-400' />
                ) : (
                  <Circle className='h-5 w-5' />
                )}
              </button>

              <div className='flex-1'>
                <div className='flex items-center justify-between mb-2'>
                  <h4
                    className={`font-medium ${
                      item.completed
                        ? "text-slate-400 line-through"
                        : "text-white"
                    }`}
                  >
                    {item.title}
                  </h4>
                  <div className='flex items-center space-x-2'>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        categoryColors[item.category]
                      }`}
                    >
                      {item.category.toUpperCase()}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        priorityColors[item.priority]
                      }`}
                    >
                      {item.priority}
                    </span>
                  </div>
                </div>

                <p className='text-sm text-slate-400 mb-2'>
                  {item.description}
                </p>

                <div className='flex items-center space-x-2 text-xs text-slate-500'>
                  <Info className='h-3 w-3' />
                  <span>Impact: {item.impact}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredChecklist.length === 0 && (
        <div className='text-center py-8 text-slate-400'>
          No items match the selected filters.
        </div>
      )}
    </div>
  );
}
