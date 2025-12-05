import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import Button from "../../../components/ui/Button";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

interface Topic {
    id: number;
    topicName: string;
    category: string;
    language: string;
    difficulty: string;
    duration: number;
    status: boolean;
}

const TopicMaster: React.FC = () => {
    const navigate = useNavigate();
    const [topics] = useState<Topic[]>([
        {
            id: 1,
            topicName: "Safety Procedures",
            category: "Safety Training",
            language: "English",
            difficulty: "Easy",
            duration: 30,
            status: true,
        },
        {
            id: 2,
            topicName: "Machine Operation",
            category: "Technical Training",
            language: "English",
            difficulty: "Medium",
            duration: 60,
            status: true,
        },
        {
            id: 3,
            topicName: "Quality Standards",
            category: "Quality Assurance",
            language: "Hindi",
            difficulty: "Hard",
            duration: 45,
            status: true,
        },
    ]);

    const statusBodyTemplate = (rowData: Topic) => {
        return (
            <Tag
                value={rowData.status ? "Active" : "Inactive"}
                severity={rowData.status ? "success" : "danger"}
            />
        );
    };

    const difficultyBodyTemplate = (rowData: Topic) => {
        const severity =
            rowData.difficulty === "Hard"
                ? "danger"
                : rowData.difficulty === "Medium"
                    ? "warning"
                    : "success";
        return <Tag value={rowData.difficulty} severity={severity} />;
    };

    const actionBodyTemplate = (rowData: Topic) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() => navigate(`/master/topic/edit/${rowData.id}`)}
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
                    <h1 className="text-xl font-bold text-gray-900">Topic Master</h1>
                    <p className="text-gray-600 mt-1">Manage training topics</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => navigate("/master/topic/add")}
                    className="flex items-center gap-2"
                >
                    <FiPlus size={16} />
                    Add Topic
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <DataTable
                    value={topics}
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: "50rem" }}
                    className="p-datatable-sm text-sm rounded-xl overflow-hidden"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} topics"
                >
                    <Column field="topicName" header="Topic Name" sortable />
                    <Column field="category" header="Category" sortable />
                    <Column field="language" header="Language" sortable />
                    <Column
                        field="difficulty"
                        header="Difficulty"
                        body={difficultyBodyTemplate}
                        sortable
                    />
                    <Column
                        field="duration"
                        header="Duration (min)"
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

export default TopicMaster;
