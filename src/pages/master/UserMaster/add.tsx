import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { MultiSelect, MultiSelectChangeEvent } from "primereact/multiselect";
import { InputSwitch } from "primereact/inputswitch";

const UserMasterAdd: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",
        role: "",
        location: "",
        languagesKnown: [] as string[],
        plantHead: [] as string[],
        activeStatus: true,
        profilePhoto: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        navigate("/master/user");
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, profilePhoto: e.target.files[0] });
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Add User</h1>
                    <p className="text-gray-600 mt-1">Create a new user</p>
                </div>
                <Button variant="secondary" onClick={() => navigate("/master/user")}>
                    Back
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Name"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Enter full name"
                            required
                        />

                        <Input
                            label="Email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="Enter email address"
                            required
                        />

                        <Input
                            label="Phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                                setFormData({ ...formData, phone: e.target.value })
                            }
                            placeholder="Enter phone number"
                            required
                        />

                        <Input
                            label="Date of Birth"
                            type="date"
                            value={formData.dob}
                            onChange={(e) =>
                                setFormData({ ...formData, dob: e.target.value })
                            }
                            required
                        />

                        <Select
                            label="Gender"
                            value={formData.gender}
                            onChange={(e) =>
                                setFormData({ ...formData, gender: e.target.value })
                            }
                            options={[
                                { value: "Male", label: "Male" },
                                { value: "Female", label: "Female" },
                                { value: "Other", label: "Other" },
                            ]}
                            required
                        />

                        <Select
                            label="Role"
                            value={formData.role}
                            onChange={(e) =>
                                setFormData({ ...formData, role: e.target.value })
                            }
                            options={[
                                { value: "Admin", label: "Admin" },
                                { value: "Manager", label: "Manager" },
                                { value: "User", label: "User" },
                            ]}
                            required
                        />

                        <Select
                            label="Location"
                            value={formData.location}
                            onChange={(e) =>
                                setFormData({ ...formData, location: e.target.value })
                            }
                            options={[
                                { value: "Plant1", label: "Plant 1" },
                                { value: "Plant2", label: "Plant 2" },
                                { value: "Plant3", label: "Plant 3" },
                            ]}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Languages Known
                        </label>
                        <MultiSelect
                            value={formData.languagesKnown}
                            onChange={(e: MultiSelectChangeEvent) =>
                                setFormData({ ...formData, languagesKnown: e.value })
                            }
                            options={[
                                { value: "English", label: "English" },
                                { value: "Hindi", label: "Hindi" },
                                { value: "Marathi", label: "Marathi" },
                                { value: "Tamil", label: "Tamil" },
                                { value: "Telugu", label: "Telugu" },
                            ]}
                            optionLabel="label"
                            placeholder="Select Languages"
                            maxSelectedLabels={3}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Plant Head
                        </label>
                        <MultiSelect
                            value={formData.plantHead}
                            onChange={(e: MultiSelectChangeEvent) =>
                                setFormData({ ...formData, plantHead: e.value })
                            }
                            options={[
                                { value: "Plant1", label: "Plant 1" },
                                { value: "Plant2", label: "Plant 2" },
                                { value: "Plant3", label: "Plant 3" },
                            ]}
                            optionLabel="label"
                            placeholder="Select Plant Head"
                            maxSelectedLabels={3}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Profile Photo (Optional)
                        </label>
                        <input
                            type="file"
                            accept="image/*"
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
                            Save User
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/user")}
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

export default UserMasterAdd;
