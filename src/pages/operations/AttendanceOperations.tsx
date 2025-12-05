import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Select from '../../components/ui/Select';
import Input from '../../components/ui/Input';
import { Attendance } from '../../types/types';

const mockAttendance: Attendance[] = [
    { id: '1', studentId: '1', courseId: '1', date: '2024-12-01', status: 'present' },
    { id: '2', studentId: '2', courseId: '1', date: '2024-12-01', status: 'absent', remarks: 'Sick' },
];

const AttendanceOperations: React.FC = () => {
    const [attendance, setAttendance] = useState<Attendance[]>(mockAttendance);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAttendance, setEditingAttendance] = useState<Attendance | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const [formData, setFormData] = useState({ studentId: '', courseId: '', date: '', status: 'present' as any, remarks: '' });

    const handleAdd = () => {
        setEditingAttendance(null);
        setFormData({ studentId: '', courseId: '', date: new Date().toISOString().split('T')[0], status: 'present', remarks: '' });
        setIsModalOpen(true);
    };

    const handleEdit = (att: Attendance) => {
        setEditingAttendance(att);
        setFormData({ studentId: att.studentId, courseId: att.courseId, date: att.date, status: att.status, remarks: att.remarks || '' });
        setIsModalOpen(true);
    };

    const handleDelete = (att: Attendance) => {
        if (window.confirm('Delete this attendance record?')) {
            setAttendance(attendance.filter((a) => a.id !== att.id));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingAttendance) {
            setAttendance(attendance.map((a) => (a.id === editingAttendance.id ? { ...a, ...formData } : a)));
        } else {
            setAttendance([...attendance, { id: Date.now().toString(), ...formData }]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { key: 'studentId', label: 'Student', render: (value: string) => `Student ${value}` },
        { key: 'courseId', label: 'Course', render: (value: string) => `Course ${value}` },
        { key: 'date', label: 'Date' },
        { key: 'status', label: 'Status', render: (value: string) => <span className={`badge badge-${value === 'present' ? 'success' : value === 'late' ? 'warning' : 'danger'}`}>{value}</span> },
        { key: 'remarks', label: 'Remarks' },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Attendance Management</h1>
                    <p className="text-gray-600 mt-1">Track student attendance</p>
                </div>
                <Button variant="primary" onClick={handleAdd}><FiPlus className="inline mr-2" />Add Attendance</Button>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <Table columns={columns} data={attendance.slice((currentPage - 1) * pageSize, currentPage * pageSize)} currentPage={currentPage} totalPages={Math.ceil(attendance.length / pageSize)} pageSize={pageSize} totalItems={attendance.length} onPageChange={setCurrentPage} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingAttendance ? 'Edit Attendance' : 'Add Attendance'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Select label="Student" value={formData.studentId} onChange={(e) => setFormData({ ...formData, studentId: e.target.value })} options={[{ value: '1', label: 'John Doe' }, { value: '2', label: 'Jane Smith' }]} required />
                    <Select label="Course" value={formData.courseId} onChange={(e) => setFormData({ ...formData, courseId: e.target.value })} options={[{ value: '1', label: 'CS101' }, { value: '2', label: 'CS201' }]} required />
                    <Input label="Date" type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
                    <Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} options={[{ value: 'present', label: 'Present' }, { value: 'absent', label: 'Absent' }, { value: 'late', label: 'Late' }, { value: 'excused', label: 'Excused' }]} required />
                    <Input label="Remarks" value={formData.remarks} onChange={(e) => setFormData({ ...formData, remarks: e.target.value })} />
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">{editingAttendance ? 'Update' : 'Add'}</Button>
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">Cancel</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default AttendanceOperations;
