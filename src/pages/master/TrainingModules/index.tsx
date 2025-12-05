import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import Button from "../../../components/ui/Button";
import { useNavigate } from "react-router-dom";

interface TrainingModule {
    id: string;
    workforceCategory: string;
    linkedTo: string;
    applicableRoles: string;
    languages: string[];
    location: string;
    status: "active" | "inactive";
}

const mockData: TrainingModule[] = Array.from({ length: 15 }, (_, i) => ({
    id: (i + 1).toString(),
    workforceCategory: i % 2 === 0 ? "Operations" : "Admin",
    linkedTo: i % 3 === 0 ? "Safety" : i % 3 === 1 ? "Technical" : "Behavioral",
    applicableRoles: i % 2 === 0 ? "Supervisor" : "Operator",
    languages: ["English", "Hindi"],
    location: i % 2 === 0 ? "Plant1" : "Plant2",
    status: i % 4 === 0 ? "inactive" : "active",
}));

const TrainingModulesIndex: React.FC = () => {
    const [data] = useState<TrainingModule[]>(mockData);
    const navigate = useNavigate();

    const statusBodyTemplate = (rowData: TrainingModule) => (
        <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${rowData.status === "active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
                }`}
        >
            {rowData.status === "active" ? "Active" : "Inactive"}
        </span>
    );

    const actionBodyTemplate = () => (
        <div className="flex gap-4 justify-center">
            <button className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition">
                <FiEdit2 size={16} />
            </button>
            <button className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition">
                <FiTrash2 size={16} />
            </button>
        </div>
    );

    const languagesBodyTemplate = (rowData: TrainingModule) => (
        <span className="text-gray-700">{rowData.languages.join(", ")}</span>
    );

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header Section */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Training Modules</h1>
                    <p className="text-gray-600 mt-1">Manage training modules</p>
                </div>
                <Button
                    variant="primary"
                    className="text-sm"
                    onClick={() => navigate("/master/training-modules/add")}
                >
                    <FiPlus className="inline mr-2" />
                    Add New Module
                </Button>
            </div>

            {/* Table Card */}
            <div className="bg-white rounded-2xl shadow-md p-6">
                <DataTable
                    value={data}
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25]}
                    className="p-datatable-sm text-sm rounded-xl overflow-hidden"
                    rowClassName={() => "hover:bg-gray-50 transition"}
                    tableStyle={{ minWidth: "60rem" }}
                >
                    <Column
                        header="Sl"
                        body={(options) => options.rowIndex + 1}
                        style={{ width: "5%" }}
                    />
                    <Column field="workforceCategory" header="Workforce Category" sortable />
                    <Column field="linkedTo" header="Linked to" sortable />
                    <Column field="applicableRoles" header="Applicable Roles" sortable />
                    <Column field="languages" header="Languages" body={languagesBodyTemplate} />
                    <Column field="location" header="Location" sortable />
                    <Column field="status" header="Status" body={statusBodyTemplate} sortable />
                    <Column header="Action" body={actionBodyTemplate} style={{ textAlign: "center", width: "10%" }} />
                </DataTable>
            </div>
        </div>
    );
};

export default TrainingModulesIndex;
