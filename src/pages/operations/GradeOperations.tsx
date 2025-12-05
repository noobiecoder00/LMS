import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { Grade } from '../../types/types';

const mockGrades: Grade[] = [
    { id: '1', studentId: '1', courseId: '1', score: 85, maxScore: 100, percentage: 85, letterGrade: 'B', gradedDate: '2024-12-01' },
    { id: '2', studentId: '2', courseId: '1', score: 92, maxScore: 100, percentage: 92, letterGrade: 'A', gradedDate: '2024-12-01' },
];

const GradeOperations: React.FC = () => {
    const [grades, setGrades] = useState<Grade[]>(mockGrades);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingGrade, setEditingGrade] = useState<Grade | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const [formData, setFormData] = useState({ studentId: '', courseId: '', score: 0, maxScore: 100, remarks: '' });

    const calculateGrade = (score: number, maxScore: number) => {
        const percentage = (score / maxScore) * 100;
        let letterGrade = 'F';
        if (percentage >= 90) letterGrade = 'A';
        else if (percentage >= 80) letterGrade = 'B';
        else if (percentage >= 70) letterGrade = 'C';
        else if (percentage >= 60) letterGrade = 'D';
        return { percentage, letterGrade };
    };

    const handleAdd = () => {
        setEditingGrade(null);
        setFormData({ studentId: '', courseId: '', score: 0, maxScore: 100, remarks: '' });
        setIsModalOpen(true);
    };

    const handleEdit = (grade: Grade) => {
        setEditingGrade(grade);
        setFormData({ studentId: grade.studentId, courseId: grade.courseId, score: grade.score, maxScore: grade.maxScore, remarks: grade.remarks || '' });
        setIsModalOpen(true);
    };

    const handleDelete = (grade: Grade) => {
        if (window.confirm('Delete this grade?')) {
            setGrades(grades.filter((g) => g.id !== grade.id));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { percentage, letterGrade } = calculateGrade(formData.score, formData.maxScore);
        const gradeData = { ...formData, percentage, letterGrade, gradedDate: new Date().toISOString().split('T')[0] };

        if (editingGrade) {
            setGrades(grades.map((g) => (g.id === editingGrade.id ? { ...g, ...gradeData } : g)));
        } else {
            setGrades([...grades, { id: Date.now().toString(), ...gradeData }]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { key: 'studentId', label: 'Student', render: (value: string) => `Student ${value}` },
        { key: 'courseId', label: 'Course', render: (value: string) => `Course ${value}` },
        { key: 'score', label: 'Score', render: (value: number, row: Grade) => `${value}/${row.maxScore}` },
        { key: 'percentage', label: 'Percentage', render: (value: number) => `${value.toFixed(1)}%` },
        { key: 'letterGrade', label: 'Grade', render: (value: string) => <span className={`badge badge-${value === 'A' ? 'success' : value === 'B' ? 'info' : value === 'C' ? 'warning' : 'danger'}`}>{value}</span> },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Grade Management</h1>
                    <p className="text-gray-600 mt-1">Manage student grades</p>
                </div>
                <Button variant="primary" onClick={handleAdd}><FiPlus className="inline mr-2" />Add Grade</Button>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <Table columns={columns} data={grades.slice((currentPage - 1) * pageSize, currentPage * pageSize)} currentPage={currentPage} totalPages={Math.ceil(grades.length / pageSize)} pageSize={pageSize} totalItems={grades.length} onPageChange={setCurrentPage} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingGrade ? 'Edit Grade' : 'Add Grade'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Select label="Student" value={formData.studentId} onChange={(e) => setFormData({ ...formData, studentId: e.target.value })} options={[{ value: '1', label: 'John Doe' }, { value: '2', label: 'Jane Smith' }]} required />
                    <Select label="Course" value={formData.courseId} onChange={(e) => setFormData({ ...formData, courseId: e.target.value })} options={[{ value: '1', label: 'CS101' }, { value: '2', label: 'CS201' }]} required />
                    <Input label="Score" type="number" value={formData.score} onChange={(e) => setFormData({ ...formData, score: parseInt(e.target.value) })} required />
                    <Input label="Max Score" type="number" value={formData.maxScore} onChange={(e) => setFormData({ ...formData, maxScore: parseInt(e.target.value) })} required />
                    <Input label="Remarks" value={formData.remarks} onChange={(e) => setFormData({ ...formData, remarks: e.target.value })} />
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">{editingGrade ? 'Update' : 'Add'}</Button>
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">Cancel</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default GradeOperations;
