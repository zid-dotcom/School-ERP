import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Public Layout & Pages
import { PublicLayout } from "../components/public/PublicLayout";
import { HomePage } from "../pages/public/HomePage";
import { AboutPage } from "../pages/public/AboutPage";
import { AcademicsPage } from "../pages/public/AcademicsPage";
import { AdmissionsPage } from "../pages/public/AdmissionsPage";
import { FacilitiesPage } from "../pages/public/FacilitiesPage";
import { ActivitiesPage } from "../pages/public/ActivitiesPage";
import { NewsEventsPage } from "../pages/public/NewsEventsPage";
import { GalleryPage } from "../pages/public/GalleryPage";
import { ContactPage } from "../pages/public/ContactPage";

// ERP Layout & Pages
import { LoginPage } from "../pages/erp/LoginPage";
import { ERPLayout } from "../components/erp/ERPLayout";
import { DashboardPage } from "../pages/erp/DashboardPage";
import { StudentsPage } from "../pages/erp/StudentsPage";
import { StudentDetailPage } from "../pages/erp/StudentDetailPage";
import { TeachersPage } from "../pages/erp/TeachersPage";
import { ClassesPage } from "../pages/erp/ClassesPage";
import { FeesPage } from "../pages/erp/FeesPage";
import { FeeStructuresPage } from "../pages/erp/FeeStructuresPage";
import { PaymentsPage } from "../pages/erp/PaymentsPage";
import { StudentFeeProfilePage } from "../pages/erp/StudentFeeProfilePage";
import { AttendancePage } from "../pages/erp/AttendancePage";
import { ResultsPage } from "../pages/erp/ResultsPage";
import { NoticesPage } from "../pages/erp/NoticesPage";
import { ReportsPage } from "../pages/erp/ReportsPage";
import { SettingsPage } from "../pages/erp/SettingsPage";

export const AppRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC WEBSITE ROUTES */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/academics" element={<AcademicsPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/news" element={<NewsEventsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* ERP LOGIN */}
      <Route path="/erp/login" element={<LoginPage />} />

      {/* PROTECTED ERP SYSTEM ROUTES */}
      <Route path="/erp" element={<ERPLayout />}>
        <Route index element={<Navigate to="/erp/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="students/:id" element={<StudentDetailPage />} />
        <Route path="teachers" element={<TeachersPage />} />
        <Route path="classes" element={<ClassesPage />} />
        <Route path="fees" element={<FeesPage />} />
        <Route path="fees/structures" element={<FeeStructuresPage />} />
        <Route path="fees/payments" element={<PaymentsPage />} />
        <Route path="fees/student/:id" element={<StudentFeeProfilePage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="results" element={<ResultsPage />} />
        <Route path="notices" element={<NoticesPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* CATCH-ALL REDIRECT */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
