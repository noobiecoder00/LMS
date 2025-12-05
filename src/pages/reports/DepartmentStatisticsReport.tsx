import React from 'react';
import Card from '../../components/ui/Card';
import { FiUsers, FiUserCheck, FiBook, FiTrendingUp, FiCheckSquare } from 'react-icons/fi';

const DepartmentStatisticsReport: React.FC = () => {
    const departmentStats = [
        { departmentName: 'Computer Science', totalStudents: 245, totalInstructors: 12, totalCourses: 18, averageGrade: 85.5, averageAttendance: 91.2 },
        { departmentName: 'Mathematics', totalStudents: 198, totalInstructors: 10, totalCourses: 15, averageGrade: 82.3, averageAttendance: 89.5 },
        { departmentName: 'English', totalStudents: 156, totalInstructors: 8, totalCourses: 12, averageGrade: 87.1, averageAttendance: 93.1 },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Department Statistics</h1>
                <p className="text-gray-600 mt-1">Overview of all departments</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                            <FiUsers size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total Students</p>
                            <h3 className="text-2xl font-bold">599</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                            <FiUserCheck size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total Instructors</p>
                            <h3 className="text-2xl font-bold">30</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                            <FiBook size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total Courses</p>
                            <h3 className="text-2xl font-bold">45</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
                            <FiTrendingUp size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Avg Performance</p>
                            <h3 className="text-2xl font-bold">85.0%</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {departmentStats.map((dept, index) => (
                    <Card key={index} className="p-6">
                        <h2 className="text-2xl font-bold text-gradient mb-6">{dept.departmentName}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-purple-100 flex items-center justify-center">
                                    <FiUsers className="text-purple-600" size={28} />
                                </div>
                                <p className="text-sm text-gray-600 mb-1">Students</p>
                                <p className="text-2xl font-bold">{dept.totalStudents}</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-blue-100 flex items-center justify-center">
                                    <FiUserCheck className="text-blue-600" size={28} />
                                </div>
                                <p className="text-sm text-gray-600 mb-1">Instructors</p>
                                <p className="text-2xl font-bold">{dept.totalInstructors}</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-green-100 flex items-center justify-center">
                                    <FiBook className="text-green-600" size={28} />
                                </div>
                                <p className="text-sm text-gray-600 mb-1">Courses</p>
                                <p className="text-2xl font-bold">{dept.totalCourses}</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-orange-100 flex items-center justify-center">
                                    <FiTrendingUp className="text-orange-600" size={28} />
                                </div>
                                <p className="text-sm text-gray-600 mb-1">Avg Grade</p>
                                <p className="text-2xl font-bold">{dept.averageGrade}%</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-pink-100 flex items-center justify-center">
                                    <FiCheckSquare className="text-pink-600" size={28} />
                                </div>
                                <p className="text-sm text-gray-600 mb-1">Attendance</p>
                                <p className="text-2xl font-bold">{dept.averageAttendance}%</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default DepartmentStatisticsReport;
