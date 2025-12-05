import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";

interface FormState {
    moduleName: string;
    pretestRequired: string;
    deliveryMethod: string;
    maxQuestions: string;
    l1: string;
    l2: string;
    l3: string;
    l4: string;
}


const TrainingModulesAdd: React.FC = () => {
    const navigate = useNavigate();

    // ----------- FORM STATE -------------
    const [formData, setFormData] = useState<FormState>({
        moduleName: "",
        pretestRequired: "",
        deliveryMethod: "",
        maxQuestions: "",
        l1: "",
        l2: "",
        l3: "",
        l4: "",
    });


    // ----------- HANDLE SUBMIT -------------
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const payload = {
            moduleName: formData.moduleName,
            pretestRequired: formData.pretestRequired,
            deliveryMethod: formData.deliveryMethod,
            maxQuestions: formData.maxQuestions,
            difficultyRatio: {
                l1: formData.l1,
                l2: formData.l2,
                l3: formData.l3,
                l4: formData.l4,
            }
        };

        console.log("Form Submitted:", payload);

        navigate("/master/training-modules");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Add Training Module</h1>
                    <p className="text-gray-600 mt-1">Create a new training module</p>
                </div>
                <Button
                    variant="secondary"
                    onClick={() => navigate("/master/training-modules")}
                >
                    Back
                </Button>
            </div>

            {/* Form Card */}
            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Module Name */}
                    <Input
                        label="Module Name"
                        value={formData.moduleName}
                        onChange={(e) =>
                            setFormData({ ...formData, moduleName: e.target.value })
                        }
                        placeholder="Enter module name"
                        required
                    />

                    {/* Pretest Required */}
                    <Select
                        label="Pretest Required"
                        value={formData.pretestRequired}
                        onChange={(e) =>
                            setFormData({ ...formData, pretestRequired: e.target.value })
                        }
                        options={[
                            { value: "Yes", label: "Yes" },
                            { value: "No", label: "No" },
                        ]}
                        required
                    />

                    {/* Delivery Method */}
                    <Select
                        label="Delivery Method"
                        value={formData.deliveryMethod}
                        onChange={(e) =>
                            setFormData({ ...formData, deliveryMethod: e.target.value })
                        }
                        options={[
                            { value: "Online", label: "Online (Web Based)" },
                            { value: "Classroom", label: "Classroom (Instructor-led)" },
                            { value: "VR", label: "VR" },
                        ]}
                        required
                    />

                    {/* Max Questions */}
                    <Input
                        label="Maximum Questions"
                        type="number"
                        value={formData.maxQuestions}
                        onChange={(e) =>
                            setFormData({ ...formData, maxQuestions: e.target.value })
                        }
                        placeholder="Enter maximum number of questions"
                        required
                    />

                    {/* Difficulty Ratio */}
                    <div className="mb-4">
                        <label className="block font-medium mb-2">Difficulty Ratio</label>

                        <div className="grid grid-cols-4 gap-3">
                            {/* L1 */}
                            <div>
                                <label className="text-sm text-gray-600">L1</label>
                                <input
                                    type="number"
                                    className="border rounded px-3 py-2 w-full"
                                    value={formData.l1}
                                    onChange={(e) =>
                                        setFormData({ ...formData, l1: e.target.value })
                                    }
                                    placeholder="L1"
                                />
                            </div>

                            {/* L2 */}
                            <div>
                                <label className="text-sm text-gray-600">L2</label>
                                <input
                                    type="number"
                                    className="border rounded px-3 py-2 w-full"
                                    value={formData.l2}
                                    onChange={(e) =>
                                        setFormData({ ...formData, l2: e.target.value })
                                    }
                                    placeholder="L2"
                                />
                            </div>

                            {/* L3 */}
                            <div>
                                <label className="text-sm text-gray-600">L3</label>
                                <input
                                    type="number"
                                    className="border rounded px-3 py-2 w-full"
                                    value={formData.l3}
                                    onChange={(e) =>
                                        setFormData({ ...formData, l3: e.target.value })
                                    }
                                    placeholder="L3"
                                />
                            </div>

                            {/* L4 */}
                            <div>
                                <label className="text-sm text-gray-600">L4</label>
                                <input
                                    type="number"
                                    className="border rounded px-3 py-2 w-full"
                                    value={formData.l4}
                                    onChange={(e) =>
                                        setFormData({ ...formData, l4: e.target.value })
                                    }
                                    placeholder="L4"
                                />
                            </div>
                        </div>
                    </div>


                    {/* Form Actions */}
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">
                            Save
                        </Button>

                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/training-modules")}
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

export default TrainingModulesAdd;
