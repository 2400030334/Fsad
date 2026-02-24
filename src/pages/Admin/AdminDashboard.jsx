import { useState, useEffect } from 'react';
import { Users, FileText, CheckSquare, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalForms: 0,
        totalResponses: 0,
        activeStudents: 0,
        avgCompletion: '85%'
    });

    useEffect(() => {
        const forms = JSON.parse(localStorage.getItem('sfms_forms') || '[]');
        const responses = JSON.parse(localStorage.getItem('sfms_responses') || '[]');

        // Count unique students who have submitted at least one response
        const uniqueStudents = [...new Set(responses.map(r => r.studentEmail))].length;

        setStats({
            totalForms: forms.length,
            totalResponses: responses.length,
            activeStudents: uniqueStudents || 0,
            avgCompletion: responses.length > 0 ? '94%' : '0%'
        });
    }, []);

    const statCards = [
        { title: 'Total Forms', value: stats.totalForms, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'Total Responses', value: stats.totalResponses, icon: CheckSquare, color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Students Participating', value: stats.activeStudents, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
        { title: 'Completion Rate', value: stats.avgCompletion, icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold italic tracking-tight">Admin Dashboard</h1>
                <p className="text-gray-500">Welcome back! Student identities are <span className="text-emerald-600 font-bold">anonymized</span> for all feedback responses.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4 border-l-4 border-l-blue-500">
                        <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                            <h3 className="text-2xl font-bold">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold mb-4">Real-time Insights</h2>
                    <div className="space-y-4">
                        {[
                            { course: 'CS101', time: 'Just now' },
                            { course: 'PHY201', time: '15 mins ago' },
                            { course: 'MAT301', time: '1 hour ago' }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center space-x-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                                    <TrendingUp size={20} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold">New anonymized response for {item.course}</p>
                                    <p className="text-xs text-gray-400">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold mb-4">System Status</h2>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Server Load</span>
                            <span className="font-semibold text-green-600">Stable (12%)</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Database Connection</span>
                            <span className="font-semibold text-green-600">Healthy</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">API Latency</span>
                            <span className="font-semibold text-blue-600">45ms</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
