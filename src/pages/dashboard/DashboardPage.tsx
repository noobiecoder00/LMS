import React from 'react';
import {
    FiUsers,
    FiBook,
    FiCheckSquare,
    FiTrendingUp,
} from 'react-icons/fi';
import Card from '../../components/ui/Card';

const DashboardPage: React.FC = () => {
    const stats = [
        {
            title: 'Total Students',
            value: '1,234',
            change: '+12%',
            icon: <FiUsers size={32} />,
            gradient: 'gradient-primary',
        },
        {
            title: 'Active Courses',
            value: '48',
            change: '+5%',
            icon: <FiBook size={32} />,
            gradient: 'gradient-success',
        },
        {
            title: 'Enrollments',
            value: '2,456',
            change: '+18%',
            icon: <FiCheckSquare size={32} />,
            gradient: 'gradient-warning',
        },
        {
            title: 'Avg. Performance',
            value: '85%',
            change: '+3%',
            icon: <FiTrendingUp size={32} />,
            gradient: 'gradient-secondary',
        },
    ];
    const completionData = [
        { courseName: 'CS101 - Intro to Programming', totalEnrolled: 45, completed: 38, inProgress: 5, dropped: 1, failed: 1, completionRate: 84.4 },
        { courseName: 'CS201 - Data Structures', totalEnrolled: 38, completed: 32, inProgress: 4, dropped: 1, failed: 1, completionRate: 84.2 },
        { courseName: 'MATH101 - Calculus I', totalEnrolled: 52, completed: 45, inProgress: 5, dropped: 1, failed: 1, completionRate: 86.5 },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-primary-dark to-primary-light rounded-xl p-8 text-white shadow-lg">
                <h1 className="text-2xl font-bold mb-2">Welcome to LMS Portal! 👋</h1>
                <p className="text-primary">
                    Manage your learning management system efficiently with our comprehensive admin panel.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <Card key={index} hover className="p-6 animate-slide-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                                <span className="text-sm text-green-600 font-medium">{stat.change} from last month</span>
                            </div>
                            <div className={`${stat.gradient} p-3 rounded-lg text-white`}>
                                {stat.icon}
                            </div>
                        </div>
                    </Card>
                ))}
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

export default DashboardPage;
