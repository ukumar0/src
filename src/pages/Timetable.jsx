import React, { useState } from 'react';
import { PlusIcon, ClockIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const Timetable = () => {
  const [selectedClass, setSelectedClass] = useState('Grade 10-A');
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [showAddModal, setShowAddModal] = useState(false);

  const classes = ['Grade 9-A', 'Grade 9-B', 'Grade 10-A', 'Grade 10-B', 'Grade 11-A', 'Grade 11-B', 'Grade 12-A', 'Grade 12-B'];
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = [
    '9:00 AM - 9:45 AM',
    '9:45 AM - 10:30 AM',
    '10:30 AM - 11:15 AM',
    '11:15 AM - 12:00 PM',
    '12:00 PM - 1:00 PM',
    '1:00 PM - 1:45 PM',
    '1:45 PM - 2:30 PM',
    '2:30 PM - 3:15 PM'
  ];

  const timetableData = {
    'Grade 10-A': {
      'Monday': [
        { time: '9:00 AM - 9:45 AM', subject: 'Mathematics', teacher: 'Dr. Jane Smith', room: 'Room 101' },
        { time: '9:45 AM - 10:30 AM', subject: 'Physics', teacher: 'Mr. Robert Johnson', room: 'Lab 1' },
        { time: '10:30 AM - 11:15 AM', subject: 'Break', teacher: '', room: '' },
        { time: '11:15 AM - 12:00 PM', subject: 'English', teacher: 'Ms. Sarah Wilson', room: 'Room 102' },
        { time: '12:00 PM - 1:00 PM', subject: 'Lunch', teacher: '', room: '' },
        { time: '1:00 PM - 1:45 PM', subject: 'Chemistry', teacher: 'Dr. Maria Garcia', room: 'Lab 2' },
        { time: '1:45 PM - 2:30 PM', subject: 'History', teacher: 'Mr. David Brown', room: 'Room 103' },
        { time: '2:30 PM - 3:15 PM', subject: 'Biology', teacher: 'Dr. Lisa Anderson', room: 'Lab 3' }
      ],
      'Tuesday': [
        { time: '9:00 AM - 9:45 AM', subject: 'English', teacher: 'Ms. Sarah Wilson', room: 'Room 102' },
        { time: '9:45 AM - 10:30 AM', subject: 'Mathematics', teacher: 'Dr. Jane Smith', room: 'Room 101' },
        { time: '10:30 AM - 11:15 AM', subject: 'Break', teacher: '', room: '' },
        { time: '11:15 AM - 12:00 PM', subject: 'Chemistry', teacher: 'Dr. Maria Garcia', room: 'Lab 2' },
        { time: '12:00 PM - 1:00 PM', subject: 'Lunch', teacher: '', room: '' },
        { time: '1:00 PM - 1:45 PM', subject: 'Physics', teacher: 'Mr. Robert Johnson', room: 'Lab 1' },
        { time: '1:45 PM - 2:30 PM', subject: 'Biology', teacher: 'Dr. Lisa Anderson', room: 'Lab 3' },
        { time: '2:30 PM - 3:15 PM', subject: 'Physical Education', teacher: 'Mr. Tom Wilson', room: 'Gym' }
      ],
      'Wednesday': [
        { time: '9:00 AM - 9:45 AM', subject: 'Chemistry', teacher: 'Dr. Maria Garcia', room: 'Lab 2' },
        { time: '9:45 AM - 10:30 AM', subject: 'History', teacher: 'Mr. David Brown', room: 'Room 103' },
        { time: '10:30 AM - 11:15 AM', subject: 'Break', teacher: '', room: '' },
        { time: '11:15 AM - 12:00 PM', subject: 'Mathematics', teacher: 'Dr. Jane Smith', room: 'Room 101' },
        { time: '12:00 PM - 1:00 PM', subject: 'Lunch', teacher: '', room: '' },
        { time: '1:00 PM - 1:45 PM', subject: 'English', teacher: 'Ms. Sarah Wilson', room: 'Room 102' },
        { time: '1:45 PM - 2:30 PM', subject: 'Physics', teacher: 'Mr. Robert Johnson', room: 'Lab 1' },
        { time: '2:30 PM - 3:15 PM', subject: 'Art', teacher: 'Ms. Emma Davis', room: 'Art Room' }
      ],
      'Thursday': [
        { time: '9:00 AM - 9:45 AM', subject: 'Biology', teacher: 'Dr. Lisa Anderson', room: 'Lab 3' },
        { time: '9:45 AM - 10:30 AM', subject: 'Mathematics', teacher: 'Dr. Jane Smith', room: 'Room 101' },
        { time: '10:30 AM - 11:15 AM', subject: 'Break', teacher: '', room: '' },
        { time: '11:15 AM - 12:00 PM', subject: 'Physics', teacher: 'Mr. Robert Johnson', room: 'Lab 1' },
        { time: '12:00 PM - 1:00 PM', subject: 'Lunch', teacher: '', room: '' },
        { time: '1:00 PM - 1:45 PM', subject: 'History', teacher: 'Mr. David Brown', room: 'Room 103' },
        { time: '1:45 PM - 2:30 PM', subject: 'English', teacher: 'Ms. Sarah Wilson', room: 'Room 102' },
        { time: '2:30 PM - 3:15 PM', subject: 'Computer Science', teacher: 'Mr. Alex Johnson', room: 'Computer Lab' }
      ],
      'Friday': [
        { time: '9:00 AM - 9:45 AM', subject: 'History', teacher: 'Mr. David Brown', room: 'Room 103' },
        { time: '9:45 AM - 10:30 AM', subject: 'Biology', teacher: 'Dr. Lisa Anderson', room: 'Lab 3' },
        { time: '10:30 AM - 11:15 AM', subject: 'Break', teacher: '', room: '' },
        { time: '11:15 AM - 12:00 PM', subject: 'English', teacher: 'Ms. Sarah Wilson', room: 'Room 102' },
        { time: '12:00 PM - 1:00 PM', subject: 'Lunch', teacher: '', room: '' },
        { time: '1:00 PM - 1:45 PM', subject: 'Mathematics', teacher: 'Dr. Jane Smith', room: 'Room 101' },
        { time: '1:45 PM - 2:30 PM', subject: 'Chemistry', teacher: 'Dr. Maria Garcia', room: 'Lab 2' },
        { time: '2:30 PM - 3:15 PM', subject: 'Study Hall', teacher: 'Various', room: 'Library' }
      ]
    }
  };

  const getCurrentSchedule = () => {
    return timetableData[selectedClass]?.[selectedDay] || [];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Timetable Management</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Add Period</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <AcademicCapIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {classes.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <ClockIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {days.map(day => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly View Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  selectedDay === day
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {day}
              </button>
            ))}
          </nav>
        </div>

        {/* Timetable Grid */}
        <div className="p-6">
          <div className="space-y-4">
            {getCurrentSchedule().map((period, index) => (
              <div key={index} className={`p-4 rounded-lg border-l-4 ${
                period.subject === 'Break' ? 'bg-gray-50 border-gray-400' :
                period.subject === 'Lunch' ? 'bg-yellow-50 border-yellow-400' :
                'bg-blue-50 border-blue-400'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-sm font-medium text-gray-600">{period.time}</div>
                    <div className="text-lg font-semibold text-gray-900">{period.subject}</div>
                  </div>
                  <div className="text-right">
                    {period.teacher && <div className="text-sm text-gray-600">{period.teacher}</div>}
                    {period.room && <div className="text-sm text-gray-500">{period.room}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Weekly Overview - {selectedClass}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                {days.map(day => (
                  <th key={day} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {timeSlots.map((timeSlot, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {timeSlot}
                  </td>
                  {days.map(day => {
                    const period = timetableData[selectedClass]?.[day]?.[index];
                    return (
                      <td key={day} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {period && (
                          <div className={`p-2 rounded text-xs ${
                            period.subject === 'Break' ? 'bg-gray-100' :
                            period.subject === 'Lunch' ? 'bg-yellow-100' :
                            'bg-blue-100'
                          }`}>
                            <div className="font-medium">{period.subject}</div>
                            {period.teacher && <div className="text-gray-600">{period.teacher}</div>}
                            {period.room && <div className="text-gray-500">{period.room}</div>}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Period Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setShowAddModal(false)}></div>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add Period</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      {classes.map(cls => (
                        <option key={cls} value={cls}>{cls}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Day</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      {days.map(day => (
                        <option key={day} value={day}>{day}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time Slot</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      {timeSlots.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Teacher</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Room</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Add Period
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Timetable;