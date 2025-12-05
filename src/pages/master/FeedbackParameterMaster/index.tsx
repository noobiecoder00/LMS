import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import Button from "../../../components/ui/Button";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

interface FeedbackParameter {
    id: number;
    feedbackTitle: string;
    parameters: string;
    feedbackType: string;
    triggerCondition: string;
    mandatory: boolean;
    status: boolean;
}

const FeedbackParameterMaster: React.FC = () => {
    const navigate = useNavigate();
    const [feedbacks] = useState<FeedbackParameter[]>([
        {
            id: 1,
            feedbackTitle: "Training Effectiveness",
            parameters: "Relevance, Quality, Engagement",
            feedbackType: "Rating Scale",
            triggerCondition: "After every training",
            mandatory: true,
            status: true,
        },
        {
            id: 2,
            feedbackTitle: "Instructor Feedback",
            parameters: "Content Quality, Effectiveness",
            feedbackType: "Descriptive",
            triggerCondition: "Specific modules",
            mandatory: false,
            status: true,
        },
    ]);

    const statusBodyTemplate = (rowData: FeedbackParameter) => {
        return (
            <Tag
                value={rowData.status ? "Active" : "Inactive"}
                severity={rowData.status ? "success" : "danger"}
            />
        );
    };

    const mandatoryBodyTemplate = (rowData: FeedbackParameter) => {
        return (
            <Tag
                value={rowData.mandatory ? "Yes" : "No"}
                severity={rowData.mandatory ? "warning" : "info"}
            />
        );
    };

    const actionBodyTemplate = (rowData: FeedbackParameter) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() =>
                        navigate(`/master/feedback-parameter/edit/${rowData.id}`)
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
                        Feedback Parameter
                    </h1>
                    <p className="text-gray-600 mt-1">Manage feedback parameters</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => navigate("/master/feedback-parameter/add")}
                    className="flex items-center gap-2"
                >
                    <FiPlus size={16} />
                    Add Feedback Parameter
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <DataTable
                    value={feedbacks}
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: "50rem" }}
                    className="p-datatable-sm text-sm rounded-xl overflow-hidden"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} feedback parameters"
                >
                    <Column field="feedbackTitle" header="Feedback Title" sortable />
                    <Column field="parameters" header="Parameters" sortable />
                    <Column field="feedbackType" header="Type" sortable />
                    <Column field="triggerCondition" header="Trigger" sortable />
                    <Column
                        field="mandatory"
                        header="Mandatory"
                        body={mandatoryBodyTemplate}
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

export default FeedbackParameterMaster;
