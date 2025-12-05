import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import Button from "../../../components/ui/Button";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    role: string;
    location: string;
    status: boolean;
}

const UserMaster: React.FC = () => {
    const navigate = useNavigate();
    const [users] = useState<User[]>([
        {
            id: 1,
            name: "John Doe",
            email: "john.doe@example.com",
            phone: "9876543210",
            role: "Admin",
            location: "Plant 1",
            status: true,
        },
        {
            id: 2,
            name: "Jane Smith",
            email: "jane.smith@example.com",
            phone: "9876543211",
            role: "Manager",
            location: "Plant 2",
            status: true,
        },
        {
            id: 3,
            name: "Mike Johnson",
            email: "mike.johnson@example.com",
            phone: "9876543212",
            role: "User",
            location: "Plant 1",
            status: false,
        },
    ]);

    const statusBodyTemplate = (rowData: User) => {
        return (
            <Tag
                value={rowData.status ? "Active" : "Inactive"}
                severity={rowData.status ? "success" : "danger"}
            />
        );
    };

    const actionBodyTemplate = (rowData: User) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() => navigate(`/master/user/edit/${rowData.id}`)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                >
                    <FiEdit2 size={16} />
                </button>
                <button
                    onClick={() => console.log("Delete", rowData.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                >
                    <FiTrash2 size={16} />
                </button>
            </div>
        );
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">User Master</h1>
                    <p className="text-gray-600 mt-1">Manage system users</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => navigate("/master/user/add")}
                    className="flex items-center gap-2"
                >
                    <FiPlus size={16} />
                    Add User
                </Button>
            </div>

            <div className="bg-white text-sm rounded-xl shadow-md p-6">
                <DataTable
                    value={users}
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    className="p-datatable-sm text-sm rounded-xl overflow-hidden"
                    tableStyle={{ minWidth: "50rem" }}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} users"
                >
                    <Column field="name" header="Name" sortable />
                    <Column field="email" header="Email" sortable />
                    <Column field="phone" header="Phone" sortable />
                    <Column field="role" header="Role" sortable />
                    <Column field="location" header="Location" sortable />
                    <Column
                        field="status"
                        header="Status"
                        body={statusBodyTemplate}
                        sortable
                    />
                    <Column
                        header="Actions"
                        body={actionBodyTemplate}
                        style={{ width: "120px" }}
                    />
                </DataTable>
            </div>
        </div>
    );
};

export default UserMaster;
