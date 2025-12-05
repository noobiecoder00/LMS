import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { MultiSelect, MultiSelectChangeEvent } from "primereact/multiselect";
import { InputSwitch } from "primereact/inputswitch";

const QuestionBankMasterAdd: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        questionText: "",
        difficulty: "",
        modules: [] as string[],
        questionType: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctAnswer: "",
        image: null as File | null,
        activeStatus: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        navigate("/master/question-bank");
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, image: e.target.files[0] });
        }
    };

    const showOptions = formData.questionType === "MCQ";
    const showImage = formData.questionType === "Image-based";

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Add Question</h1>
                    <p className="text-gray-600 mt-1">Create a new assessment question</p>
                </div>
                <Button
                    variant="secondary"
                    onClick={() => navigate("/master/question-bank")}
                >
                    Back
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Question Text
                        </label>
                        <textarea
                            value={formData.questionText}
                            onChange={(e) =>
                                setFormData({ ...formData, questionText: e.target.value })
                            }
                            placeholder="Enter question text"
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-light focus:border-transparent"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select
                            label="Difficulty Level"
                            value={formData.difficulty}
                            onChange={(e) =>
                                setFormData({ ...formData, difficulty: e.target.value })
                            }
                            options={[
                                { value: "L1", label: "L1 - Basic" },
                                { value: "L2", label: "L2 - Intermediate" },
                                { value: "L3", label: "L3 - Advanced" },
                                { value: "L4", label: "L4 - Expert" },
                            ]}
                            required
                        />

                        <Select
                            label="Question Type"
                            value={formData.questionType}
                            onChange={(e) =>
                                setFormData({ ...formData, questionType: e.target.value })
                            }
                            options={[
                                { value: "MCQ", label: "MCQ" },
                                { value: "True/False", label: "True/False" },
                                { value: "Image-based", label: "Image-based" },
                            ]}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Tag with Modules
                        </label>
                        <MultiSelect
                            value={formData.modules}
                            onChange={(e: MultiSelectChangeEvent) =>
                                setFormData({ ...formData, modules: e.value })
                            }
                            options={[
                                { value: "Safety Training", label: "Safety Training" },
                                { value: "Machine Operation", label: "Machine Operation" },
                                { value: "Quality Assurance", label: "Quality Assurance" },
                                { value: "Behavioral Training", label: "Behavioral Training" },
                            ]}
                            optionLabel="label"
                            placeholder="Select Modules"
                            maxSelectedLabels={3}
                            className="w-full"
                        />
                    </div>

                    {showOptions && (
                        <>
                            <div className="space-y-3">
                                <label className="block text-sm font-medium text-gray-700">
                                    Options
                                </label>
                                <Input
                                    label="Option A"
                                    value={formData.optionA}
                                    onChange={(e) =>
                                        setFormData({ ...formData, optionA: e.target.value })
                                    }
                                    placeholder="Enter option A"
                                    required
                                />
                                <Input
                                    label="Option B"
                                    value={formData.optionB}
                                    onChange={(e) =>
                                        setFormData({ ...formData, optionB: e.target.value })
                                    }
                                    placeholder="Enter option B"
                                    required
                                />
                                <Input
                                    label="Option C"
                                    value={formData.optionC}
                                    onChange={(e) =>
                                        setFormData({ ...formData, optionC: e.target.value })
                                    }
                                    placeholder="Enter option C"
                                    required
                                />
                                <Input
                                    label="Option D"
                                    value={formData.optionD}
                                    onChange={(e) =>
                                        setFormData({ ...formData, optionD: e.target.value })
                                    }
                                    placeholder="Enter option D"
                                    required
                                />
                            </div>

                            <Select
                                label="Correct Answer"
                                value={formData.correctAnswer}
                                onChange={(e) =>
                                    setFormData({ ...formData, correctAnswer: e.target.value })
                                }
                                options={[
                                    { value: "A", label: "Option A" },
                                    { value: "B", label: "Option B" },
                                    { value: "C", label: "Option C" },
                                    { value: "D", label: "Option D" },
                                ]}
                                required
                            />
                        </>
                    )}

                    {formData.questionType === "True/False" && (
                        <Select
                            label="Correct Answer"
                            value={formData.correctAnswer}
                            onChange={(e) =>
                                setFormData({ ...formData, correctAnswer: e.target.value })
                            }
                            options={[
                                { value: "True", label: "True" },
                                { value: "False", label: "False" },
                            ]}
                            required
                        />
                    )}

                    {showImage && (
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">
                                Upload Image
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-light file:text-white hover:file:bg-primary-dark transition-colors"
                                required
                            />
                        </div>
                    )}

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
                            Save Question
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/question-bank")}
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

export default QuestionBankMasterAdd;
