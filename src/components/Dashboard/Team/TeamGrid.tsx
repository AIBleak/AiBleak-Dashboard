import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Shield,
  Target,
  FileText,
  Users,
} from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  availability: "available" | "busy" | "offline";
  email: string;
  phone: string;
  activeOperations: number;
  completedSimulations: number;
  avatar: string;
}

const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Senior AI Security Engineer",
    expertise: [
      "Machine Learning Security",
      "Adversarial AI",
      "Neural Network Analysis",
    ],
    availability: "available",
    email: "sarah.chen@aibleak.com",
    phone: "+1 (555) 0123",
    activeOperations: 3,
    completedSimulations: 47,
    avatar: "SC",
  },
  {
    id: "2",
    name: "Mike Rodriguez",
    role: "Lead Threat Analyst",
    expertise: [
      "Penetration Testing",
      "Social Engineering",
      "Network Security",
    ],
    availability: "busy",
    email: "mike.rodriguez@aibleak.com",
    phone: "+1 (555) 0124",
    activeOperations: 5,
    completedSimulations: 62,
    avatar: "MR",
  },
  {
    id: "3",
    name: "Alex Kim",
    role: "Compliance Officer",
    expertise: ["GDPR", "ISO 27001", "Risk Assessment", "Audit Management"],
    availability: "available",
    email: "alex.kim@aibleak.com",
    phone: "+1 (555) 0125",
    activeOperations: 2,
    completedSimulations: 28,
    avatar: "AK",
  },
  {
    id: "4",
    name: "Dr. Emily Watson",
    role: "AI Research Director",
    expertise: ["Deep Learning", "Adversarial Training", "Security Research"],
    availability: "offline",
    email: "emily.watson@aibleak.com",
    phone: "+1 (555) 0126",
    activeOperations: 1,
    completedSimulations: 89,
    avatar: "EW",
  },
];

const availabilityColors = {
  available: "bg-green-500",
  busy: "bg-orange-500",
  offline: "bg-slate-500",
};

const roleIcons = {
  "Senior AI Security Engineer": Target,
  "Lead Threat Analyst": Shield,
  "Compliance Officer": FileText,
  "AI Research Director": Users,
};

export default function TeamGrid() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const filteredMembers = teamMembers.filter(
    (member) =>
      roleFilter === "all" ||
      member.role.toLowerCase().includes(roleFilter.toLowerCase())
  );

  return (
    <div className='bg-slate-800 border border-slate-700 rounded-lg p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-white'>Team Members</h3>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className='px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500'
        >
          <option value='all'>All Roles</option>
          <option value='engineer'>AI Engineers</option>
          <option value='analyst'>Threat Analysts</option>
          <option value='compliance'>Compliance Officers</option>
          <option value='research'>Researchers</option>
        </select>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
        {filteredMembers.map((member) => {
          const RoleIcon =
            roleIcons[member.role as keyof typeof roleIcons] || User;

          return (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className={`p-4 rounded-lg cursor-pointer transition-all border ${
                selectedMember?.id === member.id
                  ? "border-primary-start bg-primary-start/10"
                  : "border-slate-600 hover:border-slate-500"
              }`}
            >
              <div className='flex items-start space-x-4'>
                <div className='relative'>
                  <div className='w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-white font-medium'>
                    {member.avatar}
                  </div>
                  <div
                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-800 ${
                      availabilityColors[member.availability]
                    }`}
                  ></div>
                </div>

                <div className='flex-1'>
                  <div className='flex items-center space-x-2 mb-1'>
                    <h4 className='font-medium text-white'>{member.name}</h4>
                    <RoleIcon className='h-4 w-4 text-slate-400' />
                  </div>
                  <p className='text-sm text-slate-400 mb-2'>{member.role}</p>

                  <div className='flex items-center space-x-4 text-xs text-slate-500'>
                    <span>Active: {member.activeOperations}</span>
                    <span>Completed: {member.completedSimulations}</span>
                  </div>
                </div>
              </div>

              <div className='mt-3 pt-3 border-t border-slate-700'>
                <div className='flex flex-wrap gap-1'>
                  {member.expertise.slice(0, 2).map((skill, index) => (
                    <span
                      key={index}
                      className='px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded'
                    >
                      {skill}
                    </span>
                  ))}
                  {member.expertise.length > 2 && (
                    <span className='px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded'>
                      +{member.expertise.length - 2} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedMember && (
        <div className='border-t border-slate-700 pt-4'>
          <h4 className='font-semibold text-white mb-3'>
            {selectedMember.name} - Contact Details
          </h4>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='space-y-3'>
              <div className='flex items-center space-x-3'>
                <Mail className='h-4 w-4 text-slate-400' />
                <span className='text-sm text-slate-300'>
                  {selectedMember.email}
                </span>
              </div>
              <div className='flex items-center space-x-3'>
                <Phone className='h-4 w-4 text-slate-400' />
                <span className='text-sm text-slate-300'>
                  {selectedMember.phone}
                </span>
              </div>
            </div>
            <div>
              <h5 className='font-medium text-white mb-2'>Expertise Areas</h5>
              <div className='flex flex-wrap gap-1'>
                {selectedMember.expertise.map((skill, index) => (
                  <span
                    key={index}
                    className='px-2 py-1 bg-primary-start/20 text-primary-end text-xs rounded border border-primary-start/20'
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
