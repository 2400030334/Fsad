import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, MessageSquare, Clock, User } from 'lucide-react';

const ViewResponses = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState(null);
    const [responses, setResponses] = useState([]);

    useEffect(() => {
        const savedForms = JSON.parse(localStorage.getItem('sfms_forms') || '[]');
        const currentForm = savedForms.find(f => f.id === id);
        setForm(currentForm);

        const savedResponses = JSON.parse(localStorage.getItem('sfms_responses') || '[]');
        const formResponses = savedResponses.filter(r => r.formId === id);
        setResponses(formResponses);
    }, [id]);

    if (!form) return <div className="p-8">Loading form data...</div>;

    return (
        <div className="space-y-6 pb-12">
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate('/admin/forms')}
                    className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                >
                    <ChevronLeft size={20} className="mr-1" /> Back to Forms
                </button>
                <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm">
                    <Download size={16} className="mr-2" /> Export CSV
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h1 className="text-2xl font-bold mb-2">{form.title}</h1>
                    <div className="flex flex-col space-y-2 mt-4 text-sm text-gray-500">
                        {form.courseId && (
                            <div className="flex items-center space-x-4">
                                <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">{form.courseId}</span>
                                <span className="flex items-center"><User size={14} className="mr-1" /> {form.instructor}</span>
                            </div>
                        )}
                        <span className="flex items-center"><Clock size={14} className="mr-1" /> Created on {new Date(form.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-100 flex items-center space-x-4 bg-gradient-to-br from-white to-orange-50">
                    <div className="p-4 rounded-2xl bg-orange-100 text-orange-600">
                        <MessageSquare size={32} />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Submissions</p>
                        <h3 className="text-4xl font-extrabold text-gray-900">{responses.length}</h3>
                        <p className="text-xs text-orange-600 font-medium mt-1">Student identities are hidden</p>
                    </div>
                </div>
            </div>

            {responses.length > 0 ? (
                <div className="space-y-6">
                    {responses.map((resp, idx) => (
                        <div key={resp.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50 px-6 py-3 border-b border-gray-100 flex justify-between items-center">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                                        <User size={16} />
                                    </div>
                                    <span className="font-bold text-gray-600 tracking-tight uppercase text-xs">Anonymized Respondent #{idx + 1}</span>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">{new Date(resp.submittedAt).toLocaleDateString()} at {new Date(resp.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <div className="p-6 space-y-4">
                                {form.questions.map(q => (
                                    <div key={q.id}>
                                        <p className="text-sm font-medium text-gray-500 mb-1">{q.text}</p>
                                        <p className="text-gray-800">
                                            {q.type === 'Rating' ? (
                                                <div className="flex flex-col">
                                                    <div className="flex items-center">
                                                        {[1, 2, 3, 4].map(n => (
                                                            <span
                                                                key={n}
                                                                className={`w-3 h-3 rounded-full mr-1 ${n <= resp.answers[q.id] ? 'bg-yellow-400' : 'bg-gray-200'}`}
                                                            ></span>
                                                        ))}
                                                        <span className="ml-2 font-bold text-sm">{resp.answers[q.id]}/4</span>
                                                    </div>
                                                    <span className="text-xs text-blue-600 font-semibold mt-1">
                                                        {resp.answers[q.id] === 1 && 'Poor'}
                                                        {resp.answers[q.id] === 2 && 'Average'}
                                                        {resp.answers[q.id] === 3 && 'Good'}
                                                        {resp.answers[q.id] === 4 && 'Excellent'}
                                                    </span>
                                                </div>
                                            ) : (
                                                resp.answers[q.id] || 'N/A'
                                            )}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white p-12 rounded-xl border border-dashed border-gray-200 text-center flex flex-col items-center">
                    <MessageSquare size={48} className="text-gray-200 mb-4" />
                    <h3 className="text-lg font-medium text-gray-600">No responses yet</h3>
                    <p className="text-sm text-gray-400">Share this form with students to start collecting feedback.</p>
                </div>
            )}
        </div>
    );
};

export default ViewResponses;
