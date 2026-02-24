import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Save, X } from 'lucide-react';
import { COURSES } from '../../services/courses';

const CreateForm = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [courseId, setCourseId] = useState('');
    const [instructor, setInstructor] = useState('');
    const [questions, setQuestions] = useState([]);

    const handleCourseChange = (e) => {
        const id = e.target.value;
        setCourseId(id);
        const course = COURSES.find(c => c.id === id);
        setInstructor(course ? course.instructor : '');
    };

    const addQuestion = (type) => {
        const newQuestion = {
            id: Date.now(),
            type: type,
            text: '',
            required: true,
            options: type === 'MCQ' ? ['', ''] : []
        };
        setQuestions([...questions, newQuestion]);
    };

    const removeQuestion = (id) => {
        setQuestions(questions.filter(q => q.id !== id));
    };

    const updateQuestion = (id, field, value) => {
        setQuestions(questions.map(q => q.id === id ? { ...q, [field]: value } : q));
    };

    const updateMCQOption = (qId, optIdx, value) => {
        setQuestions(questions.map(q => {
            if (q.id === qId) {
                const newOptions = [...q.options];
                newOptions[optIdx] = value;
                return { ...q, options: newOptions };
            }
            return q;
        }));
    };

    const addMCQOption = (qId) => {
        setQuestions(questions.map(q => q.id === qId ? { ...q, options: [...q.options, ''] } : q));
    };

    const removeMCQOption = (qId, optIdx) => {
        setQuestions(questions.map(q => q.id === qId ? { ...q, options: q.options.filter((_, i) => i !== optIdx) } : q));
    };

    const handleSave = () => {
        if (!title) return alert('Please enter a form title');
        if (questions.length === 0) return alert('Please add at least one question');

        const forms = JSON.parse(localStorage.getItem('sfms_forms') || '[]');
        const newForm = {
            id: Date.now().toString(),
            title,
            description,
            courseId,
            instructor,
            questions,
            createdAt: new Date().toISOString(),
            active: true
        };

        localStorage.setItem('sfms_forms', JSON.stringify([...forms, newForm]));
        alert('Form created successfully!');
        navigate('/admin/forms');
    };

    return (
        <div className="max-w-4xl mx-auto pb-20">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Create New Form</h1>
                    <p className="text-gray-500">Design your feedback form by adding questions below.</p>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={() => navigate('/admin/dashboard')}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center"
                    >
                        <X size={18} className="mr-2" /> Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-md flex items-center transition-colors"
                    >
                        <Save size={18} className="mr-2" /> Save Form
                    </button>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Form Title"
                        className="w-full text-2xl font-bold border-none focus:ring-0 placeholder-gray-300"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-50">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase">Select Course</label>
                            <select
                                className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                value={courseId}
                                onChange={handleCourseChange}
                            >
                                <option value="">Choose a course...</option>
                                {COURSES.map(c => (
                                    <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase">Instructor</label>
                            <input
                                type="text"
                                className="w-full bg-gray-100 border border-transparent rounded-lg px-3 py-2 text-sm text-gray-500 cursor-not-allowed"
                                value={instructor}
                                readOnly
                                placeholder="Auto-populated"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-6 mb-8">
                {questions.map((q, idx) => (
                    <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative group animate-in fade-in slide-in-from-bottom-2">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-2">
                                <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded text-xs font-bold uppercase">
                                    {q.type}
                                </span>
                                <span className="text-gray-400 font-medium">Question {idx + 1}</span>
                            </div>
                            <button
                                onClick={() => removeQuestion(q.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                                title="Remove question"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <input
                            type="text"
                            placeholder="Enter your question here..."
                            className="w-full border border-gray-200 rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            value={q.text}
                            onChange={(e) => updateQuestion(q.id, 'text', e.target.value)}
                        />

                        {q.type === 'MCQ' && (
                            <div className="space-y-3 pl-4">
                                {q.options.map((opt, optIdx) => (
                                    <div key={optIdx} className="flex items-center space-x-2">
                                        <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                                        <input
                                            type="text"
                                            placeholder={`Option ${optIdx + 1}`}
                                            className="flex-1 border-b border-gray-100 focus:border-blue-500 transition-colors py-1 outline-none text-sm"
                                            value={opt}
                                            onChange={(e) => updateMCQOption(q.id, optIdx, e.target.value)}
                                        />
                                        {q.options.length > 2 && (
                                            <button
                                                onClick={() => removeMCQOption(q.id, optIdx)}
                                                className="text-gray-300 hover:text-red-500"
                                            >
                                                <X size={14} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                                <button
                                    onClick={() => addMCQOption(q.id)}
                                    className="text-blue-600 text-sm font-medium hover:underline flex items-center mt-2"
                                >
                                    <Plus size={14} className="mr-1" /> Add Option
                                </button>
                            </div>
                        )}

                        {q.type === 'Rating' && (
                            <div className="flex gap-4 pl-4 py-2">
                                {[
                                    { val: 1, label: 'Poor' },
                                    { val: 2, label: 'Average' },
                                    { val: 3, label: 'Good' },
                                    { val: 4, label: 'Excellent' }
                                ].map(opt => (
                                    <div key={opt.val} className="flex flex-col items-center justify-center w-20 h-20 border border-gray-200 rounded-xl text-gray-400 bg-gray-50 opacity-60">
                                        <span className="text-xl font-bold">{opt.val}</span>
                                        <span className="text-[10px] uppercase font-bold">{opt.label}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {q.type === 'Text' && (
                            <div className="pl-4">
                                <div className="w-full h-10 border border-gray-200 rounded-lg bg-gray-50 border-dashed" />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex justify-center space-x-4">
                {[
                    { label: 'Text', type: 'Text' },
                    { label: 'Multiple Choice', type: 'MCQ' },
                    { label: 'Rating', type: 'Rating' }
                ].map(btn => (
                    <button
                        key={btn.type}
                        onClick={() => addQuestion(btn.type)}
                        className="flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all font-medium shadow-sm"
                    >
                        <Plus size={18} className="mr-2" />
                        Add {btn.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CreateForm;
