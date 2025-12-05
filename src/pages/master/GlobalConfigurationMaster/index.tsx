import React, { useState } from "react";
import { TabView, TabPanel } from "primereact/tabview";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
const GlobalConfigurationMaster: React.FC = () => {
    const [assessmentSettings, setAssessmentSettings] = useState({
        perQuestionMarks: "1",
        passingCriteriaType: "",
        passingThreshold: "",
        negativeMarking: "",
        timeLimit: "",
        shuffleQuestions: false,
        shuffleOptions: false,
    });

    const handleAssessmentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Assessment Settings:", assessmentSettings);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-xl font-bold text-gray-900">
                    Global Configuration
                </h1>
                <p className="text-gray-600 mt-1">
                    Manage system-level configurations
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <TabView>
                    {/* Assessment Settings Tab */}
                    <TabPanel header="Assessment Settings">
                        <form onSubmit={handleAssessmentSubmit} className="space-y-4 mt-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Per Question Marks"
                                    type="number"
                                    value={assessmentSettings.perQuestionMarks}
                                    onChange={(e) =>
                                        setAssessmentSettings({
                                            ...assessmentSettings,
                                            perQuestionMarks: e.target.value,
                                        })
                                    }
                                    placeholder="Default: 1"
                                    required
                                />

                                <Select
                                    label="Passing Criteria Type"
                                    value={assessmentSettings.passingCriteriaType}
                                    onChange={(e) =>
                                        setAssessmentSettings({
                                            ...assessmentSettings,
                                            passingCriteriaType: e.target.value,
                                        })
                                    }
                                    options={[
                                        { value: "Percentage", label: "Percentage" },
                                        { value: "Total Marks", label: "Total Marks" },
                                    ]}
                                    required
                                />

                                <Input
                                    label="Passing Threshold"
                                    type="number"
                                    value={assessmentSettings.passingThreshold}
                                    onChange={(e) =>
                                        setAssessmentSettings({
                                            ...assessmentSettings,
                                            passingThreshold: e.target.value,
                                        })
                                    }
                                    placeholder="Enter threshold value"
                                    required
                                />

                                {/* <Input
                                    label="Negative Marking (Optional)"
                                    type="number"
                                    value={assessmentSettings.negativeMarking}
                                    onChange={(e) =>
                                        setAssessmentSettings({
                                            ...assessmentSettings,
                                            negativeMarking: e.target.value,
                                        })
                                    }
                                    placeholder="Enter negative marks"
                                /> */}


                            </div>

                            <div className="pt-4">
                                <Button type="submit" variant="primary">
                                    Save Assessment Settings
                                </Button>
                            </div>
                        </form>
                    </TabPanel>


                    {/* Training Assignment Rules Tab */}
                    <TabPanel header="Training Assignment Rules">
                        <div className="space-y-4 mt-4">
                            <p className="text-gray-600">
                                Configure rules for automatic training assignment based on
                                roles, locations, and workforce categories.
                            </p>
                            <div className="p-4 border border-gray-200 rounded-lg">
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    Auto-Assignment Rules
                                </h4>
                                <p className="text-sm text-gray-600">
                                    Define triggers and conditions for automatic training
                                    assignments
                                </p>
                            </div>
                        </div>
                    </TabPanel>

                    {/* Notification Templates Tab */}
                    <TabPanel header="Notification Templates">
                        <div className="space-y-4 mt-4">
                            <p className="text-gray-600">
                                Manage email notification templates for various events.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 border border-gray-200 rounded-lg">
                                    <h4 className="font-semibold text-gray-800 mb-2">
                                        Training Assigned
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Template for training assignment notifications
                                    </p>
                                </div>
                                <div className="p-4 border border-gray-200 rounded-lg">
                                    <h4 className="font-semibold text-gray-800 mb-2">
                                        Training Reminder
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Template for training reminder notifications
                                    </p>
                                </div>
                                <div className="p-4 border border-gray-200 rounded-lg">
                                    <h4 className="font-semibold text-gray-800 mb-2">
                                        Training Completed
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Template for training completion notifications
                                    </p>
                                </div>
                                <div className="p-4 border border-gray-200 rounded-lg">
                                    <h4 className="font-semibold text-gray-800 mb-2">
                                        Assessment Failed
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Template for assessment failure notifications
                                    </p>
                                </div>
                            </div>
                        </div>
                    </TabPanel>

                    {/* Audit Trail Tab */}
                    <TabPanel header="Audit Trail & Activity Logs">
                        <div className="space-y-4 mt-4">
                            <p className="text-gray-600">
                                View system activity logs and audit trails.
                            </p>
                            <div className="p-4 border border-gray-200 rounded-lg">
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    Activity Tracking
                                </h4>
                                <p className="text-sm text-gray-600">
                                    Tracks user login, content viewed, assessments, module
                                    assignments, and admin actions
                                </p>
                            </div>
                        </div>
                    </TabPanel>
                </TabView>
            </div>
        </div>
    );
};

export default GlobalConfigurationMaster;
