import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { InputSwitch } from "primereact/inputswitch";

const LocationMasterAdd: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        locationName: "",
        code: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        country: "",
        pinCode: "",
        latitude: "",
        longitude: "",
        activeStatus: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        navigate("/master/location");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Add Location</h1>
                    <p className="text-gray-600 mt-1">Create a new location</p>
                </div>
                <Button variant="secondary" onClick={() => navigate("/master/location")}>
                    Back
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Location Name"
                            value={formData.locationName}
                            onChange={(e) =>
                                setFormData({ ...formData, locationName: e.target.value })
                            }
                            placeholder="Enter location name"
                            required
                        />

                        {/* 
                        <Input
                            label="Latitude (Optional)"
                            value={formData.latitude}
                            onChange={(e) =>
                                setFormData({ ...formData, latitude: e.target.value })
                            }
                            placeholder="Enter latitude"
                        />

                        <Input
                            label="Longitude (Optional)"
                            value={formData.longitude}
                            onChange={(e) =>
                                setFormData({ ...formData, longitude: e.target.value })
                            }
                            placeholder="Enter longitude"
                        /> */}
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
                            Save Location
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/location")}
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

export default LocationMasterAdd;
