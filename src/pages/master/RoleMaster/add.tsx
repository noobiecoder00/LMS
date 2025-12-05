import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { MultiSelect, MultiSelectChangeEvent } from "primereact/multiselect";
import { InputSwitch } from "primereact/inputswitch";

const RoleMasterAdd: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        roleName: "",
        description: "",
        roleType: "",
        permissions: [] as string[],
        activeStatus: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        navigate("/master/role");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Add Role</h1>
                    <p className="text-gray-600 mt-1">Create a new role</p>
                </div>
                <Button variant="secondary" onClick={() => navigate("/master/role")}>
                    Back
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Role Name"
                        value={formData.roleName}
                        onChange={(e) =>
                            setFormData({ ...formData, roleName: e.target.value })
                        }
                        placeholder="Enter role name"
                        required
                    />

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Description
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) =>
                                setFormData({ ...formData, description: e.target.value })
                            }
                            placeholder="Enter role description"
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-light focus:border-transparent"
                            required
                        />
                    </div>

                    <Select
                        label="Role Type"
                        value={formData.roleType}
                        onChange={(e) =>
                            setFormData({ ...formData, roleType: e.target.value })
                        }
                        options={[
                            { value: "Admin", label: "Admin" },
                            { value: "Manager", label: "Manager" },
                            { value: "User", label: "User" },
                        ]}
                        required
                    />

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Permissions
                        </label>
                        <MultiSelect
                            value={formData.permissions}
                            onChange={(e: MultiSelectChangeEvent) =>
                                setFormData({ ...formData, permissions: e.value })
                            }
                            options={[
                                { value: "user_management", label: "User Management" },
                                { value: "role_management", label: "Role Management" },
                                { value: "training_management", label: "Training Management" },
                                { value: "content_management", label: "Content Management" },
                                { value: "assessment_management", label: "Assessment Management" },
                                { value: "reports_view", label: "View Reports" },
                                { value: "system_config", label: "System Configuration" },
                            ]}
                            optionLabel="label"
                            placeholder="Select Permissions"
                            maxSelectedLabels={3}
                            className="w-full"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <label className="text-sm font-medium text-gray-700">
                            Active Status
                        </label>
                        <InputSwitch
                            checked={formData.activeStatus}
                            onChange={(e) =>
                                setFormData({ ...formData, activeStatus: e.value })
                            }
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">
                            Save Role
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/role")}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RoleMasterAdd;
