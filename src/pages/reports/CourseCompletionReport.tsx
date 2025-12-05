import React from 'react';
import Card from '../../components/ui/Card';
import { FiCheckSquare, FiClock, FiXCircle } from 'react-icons/fi';

const CourseCompletionReport: React.FC = () => {
    const completionData = [
        { courseName: 'CS101 - Intro to Programming', totalEnrolled: 45, completed: 38, inProgress: 5, dropped: 1, failed: 1, completionRate: 84.4 },
        { courseName: 'CS201 - Data Structures', totalEnrolled: 38, completed: 32, inProgress: 4, dropped: 1, failed: 1, completionRate: 84.2 },
        { courseName: 'MATH101 - Calculus I', totalEnrolled: 52, completed: 45, inProgress: 5, dropped: 1, failed: 1, completionRate: 86.5 },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Course Completion Report</h1>
                <p className="text-gray-600 mt-1">Track course completion rates</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                            <FiCheckSquare size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Avg Completion</p>
                            <h3 className="text-2xl font-bold">85.0%</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                            <FiClock size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">In Progress</p>
                            <h3 className="text-2xl font-bold">14</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-100 text-red-600 rounded-lg">
                            <FiXCircle size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Dropped/Failed</p>
                            <h3 className="text-2xl font-bold">6</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Course Details</h2>
                <div className="space-y-6">
                    {completionData.map((data, index) => (
                        <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-semibold text-lg">{data.courseName}</h3>
                                <span className="text-xl font-bold text-purple-600">{data.completionRate.toFixed(1)}%</span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-3">
                                <div className="text-center p-3 bg-gray-50 rounded-lg">
                                    <p className="text-xs text-gray-600 mb-1">Total Enrolled</p>
                                    <p className="text-xl font-bold">{data.totalEnrolled}</p>
                                </div>
                                <div className="text-center p-3 bg-green-50 rounded-lg">
                                    <p className="text-xs text-gray-600 mb-1">Completed</p>
                                    <p className="text-xl font-bold text-green-600">{data.completed}</p>
                                </div>
                                <div className="text-center p-3 bg-blue-50 rounded-lg">
                                    <p className="text-xs text-gray-600 mb-1">In Progress</p>
                                    <p className="text-xl font-bold text-blue-600">{data.inProgress}</p>
                                </div>
                                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                                    <p className="text-xs text-gray-600 mb-1">Dropped</p>
                                    <p className="text-xl font-bold text-yellow-600">{data.dropped}</p>
                                </div>
                                <div className="text-center p-3 bg-red-50 rounded-lg">
                                    <p className="text-xs text-gray-600 mb-1">Failed</p>
                                    <p className="text-xl font-bold text-red-600">{data.failed}</p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="flex h-3 rounded-full overflow-hidden">
                                    <div className="bg-green-500" style={{ width: `${(data.completed / data.totalEnrolled) * 100}%` }}></div>
                                    <div className="bg-blue-500" style={{ width: `${(data.inProgress / data.totalEnrolled) * 100}%` }}></div>
                                    <div className="bg-yellow-500" style={{ width: `${(data.dropped / data.totalEnrolled) * 100}%` }}></div>
                                    <div className="bg-red-500" style={{ width: `${(data.failed / data.totalEnrolled) * 100}%` }}></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default CourseCompletionReport;
