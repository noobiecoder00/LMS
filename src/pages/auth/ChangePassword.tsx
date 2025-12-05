import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { FiLock } from "react-icons/fi";

const ChangePassword: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError(null);
        setSuccess(null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { currentPassword, newPassword, confirmPassword } = formData;

        if (!currentPassword || !newPassword || !confirmPassword) {
            setError("All fields are required.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        if (newPassword.length < 6) {
            setError("New password must be at least 6 characters long.");
            return;
        }

        if (newPassword === currentPassword) {
            setError("New password cannot be the same as the current password.");
            return;
        }

        // Simulate API call
        console.log("Password change requested:", formData);
        setSuccess("Password changed successfully!");
        setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });

        // Optional: Navigate away after success
        // setTimeout(() => navigate("/dashboard"), 2000);
    };

    return (
        <div className="space-y-6 animate-fade-in max-w-2xl mx-auto mt-10">
            <div className="bg-white rounded-xl shadow-md p-8">
                <div className="flex items-center gap-3 mb-6 border-b pb-4">
                    <div className="p-3 bg-primary-50 rounded-full text-primary-600">
                        <FiLock size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Change Password</h1>
                        <p className="text-gray-600 text-sm">
                            Update your password to keep your account secure
                        </p>
                    </div>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-50 text-green-600 p-3 rounded-lg text-sm mb-4">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <Input
                        label="Current Password"
                        name="currentPassword"
                        type="password"
                        value={formData.currentPassword}
                        onChange={handleChange}
                        placeholder="Enter current password"
                        required
                    />

                    <Input
                        label="New Password"
                        name="newPassword"
                        type="password"
                        value={formData.newPassword}
                        onChange={handleChange}
                        placeholder="Enter new password"
                        required
                    />

                    <Input
                        label="Confirm New Password"
                        name="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm new password"
                        required
                    />

                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">
                            Update Password
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate("/dashboard")}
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

export default ChangePassword;
