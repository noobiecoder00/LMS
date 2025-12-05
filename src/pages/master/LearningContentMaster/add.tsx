import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { MultiSelect, MultiSelectChangeEvent } from "primereact/multiselect";
import { InputSwitch } from "primereact/inputswitch";

const LearningContentMasterAdd: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        contentTitle: "",
        contentDescription: "",
        module: "",
        contentType: "",
        file: null as File | null,
        thumbnail: null as File | null,
        perSlideTimeLock: false,
        videoLock: false,
        antiProctoring: [] as string[],
        trackingType: "",
        autoComplete: false,
        certificateGeneration: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        navigate("/master/learning-content");
    };

    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        field: "file" | "thumbnail"
    ) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, [field]: e.target.files[0] });
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">
                        Add Learning Content
                    </h1>
                    <p className="text-gray-600 mt-1">Create new training content</p>
                </div>
                <Button
                    variant="secondary"
                    onClick={() => navigate("/master/learning-content")}
                >
                    Back
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Content Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800">
                            Content Details
                        </h3>

                        <Input
                            label="Content Title"
                            value={formData.contentTitle}
                            onChange={(e) =>
                                setFormData({ ...formData, contentTitle: e.target.value })
                            }
                            placeholder="Enter content title"
                            required
                        />

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">
                                Content Description
                            </label>
                            <textarea
                                value={formData.contentDescription}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        contentDescription: e.target.value,
                                    })
                                }
                                placeholder="Enter content description"
                                rows={4}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-light focus:border-transparent"
                                required
                            />
                        </div>

                        <Select
                            label="Associated Module"
                            value={formData.module}
                            onChange={(e) =>
                                setFormData({ ...formData, module: e.target.value })
                            }
                            options={[
                                { value: "Safety Training", label: "Safety Training" },
                                { value: "Machine Operation", label: "Machine Operation" },
                                { value: "Quality Assurance", label: "Quality Assurance" },
                            ]}
                            required
                        />

                        <Select
                            label="Content Type"
                            value={formData.contentType}
                            onChange={(e) =>
                                setFormData({ ...formData, contentType: e.target.value })
                            }
                            options={[
                                { value: "Video", label: "Video (MP4 / Streaming URL)" },
                                { value: "PDF", label: "PDF (Slide-based / Document)" },
                            ]}
                            required
                        />

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">
                                File Upload
                            </label>
                            <input
                                type="file"
                                accept={
                                    formData.contentType === "Video" ? "video/*" : ".pdf"
                                }
                                onChange={(e) => handleFileChange(e, "file")}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-light file:text-white hover:file:bg-primary-dark transition-colors"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">
                                Thumbnail (Optional)
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleFileChange(e, "thumbnail")}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-light file:text-white hover:file:bg-primary-dark transition-colors"
                            />
                        </div>
                    </div>

                    {/* Playback Controls */}
                    <div className="space-y-4 border-t pt-4">
                        <h3 className="text-lg font-semibold text-gray-800">
                            Playback Controls
                        </h3>

                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium text-gray-700">
                                Per Slide Time Lock
                            </label>
                            <InputSwitch
                                checked={formData.perSlideTimeLock}
                                onChange={(e) =>
                                    setFormData({ ...formData, perSlideTimeLock: e.value })
                                }
                            />
                            <span className="text-xs text-gray-500">
                                User must wait X seconds per slide
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium text-gray-700">
                                Video Lock
                            </label>
                            <InputSwitch
                                checked={formData.videoLock}
                                onChange={(e) =>
                                    setFormData({ ...formData, videoLock: e.value })
                                }
                            />
                            <span className="text-xs text-gray-500">
                                Disable forward/backward seeking
                            </span>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">
                                Anti-Proctoring
                            </label>
                            <MultiSelect
                                value={formData.antiProctoring}
                                onChange={(e: MultiSelectChangeEvent) =>
                                    setFormData({ ...formData, antiProctoring: e.value })
                                }
                                options={[
                                    { value: "tab_switch", label: "Detect tab switching" },
                                    {
                                        value: "minimize",
                                        label: "Detect background/minimized window",
                                    },
                                    {
                                        value: "multi_session",
                                        label: "Block multiple sessions",
                                    },
                                ]}
                                optionLabel="label"
                                placeholder="Select Anti-Proctoring Options"
                                maxSelectedLabels={3}
                                className="w-full"
                            />
                        </div>
                    </div>

                    {/* Completion Tracking */}
                    <div className="space-y-4 border-t pt-4">
                        <h3 className="text-lg font-semibold text-gray-800">
                            Completion Tracking
                        </h3>

                        <Select
                            label="Tracking Type"
                            value={formData.trackingType}
                            onChange={(e) =>
                                setFormData({ ...formData, trackingType: e.target.value })
                            }
                            options={[
                                { value: "Slide-based", label: "Slide-based progress tracking" },
                                {
                                    value: "Duration-based",
                                    label: "Video duration-based tracking",
                                },
                            ]}
                            required
                        />

                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium text-gray-700">
                                Auto Complete After 100% Viewed
                            </label>
                            <InputSwitch
                                checked={formData.autoComplete}
                                onChange={(e) =>
                                    setFormData({ ...formData, autoComplete: e.value })
                                }
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium text-gray-700">
                                Certificate Generation
                            </label>
                            <InputSwitch
                                checked={formData.certificateGeneration}
                                onChange={(e) =>
                                    setFormData({ ...formData, certificateGeneration: e.value })
                                }
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">
                            Save Content
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/learning-content")}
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

export default LearningContentMasterAdd;
