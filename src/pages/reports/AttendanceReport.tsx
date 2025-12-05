import React from 'react';
import Card from '../../components/ui/Card';
import { FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';

const AttendanceReport: React.FC = () => {
    const attendanceData = [
        { courseName: 'CS101', totalClasses: 30, presentCount: 27, absentCount: 2, lateCount: 1, attendanceRate: 90 },
        { courseName: 'CS201', totalClasses: 28, presentCount: 26, absentCount: 1, lateCount: 1, attendanceRate: 92.9 },
        { courseName: 'MATH101', totalClasses: 32, presentCount: 28, absentCount: 3, lateCount: 1, attendanceRate: 87.5 },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Attendance Report</h1>
                <p className="text-gray-600 mt-1">Track attendance across all courses</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                            <FiCheckCircle size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Avg Attendance</p>
                            <h3 className="text-2xl font-bold">90.1%</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-100 text-red-600 rounded-lg">
                            <FiXCircle size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total Absences</p>
                            <h3 className="text-2xl font-bold">6</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
                            <FiClock size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Late Arrivals</p>
                            <h3 className="text-2xl font-bold">3</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Course-wise Attendance</h2>
                <div className="space-y-4">
                    {attendanceData.map((data, index) => (
                        <div key={index} className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-semibold text-lg">{data.courseName}</h3>
                                <span className="text-2xl font-bold text-purple-600">{data.attendanceRate.toFixed(1)}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 h-2 rounded-full" style={{ width: `${data.attendanceRate}%` }}></div>
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-600">Total Classes</p>
                                    <p className="font-semibold">{data.totalClasses}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Present</p>
                                    <p className="font-semibold text-green-600">{data.presentCount}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Absent</p>
                                    <p className="font-semibold text-red-600">{data.absentCount}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Late</p>
                                    <p className="font-semibold text-yellow-600">{data.lateCount}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default AttendanceReport;
