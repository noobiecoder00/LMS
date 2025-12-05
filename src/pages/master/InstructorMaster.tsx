import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { Instructor } from '../../types/types';

const mockInstructors: Instructor[] = [
    { id: '1', employeeId: 'EMP001', firstName: 'John', lastName: 'Smith', email: 'jsmith@example.com', phone: '555-0001', departmentId: '1', specialization: 'Software Engineering', joinDate: '2020-01-15', status: 'active' },
    { id: '2', employeeId: 'EMP002', firstName: 'Jane', lastName: 'Doe', email: 'jdoe@example.com', phone: '555-0002', departmentId: '1', specialization: 'Data Science', joinDate: '2021-03-20', status: 'active' },
];

const InstructorMaster: React.FC = () => {
    const [instructors, setInstructors] = useState<Instructor[]>(mockInstructors);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingInstructor, setEditingInstructor] = useState<Instructor | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const [formData, setFormData] = useState({
        employeeId: '', firstName: '', lastName: '', email: '', phone: '', departmentId: '', specialization: '', joinDate: '', status: 'active' as 'active' | 'inactive',
    });

    const handleAdd = () => {
        setEditingInstructor(null);
        setFormData({ employeeId: '', firstName: '', lastName: '', email: '', phone: '', departmentId: '', specialization: '', joinDate: new Date().toISOString().split('T')[0], status: 'active' });
        setIsModalOpen(true);
    };

    const handleEdit = (instructor: Instructor) => {
        setEditingInstructor(instructor);
        setFormData({ employeeId: instructor.employeeId, firstName: instructor.firstName, lastName: instructor.lastName, email: instructor.email, phone: instructor.phone, departmentId: instructor.departmentId, specialization: instructor.specialization, joinDate: instructor.joinDate, status: instructor.status });
        setIsModalOpen(true);
    };

    const handleDelete = (instructor: Instructor) => {
        if (window.confirm(`Delete "${instructor.firstName} ${instructor.lastName}"?`)) {
            setInstructors(instructors.filter((i) => i.id !== instructor.id));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingInstructor) {
            setInstructors(instructors.map((i) => (i.id === editingInstructor.id ? { ...i, ...formData } : i)));
        } else {
            setInstructors([...instructors, { id: Date.now().toString(), ...formData }]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { key: 'employeeId', label: 'Employee ID' },
        { key: 'firstName', label: 'Name', render: (_: any, row: Instructor) => `${row.firstName} ${row.lastName}` },
        { key: 'email', label: 'Email' },
        { key: 'specialization', label: 'Specialization' },
        { key: 'status', label: 'Status', render: (value: string) => <span className={`badge ${value === 'active' ? 'badge-success' : 'badge-danger'}`}>{value}</span> },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Instructor Management</h1>
                    <p className="text-gray-600 mt-1">Manage all instructors</p>
                </div>
                <Button variant="primary" onClick={handleAdd}><FiPlus className="inline mr-2" />Add New Instructor</Button>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <Table columns={columns} data={instructors.slice((currentPage - 1) * pageSize, currentPage * pageSize)} currentPage={currentPage} totalPages={Math.ceil(instructors.length / pageSize)} pageSize={pageSize} totalItems={instructors.length} onPageChange={setCurrentPage} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingInstructor ? 'Edit Instructor' : 'Add New Instructor'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Employee ID" value={formData.employeeId} onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })} required />
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="First Name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} required />
                        <Input label="Last Name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} required />
                    </div>
                    <Input label="Email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                    <Input label="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
                    <Input label="Specialization" value={formData.specialization} onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} required />
                    <Select label="Department" value={formData.departmentId} onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })} options={[{ value: '1', label: 'Computer Science' }, { value: '2', label: 'Mathematics' }]} required />
                    <Input label="Join Date" type="date" value={formData.joinDate} onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })} required />
                    <Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} options={[{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]} required />
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">{editingInstructor ? 'Update' : 'Add'}</Button>
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">Cancel</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default InstructorMaster;
