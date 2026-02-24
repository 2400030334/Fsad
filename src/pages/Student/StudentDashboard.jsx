import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ChevronRight, CheckCircle, Clock, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [forms, setForms] = useState([]);
    const [responses, setResponses] = useState([]);

    useEffect(() => {
        const savedForms = JSON.parse(localStorage.getItem('sfms_forms') || '[]');
        setForms(savedForms);

        const savedResponses = JSON.parse(localStorage.getItem('sfms_responses') || '[]');
        const studentResponses = savedResponses.filter(r => r.studentEmail === user.email);
        setResponses(studentResponses);
    }, [user.email]);

    const hasSubmitted = (formId) => {
        return responses.some(r => r.formId === formId);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Available Feedback Forms</h1>
                <p className="text-gray-500">Please provide your honest feedback to help us improve.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {forms.length > 0 ? forms.map((form) => {
                    const submitted = hasSubmitted(form.id);
                    return (
                        <div key={form.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col h-full hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-2 rounded-lg ${submitted ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                                    <FileText size={20} />
                                </div>
                                {submitted && (
                                    <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                                        <CheckCircle size={12} className="mr-1" /> SUBMITTED
                                    </span>
                                )}
                            </div>

                            <div className="mb-4">
                                <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors">{form.title}</h3>
                                {form.courseId && (
                                    <div className="flex flex-col mt-2 space-y-1">
                                        <p className="text-sm font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-md w-fit">
                                            {form.courseId}
                                        </p>
                                        <div className="flex items-center text-gray-600 text-sm">
                                            <User size={14} className="mr-1" />
                                            <span>{form.instructor}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <p className="text-sm text-gray-500 mb-6 flex-1 line-clamp-2">
                                {form.description || 'Provide your feedback for this course to help us improve the learning experience.'}
                            </p>

                            <div className="pt-4 border-t border-gray-50 flex items-center justify-between mt-auto">
                                <div className="flex items-center text-xs text-gray-400">
                                    <Clock size={12} className="mr-1" />
                                    {new Date(form.createdAt).toLocaleDateString()}
                                </div>
                                {submitted ? (
                                    <button disabled className="text-gray-400 font-semibold text-sm cursor-not-allowed">
                                        Completed
                                    </button>
                                ) : (
                                    <Link
                                        to={`/student/form/${form.id}`}
                                        className="text-blue-600 font-semibold text-sm flex items-center hover:underline"
                                    >
                                        Open Form <ChevronRight size={16} />
                                    </Link>
                                )}
                            </div>
                        </div>
                    );
                }) : (
                    <div className="col-span-full bg-white p-12 rounded-xl border border-dashed border-gray-200 text-center flex flex-col items-center">
                        <FileText size={48} className="text-gray-200 mb-4" />
                        <h3 className="text-lg font-medium text-gray-600">No active forms</h3>
                        <p className="text-sm text-gray-400">There are currently no feedback forms to fill out.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;
