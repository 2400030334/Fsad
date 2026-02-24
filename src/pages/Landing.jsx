import { Link } from 'react-router-dom';
import { ShieldCheck, GraduationCap } from 'lucide-react';

const Landing = () => {

    const roles = [
        {
            id: 'admin',
            title: 'Admin Portal',
            description: 'Create and manage feedback forms, analyze student responses, and monitor system performance.',
            icon: ShieldCheck,
            color: 'from-indigo-600 to-blue-700',
            textColor: 'text-indigo-600',
            bgLight: 'bg-indigo-50',
            roleName: 'Admin',
            path: '/admin/dashboard'
        },
        {
            id: 'student',
            title: 'Student Portal',
            description: 'Access active feedback forms, share your course experiences, and contribute to institutional growth.',
            icon: GraduationCap,
            color: 'from-emerald-500 to-teal-600',
            textColor: 'text-emerald-600',
            bgLight: 'bg-emerald-50',
            roleName: 'Student',
            path: '/student/dashboard'
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative h-[85vh] flex items-center bg-slate-900 overflow-hidden">
                {/* Visual Background Elements */}
                <div className="absolute inset-0 opacity-20 select-none pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600 rounded-full blur-[120px]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/4 w-[400px] h-[400px] bg-emerald-500 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center justify-center text-center">
                    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-4xl">
                        <div className="inline-flex items-center px-3 py-1 bg-indigo-500/10 border border-indigo-400/20 rounded-full mb-6">
                            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Next-Gen Education Platform</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                            Student Feedback <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">System</span>
                        </h1>
                        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                            A seamless bridge between administrators and students. Transform insights into action with our professional feedback management ecosystem.
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center">
                            <a href="#join" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/30">
                                Get Started
                            </a>
                            <Link to="/login" className="bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-700 transition-all">
                                Sign In
                            </Link>
                        </div>
                    </div>

                </div>
            </section>

            {/* Role Selection Section */}
            <section id="join" className="py-24 bg-white relative">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Choose Your Role</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg">Select the portal you wish to access or create a new account for your specific needs.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {roles.map((role) => (
                            <div key={role.id} className="group relative bg-white border border-slate-100 p-8 rounded-[2rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                                <div className={cn("inline-flex p-4 rounded-2xl mb-6 shadow-sm", role.bgLight)}>
                                    <role.icon className={role.textColor} size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-800 mb-4">{role.title}</h3>
                                <p className="text-slate-500 mb-8 leading-relaxed">
                                    {role.description}
                                </p>
                                <div className="flex flex-col space-y-3">
                                    <Link
                                        to={`/login?role=${role.roleName}`}
                                        className={cn("w-full py-4 rounded-xl text-center font-bold text-white shadow-lg transition-all", "bg-gradient-to-r " + role.color + " hover:opacity-90")}
                                    >
                                        Log In as {role.roleName}
                                    </Link>
                                    <Link
                                        to={`/register?role=${role.roleName}`}
                                        className="w-full py-4 rounded-xl text-center font-bold text-slate-600 hover:bg-slate-50 border border-slate-200 transition-all"
                                    >
                                        Don't have an account? Create one
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

// Local cn utility for convenience
function cn(...inputs) {
    return inputs.filter(Boolean).join(' ');
}

export default Landing;
