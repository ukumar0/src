import React, { useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { DocumentArrowDownIcon, FunnelIcon, CalendarIcon, ChartBarIcon } from '@heroicons/react/24/outline';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('academic');
  const [dateRange, setDateRange] = useState('month');

  const academicData = {
    labels: ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    datasets: [
      {
        label: 'Average Score',
        data: [78, 82, 85, 88],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
      }
    ]
  };

  const attendanceData = {
    labels: ['Present', 'Absent', 'Late'],
    datasets: [
      {
        data: [85, 10, 5],
        backgroundColor: ['#10b981', '#ef4444', '#f59e0b'],
        borderWidth: 2,
      }
    ]
  };

  const feeData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Fee Collection',
        data: [45000, 47000, 43000, 48000, 46000, 49000],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  const reportTypes = [
    { id: 'academic', name: 'Academic Performance', icon: '📚' },
    { id: 'attendance', name: 'Attendance Report', icon: '👥' },
    { id: 'financial', name: 'Financial Report', icon: '💰' },
    { id: 'student', name: 'Student Report', icon: '🎓' },
    { id: 'teacher', name: 'Teacher Report', icon: '👨‍🏫' },
    { id: 'fee', name: 'Fee Collection', icon: '💳' }
  ];

  const generateReport = () => {
    // Mock report generation
    console.log(`Generating ${selectedReport} report for ${dateRange}`);
    alert(`${selectedReport.charAt(0).toUpperCase() + selectedReport.slice(1)} report generated successfully!`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <button
          onClick={generateReport}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <DocumentArrowDownIcon className="h-5 w-5" />
          <span>Generate Report</span>
        </button>
      </div>

      {/* Report Type Selector */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <ChartBarIcon className="h-5 w-5 text-gray-400" />
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {reportTypes.map(type => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <CalendarIcon className="h-5 w-5 text-gray-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                Filter
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Report Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportTypes.map((type) => (
          <div
            key={type.id}
            onClick={() => setSelectedReport(type.id)}
            className={`bg-white rounded-xl shadow-sm border-2 p-6 cursor-pointer transition-all hover:shadow-md ${
              selectedReport === type.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{type.name}</h3>
                <p className="text-sm text-gray-600">View detailed analytics</p>
              </div>
              <div className="text-2xl">{type.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Based on Selected Report */}
      {selectedReport === 'academic' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Academic Performance by Grade</h3>
            <div className="h-64">
              <Bar data={academicData} options={chartOptions} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject-wise Performance</h3>
            <div className="space-y-4">
              {[
                { subject: 'Mathematics', score: 85, students: 120 },
                { subject: 'Science', score: 78, students: 115 },
                { subject: 'English', score: 82, students: 125 },
                { subject: 'History', score: 76, students: 98 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{item.subject}</div>
                    <div className="text-sm text-gray-600">{item.students} students</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-blue-600">{item.score}%</div>
                    <div className="text-sm text-gray-500">Avg Score</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedReport === 'attendance' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Attendance</h3>
            <div className="h-64">
              <Doughnut data={attendanceData} options={chartOptions} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Class-wise Attendance</h3>
            <div className="space-y-4">
              {[
                { class: 'Grade 9-A', present: 28, total: 30, percentage: 93 },
                { class: 'Grade 9-B', present: 26, total: 28, percentage: 93 },
                { class: 'Grade 10-A', present: 29, total: 32, percentage: 91 },
                { class: 'Grade 10-B', present: 27, total: 29, percentage: 93 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{item.class}</div>
                    <div className="text-sm text-gray-600">{item.present}/{item.total} present</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-green-600">{item.percentage}%</div>
                    <div className="text-sm text-gray-500">Attendance</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedReport === 'financial' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Collection Trends</h3>
            <div className="h-64">
              <Line data={feeData} options={chartOptions} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Summary</h3>
            <div className="space-y-4">
              {[
                { category: 'Total Revenue', amount: '$278,000', change: '+12%', color: 'text-green-600' },
                { category: 'Fee Collection', amount: '$245,000', change: '+8%', color: 'text-green-600' },
                { category: 'Expenses', amount: '$156,000', change: '+5%', color: 'text-red-600' },
                { category: 'Net Profit', amount: '$122,000', change: '+15%', color: 'text-green-600' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{item.category}</div>
                    <div className={`text-sm ${item.color}`}>{item.change} from last month</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900">{item.amount}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Reports</p>
              <p className="text-2xl font-bold text-gray-900">24</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <DocumentArrowDownIcon className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Generated Today</p>
              <p className="text-2xl font-bold text-green-600">5</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <span className="text-green-600 font-semibold">📊</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Scheduled</p>
              <p className="text-2xl font-bold text-yellow-600">3</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <span className="text-yellow-600 font-semibold">⏰</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Automated</p>
              <p className="text-2xl font-bold text-purple-600">8</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <span className="text-purple-600 font-semibold">🤖</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;