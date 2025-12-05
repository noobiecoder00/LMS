import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import Button from "../../../components/ui/Button";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

interface LearningContent {
    id: number;
    contentTitle: string;
    module: string;
    contentType: string;
    trackingType: string;
    status: boolean;
}

const LearningContentMaster: React.FC = () => {
    const navigate = useNavigate();
    const [contents] = useState<LearningContent[]>([
        {
            id: 1,
            contentTitle: "Safety Procedures Video",
            module: "Safety Training",
            contentType: "Video",
            trackingType: "Duration-based",
            status: true,
        },
        {
            id: 2,
            contentTitle: "Machine Operation Manual",
            module: "Machine Operation",
            contentType: "PDF",
            trackingType: "Slide-based",
            status: true,
        },
        {
            id: 3,
            contentTitle: "Quality Standards Presentation",
            module: "Quality Assurance",
            contentType: "PDF",
            trackingType: "Slide-based",
            status: true,
        },
    ]);

    const statusBodyTemplate = (rowData: LearningContent) => {
        return (
            <Tag
                value={rowData.status ? "Active" : "Inactive"}
                severity={rowData.status ? "success" : "danger"}
            />
        );
    };

    const actionBodyTemplate = (rowData: LearningContent) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() =>
                        navigate(`/master/learning-content/edit/${rowData.id}`)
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
                        Learning Content Management
                    </h1>
                    <p className="text-gray-600 mt-1">Manage training content</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => navigate("/master/learning-content/add")}
                    className="flex items-center gap-2"
                >
                    <FiPlus size={16} />
                    Add Content
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <DataTable
                    value={contents}
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: "50rem" }}
                    className="p-datatable-sm text-sm rounded-xl overflow-hidden"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} contents"
                >
                    <Column field="contentTitle" header="Content Title" sortable />
                    <Column field="module" header="Module" sortable />
                    <Column field="contentType" header="Content Type" sortable />
                    <Column field="trackingType" header="Tracking Type" sortable />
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

export default LearningContentMaster;
