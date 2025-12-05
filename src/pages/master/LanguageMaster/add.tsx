import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { InputSwitch } from "primereact/inputswitch";

const LanguageMasterAdd: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        languageName: "",
        code: "",
        nativeName: "",
        direction: "",
        activeStatus: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        navigate("/master/language");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Add Language</h1>
                    <p className="text-gray-600 mt-1">Create a new language</p>
                </div>
                <Button variant="secondary" onClick={() => navigate("/master/language")}>
                    Back
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Language Name"
                        value={formData.languageName}
                        onChange={(e) =>
                            setFormData({ ...formData, languageName: e.target.value })
                        }
                        placeholder="Enter language name"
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
                            Save Language
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/master/language")}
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

export default LanguageMasterAdd;
