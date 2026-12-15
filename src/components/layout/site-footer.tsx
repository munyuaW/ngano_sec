import { Link } from "react-router";
import { departmentCategories } from "@/data/departments";
import { portals } from "@/data/portals";
import { contact, site } from "@/data/site";
import { ExternalLink } from "@/components/ui/external-link";

const footerLinkClasses =
  "text-navy-muted hover:text-navy-foreground hover:underline underline-offset-4";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-navy-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <p className="font-serif text-lg font-bold text-navy-foreground">
            {site.name}
          </p>
          <p className="italic">{site.motto}</p>
        </div>
        <FooterColumn title="Departments">
          {departmentCategories.map((category) => (
            <li key={category.slug}>
              <Link
                to={`/departments/${category.slug}`}
                className={footerLinkClasses}>
                {category.name}
              </Link>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title="Portals">
          {portals.map((portal) => (
            <li key={portal.id}>
              <Link to={`/portals/${portal.id}`} className={footerLinkClasses}>
                {portal.title}
              </Link>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title="Contact">
          <li>
            <a href={contact.phone.href} className={footerLinkClasses}>
              {contact.phone.display}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${contact.email}`}
              className={`${footerLinkClasses} break-all`}>
              {contact.email}
            </a>
          </li>
          <li>{contact.postalAddress}</li>
        </FooterColumn>
      </div>
      <div className="border-t border-navy-soft text-center">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm md:px-8">
          {"© "}
          {year} {site.name}. Created with{" "}
          <span className="text-red-500">❤</span> by{" "}
          <ExternalLink
            href={site.author.url}
            showIcon={false}
            className="text-accent">
            {site.author.name}
          </ExternalLink>
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-navy-foreground">
        {title}
      </h2>
      <ul className="flex flex-col gap-2">{children}</ul>
    </div>
  );
}
