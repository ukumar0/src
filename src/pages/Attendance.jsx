import React, { useState } from 'react';
import { CalendarIcon, ClockIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const Attendance = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('Grade 10-A');
  const [attendanceType, setAttendanceType] = useState('student');

  const students = [
    { id: 1, name: 'John Smith', rollNumber: 'STU001', status: 'present' },
    { id: 2, name: 'Emma Johnson', rollNumber: 'STU002', status: 'present' },
    { id: 3, name: 'Michael Brown', rollNumber: 'STU003', status: 'absent' },
    { id: 4, name: 'Sarah Davis', rollNumber: 'STU004', status: 'late' },
    { id: 5, name: 'David Wilson', rollNumber: 'STU005', status: 'present' },
    { id: 6, name: 'Lisa Anderson', rollNumber: 'STU006', status: 'present' },
    { id: 7, name: 'Robert Garcia', rollNumber: 'STU007', status: 'absent' },
    { id: 8, name: 'Maria Martinez', rollNumber: 'STU008', status: 'present' }
  ];

  const employees = [
    { id: 1, name: 'Dr. Jane Smith', employeeId: 'EMP001', department: 'Mathematics', status: 'present' },
    { id: 2, name: 'Mr. Robert Johnson', employeeId: 'EMP002', department: 'Science', status: 'present' },
    { id: 3, name: 'Ms. Sarah Wilson', employeeId: 'EMP003', department: 'English', status: 'late' },
    { id: 4, name: 'Dr. David Brown', employeeId: 'EMP004', department: 'History', status: 'absent' },
    { id: 5, name: 'Ms. Lisa Garcia', employeeId: 'EMP005', department: 'Biology', status: 'present' }
  ];

  const classes = ['Grade 9-A', 'Grade 9-B', 'Grade 10-A', 'Grade 10-B', 'Grade 11-A', 'Grade 11-B', 'Grade 12-A', 'Grade 12-B'];

  const updateAttendance = (id, status) => {
    // Update attendance logic would go here
    console.log(`Updated ${attendanceType} ${id} to ${status}`);
  };

  const currentData = attendanceType === 'student' ? students : employees;
  const presentCount = currentData.filter(item => item.status === 'present').length;
  const absentCount = currentData.filter(item => item.status === 'absent').length;
  const lateCount = currentData.filter(item => item.status === 'late').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Attendance Management</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <CalendarIcon className="h-5 w-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Attendance Type Toggle */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setAttendanceType('student')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  attendanceType === 'student' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                Students
              </button>
              <button
                onClick={() => setAttendanceType('employee')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  attendanceType === 'employee' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                Employees
              </button>
            </div>
            
            {attendanceType === 'student' && (
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {classes.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Attendance Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total {attendanceType === 'student' ? 'Students' : 'Employees'}</p>
              <p className="text-2xl font-bold text-gray-900">{currentData.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <span className="text-blue-600 font-semibold">👥</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Present</p>
              <p className="text-2xl font-bold text-green-600">{presentCount}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Absent</p>
              <p className="text-2xl font-bold text-red-600">{absentCount}</p>
            </div>
            <div className="bg-red-100 p-3 rounded-lg">
              <XCircleIcon className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Late</p>
              <p className="text-2xl font-bold text-yellow-600">{lateCount}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <ClockIcon className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Attendance List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {attendanceType === 'student' ? `${selectedClass} - Students` : 'Employee'} Attendance
          </h3>
          <p className="text-sm text-gray-600">Date: {selectedDate}</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {attendanceType === 'student' ? 'Student' : 'Employee'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {attendanceType === 'student' ? 'Roll Number' : 'Employee ID'}
                </th>
                {attendanceType === 'employee' && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                )}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {item.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {attendanceType === 'student' ? item.rollNumber : item.employeeId}
                  </td>
                  {attendanceType === 'employee' && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.department}</td>
                  )}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      item.status === 'present' ? 'bg-green-100 text-green-800' :
                      item.status === 'absent' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => updateAttendance(item.id, 'present')}
                        className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
                      >
                        <CheckCircleIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => updateAttendance(item.id, 'absent')}
                        className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                      >
                        <XCircleIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => updateAttendance(item.id, 'late')}
                        className="text-yellow-600 hover:text-yellow-900 p-1 rounded hover:bg-yellow-50"
                      >
                        <ClockIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;