import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { Student } from '../../types/types';

const mockStudents: Student[] = [
    { id: '1', studentId: 'STU001', firstName: 'John', lastName: 'Doe', email: 'john@example.com', phone: '123-456-7890', departmentId: '1', enrollmentDate: '2024-01-15', status: 'active' },
    { id: '2', studentId: 'STU002', firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', phone: '123-456-7891', departmentId: '1', enrollmentDate: '2024-01-16', status: 'active' },
    { id: '3', studentId: 'STU003', firstName: 'Bob', lastName: 'Johnson', email: 'bob@example.com', phone: '123-456-7892', departmentId: '2', enrollmentDate: '2024-01-17', status: 'active' },
];

const StudentMaster: React.FC = () => {
    const [students, setStudents] = useState<Student[]>(mockStudents);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const [formData, setFormData] = useState({
        studentId: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        departmentId: '',
        enrollmentDate: '',
        status: 'active' as 'active' | 'inactive' | 'graduated',
    });

    const handleAdd = () => {
        setEditingStudent(null);
        setFormData({
            studentId: '',
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            departmentId: '',
            enrollmentDate: new Date().toISOString().split('T')[0],
            status: 'active',
        });
        setIsModalOpen(true);
    };

    const handleEdit = (student: Student) => {
        setEditingStudent(student);
        setFormData({
            studentId: student.studentId,
            firstName: student.firstName,
            lastName: student.lastName,
            email: student.email,
            phone: student.phone,
            departmentId: student.departmentId,
            enrollmentDate: student.enrollmentDate,
            status: student.status,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (student: Student) => {
        if (window.confirm(`Are you sure you want to delete "${student.firstName} ${student.lastName}"?`)) {
            setStudents(students.filter((s) => s.id !== student.id));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingStudent) {
            setStudents(students.map((s) => (s.id === editingStudent.id ? { ...s, ...formData } : s)));
        } else {
            const newStudent: Student = { id: Date.now().toString(), ...formData };
            setStudents([...students, newStudent]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { key: 'studentId', label: 'Student ID' },
        {
            key: 'firstName',
            label: 'Name',
            render: (_: any, row: Student) => `${row.firstName} ${row.lastName}`,
        },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        {
            key: 'status',
            label: 'Status',
            render: (value: string) => (
                <span className={`badge ${value === 'active' ? 'badge-success' : value === 'graduated' ? 'badge-info' : 'badge-danger'}`}>
                    {value}
                </span>
            ),
        },
    ];

    const paginatedStudents = students.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Student Management</h1>
                    <p className="text-gray-600 mt-1">Manage all students in the system</p>
                </div>
                <Button variant="primary" onClick={handleAdd}>
                    <FiPlus className="inline mr-2" />
                    Add New Student
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <Table
                    columns={columns}
                    data={paginatedStudents}
                    currentPage={currentPage}
                    totalPages={Math.ceil(students.length / pageSize)}
                    pageSize={pageSize}
                    totalItems={students.length}
                    onPageChange={setCurrentPage}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingStudent ? 'Edit Student' : 'Add New Student'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Student ID" value={formData.studentId} onChange={(e) => setFormData({ ...formData, studentId: e.target.value })} required placeholder="e.g., STU001" />
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="First Name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} required />
                        <Input label="Last Name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} required />
                    </div>
                    <Input label="Email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                    <Input label="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
                    <Select label="Department" value={formData.departmentId} onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })} options={[{ value: '1', label: 'Computer Science' }, { value: '2', label: 'Mathematics' }]} required />
                    <Input label="Enrollment Date" type="date" value={formData.enrollmentDate} onChange={(e) => setFormData({ ...formData, enrollmentDate: e.target.value })} required />
                    <Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} options={[{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }, { value: 'graduated', label: 'Graduated' }]} required />
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">{editingStudent ? 'Update Student' : 'Add Student'}</Button>
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">Cancel</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default StudentMaster;
