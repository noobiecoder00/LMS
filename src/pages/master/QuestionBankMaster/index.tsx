import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import Button from "../../../components/ui/Button";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

interface Question {
    id: number;
    questionText: string;
    difficulty: string;
    module: string;
    questionType: string;
    status: boolean;
}

const QuestionBankMaster: React.FC = () => {
    const navigate = useNavigate();
    const [questions] = useState<Question[]>([
        {
            id: 1,
            questionText: "What is the primary safety protocol?",
            difficulty: "L1",
            module: "Safety Training",
            questionType: "MCQ",
            status: true,
        },
        {
            id: 2,
            questionText: "Identify the correct machine operation sequence",
            difficulty: "L2",
            module: "Machine Operation",
            questionType: "Image-based",
            status: true,
        },
        {
            id: 3,
            questionText: "Quality standards must be followed at all times",
            difficulty: "L1",
            module: "Quality Assurance",
            questionType: "True/False",
            status: true,
        },
    ]);

    const statusBodyTemplate = (rowData: Question) => {
        return (
            <Tag
                value={rowData.status ? "Active" : "Inactive"}
                severity={rowData.status ? "success" : "danger"}
            />
        );
    };

    const difficultyBodyTemplate = (rowData: Question) => {
        const severity =
            rowData.difficulty === "L4"
                ? "danger"
                : rowData.difficulty === "L3"
                    ? "warning"
                    : rowData.difficulty === "L2"
                        ? "info"
                        : "success";
        return <Tag value={rowData.difficulty} severity={severity} />;
    };

    const actionBodyTemplate = (rowData: Question) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() => navigate(`/master/question-bank/edit/${rowData.id}`)}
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
                    <h1 className="text-xl font-bold text-gray-900">Question Bank</h1>
                    <p className="text-gray-600 mt-1">Manage assessment questions</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => navigate("/master/question-bank/add")}
                    className="flex items-center gap-2"
                >
                    <FiPlus size={16} />
                    Add Question
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <DataTable
                    value={questions}
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    className="p-datatable-sm text-sm rounded-xl overflow-hidden"
                    tableStyle={{ minWidth: "50rem" }}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} questions"
                >
                    <Column field="questionText" header="Question" sortable />
                    <Column
                        field="difficulty"
                        header="Difficulty"
                        body={difficultyBodyTemplate}
                        sortable
                    />
                    <Column field="module" header="Module" sortable />
                    <Column field="questionType" header="Type" sortable />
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

export default QuestionBankMaster;
