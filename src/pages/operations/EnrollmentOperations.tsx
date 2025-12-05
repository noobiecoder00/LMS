import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Select from '../../components/ui/Select';
import Input from '../../components/ui/Input';
import { Enrollment } from '../../types/types';

const mockEnrollments: Enrollment[] = [
    { id: '1', studentId: '1', courseId: '1', enrollmentDate: '2024-01-15', status: 'enrolled' },
    { id: '2', studentId: '2', courseId: '1', enrollmentDate: '2024-01-16', status: 'enrolled' },
    { id: '3', studentId: '3', courseId: '2', enrollmentDate: '2024-01-17', status: 'completed', grade: 'A' },
];

const EnrollmentOperations: React.FC = () => {
    const [enrollments, setEnrollments] = useState<Enrollment[]>(mockEnrollments);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEnrollment, setEditingEnrollment] = useState<Enrollment | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const [formData, setFormData] = useState({ studentId: '', courseId: '', enrollmentDate: '', status: 'enrolled' as any, grade: '' });

    const handleAdd = () => {
        setEditingEnrollment(null);
        setFormData({ studentId: '', courseId: '', enrollmentDate: new Date().toISOString().split('T')[0], status: 'enrolled', grade: '' });
        setIsModalOpen(true);
    };

    const handleEdit = (enrollment: Enrollment) => {
        setEditingEnrollment(enrollment);
        setFormData({ studentId: enrollment.studentId, courseId: enrollment.courseId, enrollmentDate: enrollment.enrollmentDate, status: enrollment.status, grade: enrollment.grade || '' });
        setIsModalOpen(true);
    };

    const handleDelete = (enrollment: Enrollment) => {
        if (window.confirm('Delete this enrollment?')) {
            setEnrollments(enrollments.filter((e) => e.id !== enrollment.id));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingEnrollment) {
            setEnrollments(enrollments.map((en) => (en.id === editingEnrollment.id ? { ...en, ...formData } : en)));
        } else {
            setEnrollments([...enrollments, { id: Date.now().toString(), ...formData }]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { key: 'studentId', label: 'Student', render: (value: string) => `Student ${value}` },
        { key: 'courseId', label: 'Course', render: (value: string) => `Course ${value}` },
        { key: 'enrollmentDate', label: 'Enrollment Date' },
        { key: 'status', label: 'Status', render: (value: string) => <span className={`badge badge-${value === 'enrolled' ? 'primary' : value === 'completed' ? 'success' : 'danger'}`}>{value}</span> },
        { key: 'grade', label: 'Grade' },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Enrollment Management</h1>
                    <p className="text-gray-600 mt-1">Manage course enrollments</p>
                </div>
                <Button variant="primary" onClick={handleAdd}><FiPlus className="inline mr-2" />Add Enrollment</Button>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <Table columns={columns} data={enrollments.slice((currentPage - 1) * pageSize, currentPage * pageSize)} currentPage={currentPage} totalPages={Math.ceil(enrollments.length / pageSize)} pageSize={pageSize} totalItems={enrollments.length} onPageChange={setCurrentPage} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingEnrollment ? 'Edit Enrollment' : 'Add Enrollment'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Select label="Student" value={formData.studentId} onChange={(e) => setFormData({ ...formData, studentId: e.target.value })} options={[{ value: '1', label: 'John Doe' }, { value: '2', label: 'Jane Smith' }]} required />
                    <Select label="Course" value={formData.courseId} onChange={(e) => setFormData({ ...formData, courseId: e.target.value })} options={[{ value: '1', label: 'CS101' }, { value: '2', label: 'CS201' }]} required />
                    <Input label="Enrollment Date" type="date" value={formData.enrollmentDate} onChange={(e) => setFormData({ ...formData, enrollmentDate: e.target.value })} required />
                    <Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} options={[{ value: 'enrolled', label: 'Enrolled' }, { value: 'completed', label: 'Completed' }, { value: 'dropped', label: 'Dropped' }]} required />
                    <Input label="Grade (if completed)" value={formData.grade} onChange={(e) => setFormData({ ...formData, grade: e.target.value })} />
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">{editingEnrollment ? 'Update' : 'Add'}</Button>
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">Cancel</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default EnrollmentOperations;
