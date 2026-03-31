import React, { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import DefaultLayout from "../layouts/DefaultLayout";
import RequireAuth from "../auth/RequireAuth";

const LandingPage = lazy(() => import("../pages/LandingPage"));
const ProjectsPage = lazy(() => import("../pages/ProjectsPage"));
const ResearchPapersPage = lazy(() => import("../pages/ResearchPapersPage"));
const StudentApplyPage = lazy(() => import("../pages/StudentApplyPage"));
const AdviserPage = lazy(() => import("../pages/AdviserPage"));
const WorkshopPage = lazy(() => import("../pages/WorkshopPage"));
const DeveloperHiredPage = lazy(() => import("../pages/DeveloperHiredPage"));
const SignupPage = lazy(() => import("../pages/SignupPage"));
const LoginPage = lazy(() => import("../pages/LoginPage"));

export default function AppRouter() {
  return (
    <Suspense fallback={<div className="p-6 text-slate-600">Loading...</div>}>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/research-papers" element={<ResearchPapersPage />} />
          <Route
            path="/hire/student-apply"
            element={
              <RequireAuth>
                <StudentApplyPage />
              </RequireAuth>
            }
          />
          <Route path="/adviser" element={<AdviserPage />} />
          <Route path="/workshops" element={<WorkshopPage />} />
        </Route>

        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/developer-hired" element={<DeveloperHiredPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

