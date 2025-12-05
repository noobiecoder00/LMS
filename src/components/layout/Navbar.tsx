import React from "react";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiUser, FiMenu } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { logout } from "../../features/auth/auth.slice";

interface NavbarProps {
  onToggleSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Menu Icon */}
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-4"
          aria-label="Toggle Sidebar"
        >
          <FiMenu size={24} className="text-gray-700" />
        </button>

        <div className="flex-1">
          <div className="relative">
            <h2 className="text-xl font-bold text-gray-900 text-left">
              LMS for Blue-Collared Workforce
            </h2>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 ml-4">


          {/* User Menu */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">
                {user?.fullName}
              </p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-semibold ">
              {user?.fullName?.charAt(0) || <FiUser />}
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <FiLogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
