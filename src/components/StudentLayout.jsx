import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    ClipboardList,
    LogOut,
    User,
    Menu,
    X,
    GraduationCap
} from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const StudentLayout = ({ children }) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { title: 'Feedback Forms', icon: ClipboardList, path: '/student/dashboard' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-emerald-50/30 flex flex-col">
            {/* Top Header */}
            <header className="h-16 bg-white border-b border-emerald-100 flex items-center justify-between px-4 lg:px-12 fixed top-0 w-full z-30 shadow-sm">
                <div className="flex items-center space-x-3">
                    <button
                        className="lg:hidden p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg mr-2"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    <div className="bg-emerald-600 p-1.5 rounded-lg shadow-emerald-200 shadow-md">
                        <GraduationCap size={22} className="text-white" />
                    </div>
                    <h1 className="text-xl font-extrabold text-emerald-900 tracking-tight hidden sm:block">Student Portal</h1>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="hidden md:flex flex-col items-end mr-2">
                        <p className="text-sm font-bold text-gray-800 leading-none">{user?.name}</p>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">Verified Student</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-all"
                        title="Logout"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            <div className="flex flex-1 pt-16">
                {/* Sidebar for desktop */}
                <aside className={cn(
                    "fixed inset-y-0 left-0 pt-16 z-20 w-64 bg-white border-r border-emerald-100 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}>
                    <div className="p-4 space-y-1">
                        <p className="px-3 py-2 text-[11px] font-extrabold text-gray-400 uppercase tracking-[0.2em]">Navigation</p>
                        {links.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "flex items-center space-x-3 p-3 rounded-xl transition-all duration-200",
                                    location.pathname === link.path
                                        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100 font-bold"
                                        : "text-gray-500 hover:bg-emerald-50 hover:text-emerald-700"
                                )}
                            >
                                <link.icon size={20} />
                                <span>{link.title}</span>
                            </Link>
                        ))}
                    </div>
                </aside>

                {/* Main Area */}
                <main className="flex-1 p-4 md:p-10">
                    <div className="max-w-5xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-10 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </div>
    );
};

export default StudentLayout;
