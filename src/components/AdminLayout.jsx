import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    FilePlus,
    FileText,
    LogOut,
    User,
    Menu,
    X,
    ShieldCheck
} from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const AdminLayout = ({ children }) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { title: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
        { title: 'Create Form', icon: FilePlus, path: '/admin/create-form' },
        { title: 'Manage Forms', icon: FileText, path: '/admin/forms' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex flex-col h-full">
                    <div className="p-6 flex items-center space-x-3">
                        <div className="bg-indigo-500 p-2 rounded-lg">
                            <ShieldCheck size={24} className="text-white" />
                        </div>
                        <h1 className="text-xl font-bold tracking-tight">Admin Portal</h1>
                    </div>

                    <nav className="flex-1 px-4 mt-4 space-y-1">
                        {links.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 group",
                                    location.pathname === link.path
                                        ? "bg-indigo-600 text-white"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                )}
                            >
                                <link.icon size={20} className={cn(
                                    location.pathname === link.path ? "text-white" : "text-slate-400 group-hover:text-white"
                                )} />
                                <span className="font-medium">{link.title}</span>
                            </Link>
                        ))}
                    </nav>

                    <div className="p-4 border-t border-slate-800">
                        <div className="flex items-center space-x-3 mb-4 px-2">
                            <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600">
                                <User size={20} className="text-indigo-400" />
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-bold truncate">{user?.name}</p>
                                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">System Administrator</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-3 w-full p-2 text-rose-400 hover:bg-rose-900/20 rounded-lg transition-colors font-semibold text-sm"
                        >
                            <LogOut size={18} />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 static top-0 z-20">
                    <button
                        className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        onClick={() => setIsOpen(true)}
                    >
                        <Menu size={24} />
                    </button>
                    <div className="flex items-center space-x-4">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded tracking-widest uppercase">Production Environment</span>
                    </div>
                </header>

                <main className="p-4 md:p-8 overflow-y-auto">
                    <div className="max-w-6xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
