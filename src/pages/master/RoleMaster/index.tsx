import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import Button from "../../../components/ui/Button";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

interface Role {
    id: number;
    roleName: string;
    description: string;
    roleType: string;
    permissions: string;
    status: boolean;
}

const RoleMaster: React.FC = () => {
    const navigate = useNavigate();
    const [roles] = useState<Role[]>([
        {
            id: 1,
            roleName: "System Administrator",
            description: "Full system access and control",
            roleType: "Admin",
            permissions: "All Permissions",
            status: true,
        },
        {
            id: 2,
            roleName: "Training Manager",
            description: "Manage training modules and content",
            roleType: "Manager",
            permissions: "Training, Content, Reports",
            status: true,
        },
        {
            id: 3,
            roleName: "Trainee",
            description: "Access training content and assessments",
            roleType: "User",
            permissions: "View Content, Take Assessments",
            status: true,
        },
    ]);

    const statusBodyTemplate = (rowData: Role) => {
        return (
            <Tag
                value={rowData.status ? "Active" : "Inactive"}
                severity={rowData.status ? "success" : "danger"}
            />
        );
    };

    const actionBodyTemplate = (rowData: Role) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() => navigate(`/master/role/edit/${rowData.id}`)}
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
                    <h1 className="text-xl font-bold text-gray-900">Role Master</h1>
                    <p className="text-gray-600 mt-1">Manage user roles and permissions</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => navigate("/master/role/add")}
                    className="flex items-center gap-2"
                >
                    <FiPlus size={16} />
                    Add Role
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <DataTable
                    value={roles}
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: "50rem" }}
                    className="p-datatable-sm text-sm rounded-xl overflow-hidden"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} roles"
                >
                    <Column field="roleName" header="Role Name" sortable />
                    <Column field="description" header="Description" sortable />
                    <Column field="roleType" header="Role Type" sortable />
                    <Column field="permissions" header="Permissions" sortable />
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

export default RoleMaster;
