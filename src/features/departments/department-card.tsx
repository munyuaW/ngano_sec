import { Card, TagList } from "@/components/ui/card";
import { assetUrl } from "@/lib/nav";
import type { Department } from "@/types";

export function DepartmentCard({ department }: { department: Department }) {
  return (
    <Card as="article" className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <img
          src={assetUrl(department.headImage.src)}
          alt={department.headImage.alt}
          loading="lazy"
          className="size-20 shrink-0 rounded-full object-cover"
        />
        <h3 className="text-2xl font-bold">{department.name}</h3>
      </div>
      {department.subjects?.length ?
        <TagList
          items={department.subjects}
          label={`${department.name} subjects`}
        />
      : null}
      <div className="grid gap-6 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-2">
          <h4 className="text-lg font-bold">{department.statementTitle}</h4>
          <p className="text-pretty text-muted-foreground">
            {department.statement}
          </p>
        </div>
        {department.featureImage ?
          <img
            src={assetUrl(department.featureImage.src)}
            alt={department.featureImage.alt}
            loading="lazy"
            className="aspect-4/3 w-full rounded-lg object-cover md:w-64"
          />
        : null}
      </div>
    </Card>
  );
}
