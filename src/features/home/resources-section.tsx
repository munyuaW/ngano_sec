import { Card } from "@/components/ui/card";
import { ExternalLink } from "@/components/ui/external-link";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { assetUrl } from "@/lib/nav";
import type { DownloadItem, ExternalResource } from "@/types";

const rowClasses =
  "flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-2 font-semibold text-foreground hover:bg-primary-soft hover:text-primary";

export function ResourcesSection({
  downloads,
  links,
}: {
  downloads: DownloadItem[];
  links: ExternalResource[];
}) {
  return (
    <Section
      id="resources"
      title="Resources"
      description="Curriculum guides, subject designs and teaching materials.">
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <Card className="flex flex-col gap-4">
          <h3 className="text-xl font-bold">Downloads (PDF)</h3>
          <ul className="grid gap-1 sm:grid-cols-2">
            {downloads.map((item) => (
              <li key={item.file}>
                <a href={assetUrl(item.file)} download className={rowClasses}>
                  <span>{item.title}</span>
                  <Icon name="download" size={16} />
                  <span className="sr-only">(PDF download)</span>
                </a>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="flex flex-col gap-4">
          <h3 className="text-xl font-bold">Teaching materials</h3>
          <ul className="flex flex-col gap-1">
            {links.map((item) => (
              <li key={item.url}>
                <ExternalLink
                  href={item.url}
                  className={`${rowClasses} hover:no-underline`}>
                  <span className="flex-1">{item.title}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}
