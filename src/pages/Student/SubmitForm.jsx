import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ChevronLeft, Send, AlertCircle } from 'lucide-react';

const SubmitForm = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState(null);
    const [answers, setAnswers] = useState({});
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const savedForms = JSON.parse(localStorage.getItem('sfms_forms') || '[]');
        const currentForm = savedForms.find(f => f.id === id);

        if (!currentForm) {
            setError('Form not found');
            return;
        }

        // Check if already submitted
        const savedResponses = JSON.parse(localStorage.getItem('sfms_responses') || '[]');
        if (savedResponses.some(r => r.formId === id && r.studentEmail === user.email)) {
            alert('You have already submitted this form.');
            navigate('/student/dashboard');
            return;
        }

        setForm(currentForm);
        // Initialize answers
        const initialAnswers = {};
        currentForm.questions.forEach(q => {
            initialAnswers[q.id] = q.type === 'Rating' ? 0 : '';
        });
        setAnswers(initialAnswers);
    }, [id, user.email, navigate]);

    const handleAnswerChange = (qId, value) => {
        setAnswers({ ...answers, [qId]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Basic validation for required fields
        const missing = form.questions.filter(q => q.required && !answers[q.id]);
        if (missing.length > 0) {
            alert('Please answer all required questions.');
            setLoading(false);
            return;
        }

        const newResponse = {
            id: Date.now().toString(),
            formId: id,
            studentEmail: user.email,
            studentName: user.name,
            answers,
            submittedAt: new Date().toISOString()
        };

        const savedResponses = JSON.parse(localStorage.getItem('sfms_responses') || '[]');
        localStorage.setItem('sfms_responses', JSON.stringify([...savedResponses, newResponse]));

        alert('Feedback submitted successfully!');
        navigate('/student/dashboard');
    };

    if (error) return (
        <div className="flex flex-col items-center justify-center p-12 text-center">
            <AlertCircle size={48} className="text-red-500 mb-4" />
            <h2 className="text-xl font-bold">{error}</h2>
            <button onClick={() => navigate('/student/dashboard')} className="mt-4 text-blue-600 hover:underline">Return to Dashboard</button>
        </div>
    );

    if (!form) return <div className="p-8 text-center text-gray-500">Loading form...</div>;

    return (
        <div className="max-w-3xl mx-auto pb-20">
            <button
                onClick={() => navigate('/student/dashboard')}
                className="flex items-center text-gray-600 hover:text-blue-600 transition-colors mb-6"
            >
                <ChevronLeft size={20} className="mr-1" /> Back to Dashboard
            </button>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{form.title}</h1>
                <p className="text-gray-500">{form.description}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {form.questions.map((q, idx) => (
                    <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <label className="block text-lg font-semibold text-gray-800 mb-4">
                            {idx + 1}. {q.text}
                            {q.required && <span className="text-red-500 ml-1">*</span>}
                        </label>

                        {q.type === 'Text' && (
                            <textarea
                                className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                                rows={3}
                                placeholder="Type your answer here..."
                                required={q.required}
                                value={answers[q.id]}
                                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                            />
                        )}

                        {q.type === 'MCQ' && (
                            <div className="space-y-3">
                                {q.options.map((option, optIdx) => (
                                    <label key={optIdx} className="flex items-center space-x-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                                        <input
                                            type="radio"
                                            name={`question-${q.id}`}
                                            className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                            required={q.required}
                                            checked={answers[q.id] === option}
                                            onChange={() => handleAnswerChange(q.id, option)}
                                        />
                                        <span className="text-gray-700">{option}</span>
                                    </label>
                                ))}
                            </div>
                        )}

                        {q.type === 'Rating' && (
                            <div className="flex flex-wrap gap-4">
                                {[
                                    { val: 1, label: 'Poor' },
                                    { val: 2, label: 'Average' },
                                    { val: 3, label: 'Good' },
                                    { val: 4, label: 'Excellent' }
                                ].map(opt => (
                                    <button
                                        key={opt.val}
                                        type="button"
                                        onClick={() => handleAnswerChange(q.id, opt.val)}
                                        className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all min-w-[80px]
                      ${answers[q.id] === opt.val
                                                ? 'bg-blue-600 border-blue-600 text-white transform scale-105 shadow-md'
                                                : 'border-gray-100 bg-gray-50 text-gray-400 hover:border-blue-200 hover:text-blue-400'}`}
                                    >
                                        <span className="text-2xl font-bold mb-1">{opt.val}</span>
                                        <span className="text-xs uppercase font-bold tracking-wider">{opt.label}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ))}

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg transform active:scale-95 transition-all disabled:opacity-50"
                    >
                        {loading ? 'Submitting...' : (
                            <>
                                Submit Feedback <Send size={18} className="ml-2" />
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SubmitForm;
