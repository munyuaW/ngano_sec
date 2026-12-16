import { Card, TagList } from "@/components/ui/card";
import { ExternalLink } from "@/components/ui/external-link";
import { Section } from "@/components/ui/section";
import type { SubjectGroup } from "@/types";

export function CbeSection({ groups }: { groups: SubjectGroup[] }) {
  return (
    <Section
      id="cbe"
      title="CBE Pathways"
      description="As a cluster 4 senior school, Ngano offers every Competency Based Education pathway. Learners take the compulsory subjects plus electives from their chosen pathway.">
      <ul className="grid gap-6 md:grid-cols-2">
        {groups.map((group) => (
          <Card as="li" key={group.title} className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold">{group.title}</h3>
            <TagList items={group.subjects} label={`${group.title} subjects`} />
            <p className="flex-1 text-pretty text-muted-foreground">
              {group.description}
            </p>
            <ExternalLink href={group.link} className="self-start">
              View KICD curriculum designs
            </ExternalLink>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
