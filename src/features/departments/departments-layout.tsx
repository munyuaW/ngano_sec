import { NavLink, Outlet } from "react-router";
import { PageHero } from "@/components/ui/page-hero";
import { Icon } from "@/components/ui/icon";
import { departmentCategories } from "@/data/departments";
import { cn } from "@/lib/cn";

const tabClasses = ({ isActive }: { isActive: boolean }) =>
  cn(
    "inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 font-semibold transition-colors",
    isActive ?
      "border-primary bg-primary text-primary-foreground"
    : "border-border bg-surface text-foreground hover:border-primary hover:text-primary",
  );

export function DepartmentsLayout() {
  return (
    <>
      <PageHero
        title="Departments"
        description="Meet the teams that teach, coach and support our learners, from the classroom to the pitch."
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 md:px-8">
        <nav aria-label="Department categories">
          <ul className="flex gap-2 overflow-x-auto pb-2">
            <li>
              <NavLink to="/departments" end className={tabClasses}>
                All
              </NavLink>
            </li>
            {departmentCategories.map((category) => (
              <li key={category.slug}>
                <NavLink
                  to={`/departments/${category.slug}`}
                  className={tabClasses}>
                  <Icon name={category.icon} size={16} />
                  {category.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Outlet />
      </div>
    </>
  );
}
