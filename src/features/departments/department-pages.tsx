import { Link, useParams } from "react-router";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import {
  departmentCategories,
  getDepartmentCategory,
} from "@/data/departments";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { NotFoundPage } from "@/pages/not-found-page";
import type { DepartmentCategory } from "@/types";
import { DepartmentCard } from "./department-card";

export function DepartmentsOverviewPage() {
  useDocumentTitle("Departments");

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {departmentCategories.map((category) => (
        <Card as="li" key={category.slug} className="flex flex-col gap-4">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Icon name={category.icon} size={24} />
          </span>
          <h2 className="text-2xl font-bold">{category.name}</h2>
          <p className="flex-1 text-pretty text-muted-foreground">
            {category.summary}
          </p>
          <p className="text-sm text-muted-foreground">
            {category.departments.map((d) => d.name).join(" · ")}
          </p>
          <Link
            to={`/departments/${category.slug}`}
            className="inline-flex items-center gap-1 self-start font-semibold text-primary underline-offset-4 hover:underline">
            Explore {category.name}
            <Icon name="chevronRight" size={16} />
          </Link>
        </Card>
      ))}
    </ul>
  );
}

export function DepartmentCategoryPage() {
  const { slug } = useParams();
  const category = getDepartmentCategory(slug);
  if (!category) return <NotFoundPage embedded />;
  return <CategoryContent category={category} />;
}

function CategoryContent({ category }: { category: DepartmentCategory }) {
  useDocumentTitle(`${category.name} Departments`);

  return (
    <Section
      id={category.slug}
      title={category.name}
      description={category.summary}>
      <div className="flex flex-col gap-6">
        {category.departments.map((department) => (
          <DepartmentCard key={department.name} department={department} />
        ))}
      </div>
    </Section>
  );
}
