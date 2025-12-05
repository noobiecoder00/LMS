import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { InputSwitch } from "primereact/inputswitch";

const TopicMasterAdd: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        topicName: "",
        category: "",
        description: "",
        language: "",
        difficulty: "",
        duration: "",
        attachment: null as File | null,
        activeStatus: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        navigate("/master/topic");
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, attachment: e.target.files[0] });
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Add Topic</h1>
                    <p className="text-gray-600 mt-1">Create a new training topic</p>
                </div>
                <Button variant="secondary" onClick={() => navigate("/master/topic")}>
                    Back
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Topic Name"
                        value={formData.topicName}
                        onChange={(e) =>
                            setFormData({ ...formData, topicName: e.target.value })
                        }
                        placeholder="Enter topic name"
                        required
                    />

                    <Select
                        label="Category"
                        value={formData.category}
                        onChange={(e) =>
                            setFormData({ ...formData, category: e.target.value })
                        }
                        options={[
                            { value: "Safety Training", label: "Safety Training" },
                            { value: "Technical Training", label: "Technical Training" },
                            { value: "Quality Assurance", label: "Quality Assurance" },
                            { value: "Behavioral Training", label: "Behavioral Training" },
                        ]}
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
                            placeholder="Enter topic description"
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-light focus:border-transparent"
                            required
                        />
                    </div>

                    <Select
                        label="Language"
                        value={formData.language}
                        onChange={(e) =>
                            setFormData({ ...formData, language: e.target.value })
                        }
                        options={[
                            { value: "English", label: "English" },
                            { value: "Hindi", label: "Hindi" },
                            { value: "Marathi", label: "Marathi" },
                            { value: "Tamil", label: "Tamil" },
                        ]}
                        required
                    />

                    <Select
                        label="Difficulty Level"
                        value={formData.difficulty}
                        onChange={(e) =>
                            setFormData({ ...formData, difficulty: e.target.value })
                        }
                        options={[
                            { value: "Easy", label: "Easy" },
                            { value: "Medium", label: "Medium" },
                            { value: "Hard", label: "Hard" },
                        ]}
                        required
                    />

                    <Input
                        label="Estimated Duration (Minutes)"
                        type="number"
                        value={formData.duration}
                        onChange={(e) =>
                            setFormData({ ...formData, duration: e.target.value })
                        }
                        placeholder="Enter duration in minutes"
                        required
                    />

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Upload Attachment (PDF, Image)
                        </label>
                        <input
                            type="file"
                            accept=".pdf,image/*"
                            onChange={handleFileChange}
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-light file:text-white hover:file:bg-primary-dark transition-colors"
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
                            Save Topic
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/topic")}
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

export default TopicMasterAdd;
