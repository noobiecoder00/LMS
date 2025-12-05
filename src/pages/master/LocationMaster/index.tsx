import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tag } from "primereact/tag";
import Button from "../../../components/ui/Button";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

interface Location {
    id: number;
    locationName: string;
    code: string;
    city: string;
    state: string;
    country: string;
    status: boolean;
}

const LocationMaster: React.FC = () => {
    const navigate = useNavigate();
    const [locations] = useState<Location[]>([
        {
            id: 1,
            locationName: "Plant 1 - Mumbai",
            code: "P1-MUM",
            city: "Mumbai",
            state: "Maharashtra",
            country: "India",
            status: true,
        },
        {
            id: 2,
            locationName: "Plant 2 - Pune",
            code: "P2-PUN",
            city: "Pune",
            state: "Maharashtra",
            country: "India",
            status: true,
        },
        {
            id: 3,
            locationName: "Plant 3 - Bangalore",
            code: "P3-BLR",
            city: "Bangalore",
            state: "Karnataka",
            country: "India",
            status: false,
        },
    ]);

    const statusBodyTemplate = (rowData: Location) => {
        return (
            <Tag
                value={rowData.status ? "Active" : "Inactive"}
                severity={rowData.status ? "success" : "danger"}
            />
        );
    };

    const actionBodyTemplate = (rowData: Location) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() => navigate(`/master/location/edit/${rowData.id}`)}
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
                    <h1 className="text-xl font-bold text-gray-900">Location Master</h1>
                    <p className="text-gray-600 mt-1">Manage locations and facilities</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => navigate("/master/location/add")}
                    className="flex items-center gap-2"
                >
                    <FiPlus size={16} />
                    Add Location
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <DataTable
                    value={locations}
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: "50rem" }}
                    className="p-datatable-sm text-sm rounded-xl overflow-hidden"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} locations"
                >
                    <Column field="locationName" header="Location Name" sortable />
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

export default LocationMaster;
