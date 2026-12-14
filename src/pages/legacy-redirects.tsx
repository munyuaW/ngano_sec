import { Navigate, useLocation, useSearchParams } from "react-router";
import { departmentCategories } from "@/data/departments";
import { defaultPortalId, getPortal } from "@/data/portals";

/** Keeps links to the old static pages (departments.html#games, login.html?portal=staff) working. */
export function LegacyDepartmentsRedirect() {
  const { hash } = useLocation();
  const key = hash.slice(1).toLowerCase().replace(/[^a-z]/g, "");
  const match = departmentCategories.find((c) => c.slug.replace(/-/g, "") === key);
  return <Navigate to={match ? `/departments/${match.slug}` : "/departments"} replace />;
}

export function LegacyLoginRedirect() {
  const [params] = useSearchParams();
  const portal = getPortal(params.get("portal") ?? undefined);
  return <Navigate to={`/portals/${portal?.id ?? defaultPortalId}`} replace />;
}
