import { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, User, UserPlus, AlertCircle, Shield, GraduationCap, ArrowRight } from 'lucide-react';

const Register = () => {
    const [searchParams] = useSearchParams();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Student'
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const roleParam = searchParams.get('role');
        if (roleParam === 'Admin' || roleParam === 'Student') {
            setFormData(prev => ({ ...prev, role: roleParam }));
        }
    }, [searchParams]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRoleChange = (role) => {
        setFormData({ ...formData, role });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const user = await register(formData.name, formData.email, formData.password, formData.role);
            navigate(user.role === 'Admin' ? '/admin/dashboard' : '/student/dashboard');
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const isStudent = formData.role === 'Student';
    const accentColor = isStudent ? 'text-emerald-600' : 'text-indigo-600';
    const bgColor = isStudent ? 'bg-emerald-600' : 'bg-indigo-600';
    const hoverColor = isStudent ? 'hover:bg-emerald-700' : 'hover:bg-indigo-700';
    const ringColor = isStudent ? 'focus:ring-emerald-500' : 'focus:ring-indigo-500';

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <div className={`inline-flex p-3 rounded-2xl mb-4 bg-white shadow-sm border border-slate-100 ${accentColor}`}>
                        {isStudent ? <GraduationCap size={32} /> : <Shield size={32} />}
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Join the Platform</h2>
                    <p className="text-slate-500 mt-2">Get started as a <span className={`font-bold ${accentColor}`}>{formData.role}</span></p>
                </div>

                <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 p-8 md:p-10 relative overflow-hidden">
                    <div className={`absolute top-0 left-0 w-full h-1.5 ${bgColor}`} />

                    {error && (
                        <div className="bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-xl mb-6 flex items-start space-x-3 text-sm">
                            <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                            <p className="font-medium">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Joining as...</label>
                            <div className="grid grid-cols-2 gap-3">
                                {['Student', 'Admin'].map((r) => (
                                    <button
                                        key={r}
                                        type="button"
                                        onClick={() => handleRoleChange(r)}
                                        className={`py-2.5 rounded-xl text-sm font-bold transition-all border ${formData.role === r
                                            ? `${bgColor} border-transparent text-white shadow-md`
                                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'
                                            }`}
                                    >
                                        {r}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-500 transition-colors">
                                    <User size={18} />
                                </div>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className={`w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all ${ringColor} focus:ring-2 focus:bg-white focus:border-transparent`}
                                    placeholder="Full Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">University Email</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-500 transition-colors">
                                    <Mail size={18} />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className={`w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all ${ringColor} focus:ring-2 focus:bg-white focus:border-transparent`}
                                    placeholder="yourname@university.edu"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Create Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-500 transition-colors">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    className={`w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all ${ringColor} focus:ring-2 focus:bg-white focus:border-transparent`}
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full ${bgColor} ${hoverColor} text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-[0.98] disabled:opacity-70 flex items-center justify-center space-x-2 mt-6`}
                        >
                            {isLoading ? (
                                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <UserPlus size={20} />
                                    <span>Create {formData.role} Account</span>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                        <p className="text-slate-500 font-medium">
                            Already have an account?{' '}
                            <Link to={`/login?role=${formData.role}`} className={`${accentColor} font-bold hover:underline underline-offset-4`}>
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-8 text-center text-slate-400 text-xs font-medium uppercase tracking-widest leading-loose">
                    By registering, you agree to our <br />
                    <span className="cursor-pointer hover:text-slate-600">Terms of Service</span> & <span className="cursor-pointer hover:text-slate-600">Privacy Policy</span>
                </div>
            </div>
        </div>
    );
};

export default Register;
