import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { InputSwitch } from "primereact/inputswitch";
import { FiPlus, FiTrash2 } from "react-icons/fi";

interface FeedbackParameterRow {
    parameter: string;
    type: string;
}

const FeedbackParameterMasterAdd: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        feedbackTitle: "",
        feedbackParameters: [{ parameter: "", type: "" }] as FeedbackParameterRow[],
        triggerCondition: "",
        mandatory: false,
        activeStatus: true,
    });

    const handleAddRow = () => {
        setFormData({
            ...formData,
            feedbackParameters: [...formData.feedbackParameters, { parameter: "", type: "" }],
        });
    };

    const handleRemoveRow = (index: number) => {
        const updatedParams = formData.feedbackParameters.filter((_, i) => i !== index);
        setFormData({ ...formData, feedbackParameters: updatedParams });
    };

    const handleParamChange = (index: number, field: keyof FeedbackParameterRow, value: string) => {
        const updatedParams = formData.feedbackParameters.map((item, i) => {
            if (i === index) {
                return { ...item, [field]: value };
            }
            return item;
        });
        setFormData({ ...formData, feedbackParameters: updatedParams });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        navigate("/master/feedback-parameter");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">
                        Add Feedback Parameter
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Create a new feedback parameter
                    </p>
                </div>
                <Button
                    variant="secondary"
                    onClick={() => navigate("/master/feedback-parameter")}
                >
                    Back
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-6">

                    <Input
                        label="Feedback Title"
                        value={formData.feedbackTitle}
                        onChange={(e) => setFormData({ ...formData, feedbackTitle: e.target.value })}
                        placeholder="Enter Feedback Title"
                        required
                    />

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Feedback Parameters
                        </label>
                        <div className="border rounded-lg overflow-hidden">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-700 font-medium border-b">
                                    <tr>
                                        <th className="px-4 py-3 w-1/2">Parameter Name</th>
                                        <th className="px-4 py-3 w-1/3">Feedback Type</th>
                                        <th className="px-4 py-3 text-center w-[100px]">
                                            <button
                                                type="button"
                                                onClick={handleAddRow}
                                                className="p-1.5 text-primary-600 hover:bg-primary-50 rounded-full transition-colors"
                                                title="Add Row"
                                            >
                                                <FiPlus size={18} />
                                            </button>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {formData.feedbackParameters.map((row, index) => (
                                        <tr key={index} className="hover:bg-gray-50">
                                            <td className="px-4 py-2">
                                                <Input
                                                    value={row.parameter}
                                                    onChange={(e) => handleParamChange(index, "parameter", e.target.value)}
                                                    placeholder="Enter parameter"
                                                    className="mb-0"
                                                />
                                            </td>
                                            <td className="px-4 py-2">
                                                <select
                                                    value={row.type}
                                                    onChange={(e) => handleParamChange(index, "type", e.target.value)}
                                                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-2.5"
                                                    required
                                                >
                                                    <option value="" disabled>Select Type</option>
                                                    <option value="Rating Scale">Rating Scale (1-5)</option>
                                                    <option value="Descriptive">Descriptive (textarea)</option>
                                                    <option value="Yes/No">Yes/No</option>
                                                </select>
                                            </td>
                                            <td className="px-4 py-2 text-center">
                                                {formData.feedbackParameters.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemoveRow(index)}
                                                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                                        title="Remove Row"
                                                    >
                                                        <FiTrash2 size={16} />
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <Select
                        label="Trigger Condition"
                        value={formData.triggerCondition}
                        onChange={(e) =>
                            setFormData({ ...formData, triggerCondition: e.target.value })
                        }
                        options={[
                            {
                                value: "After every training",
                                label: "Automatically after every training",
                            },
                            {
                                value: "Specific modules",
                                label: "Only for specific modules",
                            },
                        ]}
                        required
                    />

                    <div className="flex items-center gap-3">
                        <label className="text-sm font-medium text-gray-700">
                            Mandatory
                        </label>
                        <InputSwitch
                            checked={formData.mandatory}
                            onChange={(e) =>
                                setFormData({ ...formData, mandatory: e.value })
                            }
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
                            Save Feedback Parameter
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/feedback-parameter")}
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

export default FeedbackParameterMasterAdd;

