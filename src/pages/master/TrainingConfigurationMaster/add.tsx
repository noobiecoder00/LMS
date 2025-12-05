import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { MultiSelect, MultiSelectChangeEvent } from 'primereact/multiselect';


const TrainingConfigurationMasterAdd: React.FC = () => {
  const navigate = useNavigate();
  const [workforceCategory, setWorkforceCategory] = useState("");
  const [trainingTopic, setTrainingTopic] = useState("");
  const [linkedTo, setLinkedTo] = useState("");
  const [applicableRoles, setApplicableRoles] = useState("");
  const [languageOptions, setLanguageOptions] = useState<any[]>([]);
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // const payload = {
    //   workforceCategory,
    //   trainingTopic,
    //   linkedTo,
    //   applicableRoles,
    //   languageOptions,
    //   location,
    // };
    navigate("/master/training-configuration");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Add Training
          </h1>
          <p className="text-gray-600 mt-1">Create a new training setup</p>
        </div>
        <Button
          variant="secondary"
          onClick={() => navigate("/master/training-configuration")}
        >
          Back
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-4">

          <Input
            label="Training Name"
            value={trainingTopic}
            onChange={(e) => setTrainingTopic(e.target.value)}
            placeholder="Training name"
            required
          />

          <Select
            label="Workforce Category"
            value={workforceCategory}
            onChange={(e) => setWorkforceCategory(e.target.value)}
            options={[
              { value: "Operations", label: "Operations" },
              { value: "Admin", label: "Admin" },
            ]}
            required
          />

          <Select
            label="Training Linked To"
            value={linkedTo}
            onChange={(e) => setLinkedTo(e.target.value)}
            options={[
              { value: "Safety", label: "Safety" },
              { value: "Technical", label: "Technical" },
              { value: "Behavioral", label: "Behavioral" },
            ]}
            required
          />

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Applicable Roles
            </label>
            <MultiSelect
              value={applicableRoles}
              onChange={(e) => setApplicableRoles(e.target.value)}
              options={[
                { value: "Supervisor", label: "Supervisor" },
                { value: "Operator", label: "Operator" },
                { value: "Technician", label: "Technician" },
              ]}
              optionLabel="label"
              placeholder="Select Applicable Roles"
              maxSelectedLabels={3}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Language Options
            </label>
            <MultiSelect
              value={languageOptions}
              onChange={(e: MultiSelectChangeEvent) => setLanguageOptions(e.value)}
              options={[
                { value: "English", label: "English" },
                { value: "Hindi", label: "Hindi" },
                { value: "Regional", label: "Regional" },
              ]}
              optionLabel="label"
              placeholder="Select Languages"
              maxSelectedLabels={3}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Location
            </label>
            <MultiSelect
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              options={[
                { value: "Plant1", label: "Plant1" },
                { value: "Plant2", label: "Plant2" },
              ]}
              optionLabel="label"
              placeholder="Select Languages"
              maxSelectedLabels={3}
              className="w-full"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" variant="primary" className="flex-1">
              Save Training Configuration
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/master/training-configuration")}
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

export default TrainingConfigurationMasterAdd;
