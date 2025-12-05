import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../components/layout/DashboardLayout";

// Auth Pages
import LoginPage from "../pages/auth/LoginPage";
import ChangePassword from "../pages/auth/ChangePassword";

// Dashboard
import DashboardPage from "../pages/dashboard/DashboardPage";

// Master Pages
import TrainingConfigurationMasterIndex from "../pages/master/TrainingConfigurationMaster/index";
import TrainingConfigurationMasterAdd from "../pages/master/TrainingConfigurationMaster/add";

// User Master
import UserMasterIndex from "../pages/master/UserMaster/index";
import UserMasterAdd from "../pages/master/UserMaster/add";

// Role Master
import RoleMasterIndex from "../pages/master/RoleMaster/index";
import RoleMasterAdd from "../pages/master/RoleMaster/add";

// Location Master
import LocationMasterIndex from "../pages/master/LocationMaster/index";
import LocationMasterAdd from "../pages/master/LocationMaster/add";

// Language Master
import LanguageMasterIndex from "../pages/master/LanguageMaster/index";
import LanguageMasterAdd from "../pages/master/LanguageMaster/add";

// Workforce Category Master
import WorkforceCategoryMasterIndex from "../pages/master/WorkforceCategoryMaster/index";
import WorkforceCategoryMasterAdd from "../pages/master/WorkforceCategoryMaster/add";

// Topic Master
import TopicMasterIndex from "../pages/master/TopicMaster/index";
import TopicMasterAdd from "../pages/master/TopicMaster/add";

// Question Bank Master
import QuestionBankMasterIndex from "../pages/master/QuestionBankMaster/index";
import QuestionBankMasterAdd from "../pages/master/QuestionBankMaster/add";

// Learning Content Master
import LearningContentMasterIndex from "../pages/master/LearningContentMaster/index";
import LearningContentMasterAdd from "../pages/master/LearningContentMaster/add";

// Feedback Parameter Master
import FeedbackParameterMasterIndex from "../pages/master/FeedbackParameterMaster/index";
import FeedbackParameterMasterAdd from "../pages/master/FeedbackParameterMaster/add";

// Global Configuration Master
import GlobalConfigurationMasterIndex from "../pages/master/GlobalConfigurationMaster/index";

import StudentMaster from "../pages/master/StudentMaster";
import InstructorMaster from "../pages/master/InstructorMaster";
import DepartmentMaster from "../pages/master/DepartmentMaster";
import TrainingModulesAdd from "../pages/master/TrainingModules/add";
import TrainingModulesIndex from "../pages/master/TrainingModules/index";

// Operations Pages
import EnrollmentOperations from "../pages/operations/EnrollmentOperations";
import AttendanceOperations from "../pages/operations/AttendanceOperations";
import AssignmentOperations from "../pages/operations/AssignmentOperations";
import GradeOperations from "../pages/operations/GradeOperations";

// Reports Pages
import StudentPerformanceReport from "../pages/reports/StudentPerformanceReport";
import AttendanceReport from "../pages/reports/AttendanceReport";
import CourseCompletionReport from "../pages/reports/CourseCompletionReport";
import DepartmentStatisticsReport from "../pages/reports/DepartmentStatisticsReport";

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Routes>
                  <Route path="/dashboard" element={<DashboardPage />} />

                  {/* Master Routes */}

                  {/* User Master */}
                  <Route path="/master/user" element={<UserMasterIndex />} />
                  <Route path="/master/user/add" element={<UserMasterAdd />} />

                  {/* Role Master */}
                  <Route path="/master/role" element={<RoleMasterIndex />} />
                  <Route path="/master/role/add" element={<RoleMasterAdd />} />

                  {/* Location Master */}
                  <Route path="/master/location" element={<LocationMasterIndex />} />
                  <Route path="/master/location/add" element={<LocationMasterAdd />} />

                  {/* Language Master */}
                  <Route path="/master/language" element={<LanguageMasterIndex />} />
                  <Route path="/master/language/add" element={<LanguageMasterAdd />} />

                  {/* Workforce Category Master */}
                  <Route path="/master/workforce-category" element={<WorkforceCategoryMasterIndex />} />
                  <Route path="/master/workforce-category/add" element={<WorkforceCategoryMasterAdd />} />

                  {/* Topic Master */}
                  <Route path="/master/topic" element={<TopicMasterIndex />} />
                  <Route path="/master/topic/add" element={<TopicMasterAdd />} />

                  {/* Training Configuration */}
                  <Route
                    path="/master/training-configuration"
                    element={<TrainingConfigurationMasterIndex />}
                  />
                  <Route
                    path="/master/training-configuration/add"
                    element={<TrainingConfigurationMasterAdd />}
                  />

                  {/* Training Modules */}
                  <Route
                    path="/master/training-modules"
                    element={<TrainingModulesIndex />}
                  />
                  <Route
                    path="/master/training-modules/add"
                    element={<TrainingModulesAdd />}
                  />

                  {/* Question Bank Master */}
                  <Route path="/master/question-bank" element={<QuestionBankMasterIndex />} />
                  <Route path="/master/question-bank/add" element={<QuestionBankMasterAdd />} />

                  {/* Learning Content Master */}
                  <Route path="/master/learning-content" element={<LearningContentMasterIndex />} />
                  <Route path="/master/learning-content/add" element={<LearningContentMasterAdd />} />

                  {/* Feedback Parameter Master */}
                  <Route path="/master/feedback-parameter" element={<FeedbackParameterMasterIndex />} />
                  <Route path="/master/feedback-parameter/add" element={<FeedbackParameterMasterAdd />} />

                  {/* Global Configuration Master */}
                  <Route path="/master/global-configuration" element={<GlobalConfigurationMasterIndex />} />

                  {/* Legacy Routes */}
                  <Route path="/master/students" element={<StudentMaster />} />
                  <Route
                    path="/master/instructors"
                    element={<InstructorMaster />}
                  />
                  <Route
                    path="/master/departments"
                    element={<DepartmentMaster />}
                  />

                  {/* Operations Routes */}
                  <Route
                    path="/operations/enrollments"
                    element={<EnrollmentOperations />}
                  />
                  <Route
                    path="/operations/attendance"
                    element={<AttendanceOperations />}
                  />
                  <Route
                    path="/operations/assignments"
                    element={<AssignmentOperations />}
                  />
                  <Route
                    path="/operations/grades"
                    element={<GradeOperations />}
                  />

                  {/* Reports Routes */}
                  <Route
                    path="/reports/performance"
                    element={<StudentPerformanceReport />}
                  />
                  <Route
                    path="/reports/attendance"
                    element={<AttendanceReport />}
                  />
                  <Route
                    path="/reports/completion"
                    element={<CourseCompletionReport />}
                  />
                  <Route
                    path="/reports/statistics"
                    element={<DepartmentStatisticsReport />}
                  />

                  {/* Default Redirect */}
                  <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                  />
                  <Route
                    path="*"
                    element={<Navigate to="/dashboard" replace />}
                  />
                  {/* Change Password */}
                  <Route path="/change-password" element={<ChangePassword />} />

                </Routes>
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
