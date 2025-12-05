import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import Button from "../../../components/ui/Button";

interface TrainingConfiguration {
  id: string;
  workforceCategory: string;
  linkedTo: string;
  applicableRoles: string;
  languages: string[];
  location: string;
  status: "active" | "inactive";
}

const mockData: TrainingConfiguration[] = Array.from({ length: 15 }, (_, i) => ({
  id: (i + 1).toString(),
  workforceCategory: i % 2 === 0 ? "Operations" : "Admin",
  linkedTo: i % 3 === 0 ? "Safety" : i % 3 === 1 ? "Technical" : "Behavioral",
  applicableRoles: i % 2 === 0 ? "Supervisor" : "Operator",
  languages: ["English", "Hindi"],
  location: i % 2 === 0 ? "Plant1" : "Plant2",
  status: i % 4 === 0 ? "inactive" : "active",
}));

const TrainingConfigurationMasterIndex: React.FC = () => {
  const navigate = useNavigate();
  const [data] = useState<TrainingConfiguration[]>(mockData);

  const statusBodyTemplate = (rowData: TrainingConfiguration) => (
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
    <div className="flex gap-3 justify-center">
      <button className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition">
        <FiEdit2 size={16} />
      </button>
      <button className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition">
        <FiTrash2 size={16} />
      </button>
    </div>
  );

  const languagesBodyTemplate = (rowData: TrainingConfiguration) => (
    <span>{rowData.languages.join(", ")}</span>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Training Configurations</h1>
          <p className="text-gray-600 mt-1">Manage all training configurations in the system</p>
        </div>

        <Button
          variant="primary"
          className="text-sm"
          onClick={() => navigate("/master/training-configuration/add")}
        >
          <FiPlus className="inline mr-2" />
          Add New Training Configuration
        </Button>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <DataTable
          value={data}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          tableStyle={{ minWidth: "60rem" }}
          className="p-datatable-sm text-sm rounded-xl overflow-hidden"
          rowClassName={() => "hover:bg-gray-50 transition"}
        >
          <Column
            header="Sl"
            body={(options) => options.rowIndex + 1}
            style={{ width: "5%" }}
          />

          <Column field="workforceCategory" header="Workforce Category" sortable />
          <Column field="linkedTo" header="Linked To" sortable />
          <Column field="applicableRoles" header="Applicable Roles" sortable />

          <Column
            field="languages"
            header="Languages"
            body={languagesBodyTemplate}
          />

          <Column field="location" header="Location" sortable />

          <Column
            field="status"
            header="Status"
            body={statusBodyTemplate}
            sortable
          />

          <Column
            header="Action"
            body={actionBodyTemplate}
            style={{ width: "10%", textAlign: "center" }}
          />
        </DataTable>
      </div>
    </div>
  );
};

export default TrainingConfigurationMasterIndex;
