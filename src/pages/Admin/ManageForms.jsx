import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, MoreVertical, Trash2, Eye, Edit, Calendar, FileText } from 'lucide-react';

const ManageForms = () => {
    const [forms, setForms] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const savedForms = JSON.parse(localStorage.getItem('sfms_forms') || '[]');
        setForms(savedForms);
    }, []);

    const deleteForm = (id) => {
        if (window.confirm('Are you sure you want to delete this form? All responses will be lost.')) {
            const updatedForms = forms.filter(f => f.id !== id);
            const updatedResponses = JSON.parse(localStorage.getItem('sfms_responses') || '[]').filter(r => r.formId !== id);

            localStorage.setItem('sfms_forms', JSON.stringify(updatedForms));
            localStorage.setItem('sfms_responses', JSON.stringify(updatedResponses));
            setForms(updatedForms);
        }
    };

    const filteredForms = forms.filter(f =>
        f.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Manage Forms</h1>
                    <p className="text-gray-500">View, edit, and manage all your feedback forms.</p>
                </div>
                <Link
                    to="/admin/create-form"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-md flex items-center justify-center"
                >
                    <Plus size={18} className="mr-2" /> Create New Form
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search forms..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Form Name</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Created At</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Questions</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredForms.length > 0 ? filteredForms.map((form) => (
                                <tr key={form.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-gray-800">{form.title}</p>
                                        <p className="text-xs text-gray-500 truncate max-w-xs">{form.description || 'No description'}</p>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        <div className="flex items-center">
                                            <Calendar size={14} className="mr-2" />
                                            {new Date(form.createdAt).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-full text-xs font-bold">
                                            {form.questions.length} Questions
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="flex items-center text-sm font-medium text-green-600">
                                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                            Active
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end space-x-2">
                                            <Link
                                                to={`/admin/responses/${form.id}`}
                                                className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                                                title="View Responses"
                                            >
                                                <Eye size={18} />
                                            </Link>
                                            <button
                                                onClick={() => deleteForm(form.id)}
                                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                title="Delete Form"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center">
                                            <FileText size={48} className="text-gray-200 mb-4" />
                                            <p className="text-lg font-medium">No forms found</p>
                                            <p className="text-sm">Create your first form to start collecting feedback.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageForms;
