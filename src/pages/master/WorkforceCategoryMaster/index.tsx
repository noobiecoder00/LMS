import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import Button from "../../../components/ui/Button";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

interface WorkforceCategory {
    id: number;
    categoryName: string;
    code: string;
    description: string;
    skillLevel: string;
    status: boolean;
}

const WorkforceCategoryMaster: React.FC = () => {
    const navigate = useNavigate();
    const [categories] = useState<WorkforceCategory[]>([
        {
            id: 1,
            categoryName: "Production Operators",
            code: "PROD-OP",
            description: "Frontline production workers",
            skillLevel: "Medium",
            status: true,
        },
        {
            id: 2,
            categoryName: "Maintenance Technicians",
            code: "MAINT-TECH",
            description: "Equipment maintenance staff",
            skillLevel: "High",
            status: true,
        },
        {
            id: 3,
            categoryName: "Quality Inspectors",
            code: "QC-INSP",
            description: "Quality control personnel",
            skillLevel: "Medium",
            status: true,
        },
    ]);

    const statusBodyTemplate = (rowData: WorkforceCategory) => {
        return (
            <Tag
                value={rowData.status ? "Active" : "Inactive"}
                severity={rowData.status ? "success" : "danger"}
            />
        );
    };

    const skillLevelBodyTemplate = (rowData: WorkforceCategory) => {
        const severity =
            rowData.skillLevel === "High"
                ? "danger"
                : rowData.skillLevel === "Medium"
                    ? "warning"
                    : "success";
        return <Tag value={rowData.skillLevel} severity={severity} />;
    };

    const actionBodyTemplate = (rowData: WorkforceCategory) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() =>
                        navigate(`/master/workforce-category/edit/${rowData.id}`)
                    }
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
                    <h1 className="text-xl font-bold text-gray-900">
                        Workforce Category Master
                    </h1>
                    <p className="text-gray-600 mt-1">Manage workforce categories</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => navigate("/master/workforce-category/add")}
                    className="flex items-center gap-2"
                >
                    <FiPlus size={16} />
                    Add Category
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <DataTable
                    value={categories}
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: "50rem" }}
                    className="p-datatable-sm text-sm rounded-xl overflow-hidden"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} categories"
                >
                    <Column field="categoryName" header="Category Name" sortable />
                    <Column field="code" header="Code" sortable />
                    <Column field="description" header="Description" sortable />
                    <Column
                        field="skillLevel"
                        header="Skill Level"
                        body={skillLevelBodyTemplate}
                        sortable
                    />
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

export default WorkforceCategoryMaster;
