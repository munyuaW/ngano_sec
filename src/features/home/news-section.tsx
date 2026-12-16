import { Badge, Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import type { NewsItem } from "@/types";

export function NewsSection({ items }: { items: NewsItem[] }) {
  return (
    <Section
      id="news"
      title="News & Events"
      description="What's coming up and what's been happening at Ngano.">
      <ul className="grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <Card as="li" key={item.title} className="flex flex-col gap-3">
            <article className="flex flex-col gap-3">
              <Badge className="self-start">
                {item.kind === "event" ? "Upcoming event" : "News"}
              </Badge>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <Icon name="calendar" size={16} />
                <time dateTime={item.date}>{item.displayDate}</time>
              </p>
              <p className="text-pretty">{item.body}</p>
            </article>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
