import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  BookOpenIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  ClockIcon,
  UserIcon,
} from '@heroicons/react/24/outline';

const StudentDashboard = () => {
  const { user } = useAuth();
  const studentData = user?.userData || user?.student;

  const quickActions = [
    {
      name: 'View Subjects',
      href: '/subjects',
      icon: BookOpenIcon,
      color: 'bg-blue-500',
    },
    {
      name: 'Check Timetable',
      href: '/timetable',
      icon: CalendarIcon,
      color: 'bg-green-500',
    },
    {
      name: 'Fee Details',
      href: '/fees',
      icon: CurrencyDollarIcon,
      color: 'bg-yellow-500',
    },
    {
      name: 'Exam Results',
      href: '/exams',
      icon: DocumentTextIcon,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {studentData?.firstName || 'Student'}!
        </h1>
        <p className="text-gray-600">Here's your academic overview</p>
      </div>

      {/* Student Info Card */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center mb-4">
          <UserIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-xl font-semibold">Student Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-500">Enrollment No.</p>
            <p className="font-medium">{studentData?.enrollmentNo || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Class</p>
            <p className="font-medium">{studentData?.class || studentData?.className || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Student ID</p>
            <p className="font-medium">{studentData?.studentId || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <a
              key={action.name}
              href={action.href}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4`}>
                <action.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-medium text-gray-900">{action.name}</h3>
            </a>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <ClockIcon className="h-5 w-5 text-gray-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-900">Welcome to the student portal</p>
              <p className="text-xs text-gray-500">Access your academic information here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;