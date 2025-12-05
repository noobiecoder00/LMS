import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { InputSwitch } from "primereact/inputswitch";

const WorkforceCategoryMasterAdd: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        categoryName: "",
        code: "",
        description: "",
        skillLevel: "",
        activeStatus: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        navigate("/master/workforce-category");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">
                        Add Workforce Category
                    </h1>
                    <p className="text-gray-600 mt-1">Create a new workforce category</p>
                </div>
                <Button
                    variant="secondary"
                    onClick={() => navigate("/master/workforce-category")}
                >
                    Back
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Category Name"
                        value={formData.categoryName}
                        onChange={(e) =>
                            setFormData({ ...formData, categoryName: e.target.value })
                        }
                        placeholder="Enter category name"
                        required
                    />

                    <Input
                        label="Code (Optional)"
                        value={formData.code}
                        onChange={(e) =>
                            setFormData({ ...formData, code: e.target.value.toUpperCase() })
                        }
                        placeholder="Enter category code"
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
                            placeholder="Enter category description"
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-light focus:border-transparent"
                            required
                        />
                    </div>

                    <Select
                        label="Skill Level"
                        value={formData.skillLevel}
                        onChange={(e) =>
                            setFormData({ ...formData, skillLevel: e.target.value })
                        }
                        options={[
                            { value: "Low", label: "Low" },
                            { value: "Medium", label: "Medium" },
                            { value: "High", label: "High" },
                        ]}
                        required
                    />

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
                            Save Category
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/workforce-category")}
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

export default WorkforceCategoryMasterAdd;
