import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiLayers,
  FiClipboard,
  FiCheckSquare,
  FiFileText,
  FiAward,
  FiBarChart2,
  FiTrendingUp,
  FiPieChart,
  FiActivity,
  FiChevronDown,
  FiChevronRight,
  FiBookOpen,
  FiFolder,
  FiGlobe,
  FiGrid,
  FiMapPin,
  FiMessageCircle,
  FiSettings,
  FiUser,
  FiUserCheck,
  FiLock,
  FiLogOut,
} from "react-icons/fi";
import tataLogo from "../../assets/images/tsdpl_logo.png";

// ---------------- MENU ITEMS ----------------
interface MenuItem {
  label: string;
  icon: React.ReactNode;
  path?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  { label: "Dashboard", icon: <FiHome size={14} />, path: "/dashboard" },
  {
    label: "Master",
    icon: <FiLayers size={14} />,
    children: [
      {
        label: "User",
        icon: <FiUser size={14} />,
        path: "/master/user",
      },
      {
        label: "Role",
        icon: <FiUserCheck size={14} />,
        path: "/master/role",
      },
      {
        label: "Location",
        icon: <FiMapPin size={14} />,
        path: "/master/location",
      },
      {
        label: "Language",
        icon: <FiGlobe size={14} />,
        path: "/master/language",
      },
      {
        label: "Workforce Category",
        icon: <FiLayers size={14} />,
        path: "/master/workforce-category",
      },
      {
        label: "Topic",
        icon: <FiBookOpen size={14} />,
        path: "/master/topic",
      },
      {
        label: "Training",
        icon: <FiGrid size={14} />,
        children: [
          {
            label: "Training",
            icon: <FiSettings size={14} />,
            path: "/master/training-configuration",
          },
          {
            label: "Modules",
            icon: <FiFolder size={14} />,
            path: "/master/training-modules",
          },
          {
            label: "Question Bank",
            icon: <FiFileText size={14} />,
            path: "/master/question-bank",
          },
          {
            label: "Learning Content",
            icon: <FiBookOpen size={14} />,
            path: "/master/learning-content",
          }
        ],
      },

    ],
  },
  {
    label: "Operations",
    icon: <FiClipboard size={14} />,
    children: [
      {
        label: "Enrollments",
        icon: <FiCheckSquare size={14} />,
        path: "/operations/enrollments",
      },
      {
        label: "Attendance",
        icon: <FiFileText size={14} />,
        path: "/operations/attendance",
      },
      {
        label: "Assignments",
        icon: <FiClipboard size={14} />,
        path: "/operations/assignments",
      },
      {
        label: "Grades",
        icon: <FiAward size={14} />,
        path: "/operations/grades",
      },
    ],
  },
  {
    label: "Reports",
    icon: <FiBarChart2 size={14} />,
    children: [
      {
        label: "Student Performance",
        icon: <FiTrendingUp size={14} />,
        path: "/reports/performance",
      },
      {
        label: "Attendance Report",
        icon: <FiPieChart size={14} />,
        path: "/reports/attendance",
      },
      {
        label: "Course Completion",
        icon: <FiCheckSquare size={14} />,
        path: "/reports/completion",
      },
      {
        label: "Department Statistics",
        icon: <FiActivity size={14} />,
        path: "/reports/statistics",
      },
    ],
  },
  {
    label: "Settings",
    icon: <FiSettings size={14} />,
    children: [
      {
        label: "Configurations",
        icon: <FiSettings size={14} />,
        path: "/master/global-configuration",
      },
      {
        label: "Feedback",
        icon: <FiMessageCircle size={14} />,
        path: "/master/feedback-parameter/add",
      }
    ],
  },
  {
    label: "Change Password",
    icon: <FiLock size={14} />,
    path: "/change-password",
  },
  {
    label: "Logout",
    icon: <FiLogOut size={14} />,
    path: "/logout",
  },
];

// ---------------- SIDEBAR COMPONENT ----------------

interface SidebarProps {
  expanded: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ expanded }) => {
  const location = useLocation();
  // Initialize expanded menus from localStorage
  const [expandedMenus, setExpandedMenus] = useState<string[]>(() => {
    const saved = localStorage.getItem('expandedMenus');
    return saved ? JSON.parse(saved) : [];
  });

  // Check if any child in the tree matches the current path
  const hasActiveChild = (item: MenuItem): boolean => {
    if (item.path === location.pathname) return true;
    if (item.children) {
      return item.children.some((child) => hasActiveChild(child));
    }
    return false;
  };

  // Auto-expand menus when a child route is active
  React.useEffect(() => {
    const menusToExpand: string[] = [];

    const checkAndExpand = (items: MenuItem[]) => {
      items.forEach((item) => {
        if (item.children) {
          if (hasActiveChild(item)) {
            menusToExpand.push(item.label);
          }
          checkAndExpand(item.children);
        }
      });
    };

    checkAndExpand(menuItems);
    setExpandedMenus((prev) => {
      // Merge existing expanded menus with newly required ones
      const merged = [...new Set([...prev, ...menusToExpand])];
      localStorage.setItem('expandedMenus', JSON.stringify(merged));
      return merged;
    });
  }, [location.pathname]);

  const toggleMenu = (label: string) => {
    setExpandedMenus((prev) => {
      const newState = prev.includes(label)
        ? prev.filter((i) => i !== label)
        : [...prev, label];
      localStorage.setItem('expandedMenus', JSON.stringify(newState));
      return newState;
    });
  };

  const renderItem = (item: MenuItem, depth: number = 0) => {
    const active = item.path === location.pathname;
    const hasChildren = !!item.children?.length;
    const isOpen = expandedMenus.includes(item.label);
    const isChildActive = hasActiveChild(item);

    // parent menu with children
    if (hasChildren) {
      return (
        <div key={item.label}>
          <button
            onClick={() => toggleMenu(item.label)}
            className={`w-full flex items-center rounded-lg transition-all duration-200 text-sm
              ${expanded ? "justify-between px-4 py-2.5" : "justify-center py-2.5"}
              ${depth > 0 ? "hover:bg-gray-50" : ""}
              ${isChildActive ? "bg-primary-light/10 text-primary-dark font-medium" : "text-gray-700"}
            `}
          >
            <div className={`flex items-center ${expanded ? "gap-3" : ""}`}>
              {item.icon}
              {expanded && <span>{item.label}</span>}
            </div>

            {expanded && (isOpen ? <FiChevronDown size={14} /> : <FiChevronRight size={14} />)}
          </button>

          {/* Child menu */}
          {expanded && isOpen && (
            <div className="flex flex-col">
              {item.children!.map((child) => renderItem(child, depth + 1))}
            </div>
          )}
        </div>
      );
    }

    // simple menu item
    return (
      <Link
        to={item.path || "#"}
        key={item.label}
        className={`flex rounded-lg transition-all duration-200 text-sm
        ${expanded ? `py-2.5 gap-3 justify-start ${depth > 0 ? 'pl-12 pr-4' : 'px-4'}` : "p-2.5 justify-center"}
        ${active
            ? "text-white bg-gradient-to-r from-primary-dark to-primary-light"
            : "text-gray-700 hover:bg-gray-50"
          }
      `}
      >
        {item.icon}
        {expanded && <span>{item.label}</span>}
      </Link>
    );
  };

  return (
    <aside
      className={`sticky top-0 h-screen bg-white border-r border-gray-200 
        flex-shrink-0 overflow-hidden transition-all duration-300
        ${expanded ? "w-[260px]" : "w-[70px]"}
      `}
    >
      {/* Logo Section */}
      <div
        className={`flex items-center border-b border-gray-200 transition-all
        ${expanded ? "px-6 py-4 gap-3 justify-start" : "justify-center py-4"}
      `}
      >
        <img
          src={tataLogo}
          alt="Logo"
          className={`transition-all duration-300 object-contain ${expanded ? "w-full h-auto" : "h-10 w-10"
            }`}
        />
      </div>

      {/* Menu */}
      <nav className="p-4 overflow-y-auto flex flex-col gap-1">{menuItems.map((item) => renderItem(item, 0))}</nav>
    </aside>
  );
};

export default Sidebar;
