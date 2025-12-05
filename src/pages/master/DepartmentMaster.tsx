import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { Department } from '../../types/types';

const mockDepartments: Department[] = [
    { id: '1', code: 'CS', name: 'Computer Science', description: 'Department of Computer Science and Engineering', status: 'active', createdAt: '2024-01-01' },
    { id: '2', code: 'MATH', name: 'Mathematics', description: 'Department of Mathematics', status: 'active', createdAt: '2024-01-01' },
    { id: '3', code: 'ENG', name: 'English', description: 'Department of English Literature', status: 'active', createdAt: '2024-01-01' },
];

const DepartmentMaster: React.FC = () => {
    const [departments, setDepartments] = useState<Department[]>(mockDepartments);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const [formData, setFormData] = useState({ code: '', name: '', description: '', status: 'active' as 'active' | 'inactive' });

    const handleAdd = () => {
        setEditingDepartment(null);
        setFormData({ code: '', name: '', description: '', status: 'active' });
        setIsModalOpen(true);
    };

    const handleEdit = (department: Department) => {
        setEditingDepartment(department);
        setFormData({ code: department.code, name: department.name, description: department.description, status: department.status });
        setIsModalOpen(true);
    };

    const handleDelete = (department: Department) => {
        if (window.confirm(`Delete "${department.name}"?`)) {
            setDepartments(departments.filter((d) => d.id !== department.id));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingDepartment) {
            setDepartments(departments.map((d) => (d.id === editingDepartment.id ? { ...d, ...formData } : d)));
        } else {
            setDepartments([...departments, { id: Date.now().toString(), ...formData, createdAt: new Date().toISOString() }]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { key: 'code', label: 'Code' },
        { key: 'name', label: 'Department Name' },
        { key: 'description', label: 'Description' },
        { key: 'status', label: 'Status', render: (value: string) => <span className={`badge ${value === 'active' ? 'badge-success' : 'badge-danger'}`}>{value}</span> },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Department Management</h1>
                    <p className="text-gray-600 mt-1">Manage all departments</p>
                </div>
                <Button variant="primary" onClick={handleAdd}><FiPlus className="inline mr-2" />Add New Department</Button>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <Table columns={columns} data={departments.slice((currentPage - 1) * pageSize, currentPage * pageSize)} currentPage={currentPage} totalPages={Math.ceil(departments.length / pageSize)} pageSize={pageSize} totalItems={departments.length} onPageChange={setCurrentPage} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingDepartment ? 'Edit Department' : 'Add New Department'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Department Code" value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value })} required placeholder="e.g., CS" />
                    <Input label="Department Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea className="input" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} />
                    </div>
                    <Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} options={[{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]} required />
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">{editingDepartment ? 'Update' : 'Add'}</Button>
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">Cancel</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default DepartmentMaster;
