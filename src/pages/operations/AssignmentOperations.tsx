import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { Assignment } from '../../types/types';

const mockAssignments: Assignment[] = [
    { id: '1', courseId: '1', title: 'Programming Assignment 1', description: 'Basic algorithms', dueDate: '2024-12-15', maxScore: 100, status: 'active' },
    { id: '2', courseId: '1', title: 'Midterm Project', description: 'Build a web app', dueDate: '2024-12-20', maxScore: 200, status: 'active' },
];

const AssignmentOperations: React.FC = () => {
    const [assignments, setAssignments] = useState<Assignment[]>(mockAssignments);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const [formData, setFormData] = useState({ courseId: '', title: '', description: '', dueDate: '', maxScore: 100, status: 'active' as any });

    const handleAdd = () => {
        setEditingAssignment(null);
        setFormData({ courseId: '', title: '', description: '', dueDate: '', maxScore: 100, status: 'active' });
        setIsModalOpen(true);
    };

    const handleEdit = (assignment: Assignment) => {
        setEditingAssignment(assignment);
        setFormData({ courseId: assignment.courseId, title: assignment.title, description: assignment.description, dueDate: assignment.dueDate, maxScore: assignment.maxScore, status: assignment.status });
        setIsModalOpen(true);
    };

    const handleDelete = (assignment: Assignment) => {
        if (window.confirm(`Delete "${assignment.title}"?`)) {
            setAssignments(assignments.filter((a) => a.id !== assignment.id));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingAssignment) {
            setAssignments(assignments.map((a) => (a.id === editingAssignment.id ? { ...a, ...formData } : a)));
        } else {
            setAssignments([...assignments, { id: Date.now().toString(), ...formData }]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { key: 'title', label: 'Assignment Title' },
        { key: 'courseId', label: 'Course', render: (value: string) => `Course ${value}` },
        { key: 'dueDate', label: 'Due Date' },
        { key: 'maxScore', label: 'Max Score' },
        { key: 'status', label: 'Status', render: (value: string) => <span className={`badge badge-${value === 'active' ? 'success' : 'danger'}`}>{value}</span> },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Assignment Management</h1>
                    <p className="text-gray-600 mt-1">Manage course assignments</p>
                </div>
                <Button variant="primary" onClick={handleAdd}><FiPlus className="inline mr-2" />Add Assignment</Button>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <Table columns={columns} data={assignments.slice((currentPage - 1) * pageSize, currentPage * pageSize)} currentPage={currentPage} totalPages={Math.ceil(assignments.length / pageSize)} pageSize={pageSize} totalItems={assignments.length} onPageChange={setCurrentPage} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingAssignment ? 'Edit Assignment' : 'Add Assignment'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Select label="Course" value={formData.courseId} onChange={(e) => setFormData({ ...formData, courseId: e.target.value })} options={[{ value: '1', label: 'CS101' }, { value: '2', label: 'CS201' }]} required />
                    <Input label="Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea className="input" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} />
                    </div>
                    <Input label="Due Date" type="date" value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} required />
                    <Input label="Max Score" type="number" value={formData.maxScore} onChange={(e) => setFormData({ ...formData, maxScore: parseInt(e.target.value) })} required />
                    <Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} options={[{ value: 'active', label: 'Active' }, { value: 'closed', label: 'Closed' }]} required />
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">{editingAssignment ? 'Update' : 'Add'}</Button>
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">Cancel</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default AssignmentOperations;
