import { Navigate, Route, Routes } from "react-router";
import { AppLayout } from "@/components/layout/app-layout";
import { DepartmentsLayout } from "@/features/departments/departments-layout";
import { DepartmentCategoryPage, DepartmentsOverviewPage } from "@/features/departments/department-pages";
import { PortalLoginPage } from "@/features/portals/portal-login-page";
import { defaultPortalId } from "@/data/portals";
import { HomePage } from "@/pages/home-page";
import { LegacyDepartmentsRedirect, LegacyLoginRedirect } from "@/pages/legacy-redirects";
import { NotFoundPage } from "@/pages/not-found-page";

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />

        <Route path="departments" element={<DepartmentsLayout />}>
          <Route index element={<DepartmentsOverviewPage />} />
          <Route path=":slug" element={<DepartmentCategoryPage />} />
        </Route>

        <Route path="portals">
          <Route index element={<Navigate to={defaultPortalId} replace />} />
          <Route path=":portalId" element={<PortalLoginPage />} />
        </Route>

        <Route path="index.html" element={<Navigate to="/" replace />} />
        <Route path="departments.html" element={<LegacyDepartmentsRedirect />} />
        <Route path="login.html" element={<LegacyLoginRedirect />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
