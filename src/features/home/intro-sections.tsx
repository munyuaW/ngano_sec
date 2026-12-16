import { Card } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/section";
import type { ContentBlock, ImageAsset, LeadershipStatement } from "@/types";

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col gap-4 text-pretty">
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

export function WelcomeSection({
  content,
}: {
  content: ContentBlock & { image: ImageAsset };
}) {
  return (
    <Section title={content.title}>
      <div className="grid items-center gap-8 md:grid-cols-2">
        <Paragraphs items={content.paragraphs} />
        <img
          src={content.image.src}
          alt={content.image.alt}
          loading="lazy"
          className="aspect-4/3 w-full rounded-(--radius-card) object-cover"
        />
      </div>
    </Section>
  );
}

export function LeadershipSection({
  statements,
}: {
  statements: LeadershipStatement[];
}) {
  return (
    <section
      aria-label="Messages from the school leadership"
      className="grid gap-6 md:grid-cols-2">
      {statements.map((person) => (
        <Card as="article" key={person.name} className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <img
              src={person.image.src}
              alt={person.image.alt}
              loading="lazy"
              className="size-25 rounded-full object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold">{person.role}</h2>
              <p className="font-semibold text-primary">{person.name}</p>
            </div>
          </div>
          <Paragraphs items={person.paragraphs} />
        </Card>
      ))}
    </section>
  );
}

export function MissionVisionSection({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section
      aria-label="Mission and vision"
      className="grid gap-6 md:grid-cols-2">
      {blocks.map((block) => (
        <Card
          key={block.title}
          className="flex flex-col gap-4 border-t-4 border-t-primary">
          <SectionHeading title={block.title} />
          <Paragraphs items={block.paragraphs} />
        </Card>
      ))}
    </section>
  );
}

export function AboutSection({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <Section id="about" title="About Us">
      <div className="grid gap-10 md:grid-cols-2">
        {blocks.map((block) => (
          <article key={block.title} className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold">{block.title}</h3>
            <Paragraphs items={block.paragraphs} />
          </article>
        ))}
      </div>
    </Section>
  );
}
