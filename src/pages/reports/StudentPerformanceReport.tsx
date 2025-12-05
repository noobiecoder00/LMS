import React from 'react';
import Card from '../../components/ui/Card';
import { FiTrendingUp, FiUser, FiBook } from 'react-icons/fi';

const StudentPerformanceReport: React.FC = () => {
    const performanceData = [
        { studentName: 'John Doe', courseName: 'CS101', averageScore: 85, attendanceRate: 92, assignmentsCompleted: 8, totalAssignments: 10, currentGrade: 'B' },
        { studentName: 'Jane Smith', courseName: 'CS101', averageScore: 92, attendanceRate: 95, assignmentsCompleted: 10, totalAssignments: 10, currentGrade: 'A' },
        { studentName: 'Bob Johnson', courseName: 'MATH101', averageScore: 78, attendanceRate: 88, assignmentsCompleted: 7, totalAssignments: 10, currentGrade: 'C' },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Student Performance Report</h1>
                <p className="text-gray-600 mt-1">Analyze student performance across courses</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                            <FiTrendingUp size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Avg Performance</p>
                            <h3 className="text-2xl font-bold">85%</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                            <FiUser size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total Students</p>
                            <h3 className="text-2xl font-bold">{performanceData.length}</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                            <FiBook size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Courses Tracked</p>
                            <h3 className="text-2xl font-bold">3</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Performance Details</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg Score</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attendance</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assignments</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {performanceData.map((data, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">{data.studentName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{data.courseName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{data.averageScore}%</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{data.attendanceRate}%</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{data.assignmentsCompleted}/{data.totalAssignments}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`badge badge-${data.currentGrade === 'A' ? 'success' : data.currentGrade === 'B' ? 'info' : 'warning'}`}>
                                            {data.currentGrade}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default StudentPerformanceReport;
