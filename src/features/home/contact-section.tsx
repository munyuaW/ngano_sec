import { Card } from "@/components/ui/card";
import { Icon, type IconName } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { contact, paymentDetails, site } from "@/data/site";
import { FeedbackForm } from "./feedback-form";

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: IconName;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
        <Icon name={icon} size={18} />
      </span>
      <div>
        <dt className="text-sm font-semibold text-muted-foreground">{label}</dt>
        <dd className="font-semibold">{children}</dd>
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <Section
      id="contact"
      title="Contact Us"
      description={`Office hours: ${contact.officeHours}`}>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Card>
            <dl className="grid gap-5 sm:grid-cols-2">
              <ContactRow icon="phone" label="Phone">
                <a href={contact.phone.href} className="hover:text-primary">
                  {contact.phone.display}
                </a>
              </ContactRow>
              <ContactRow icon="mail" label="Email">
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all hover:text-primary">
                  {contact.email}
                </a>
              </ContactRow>
              <ContactRow icon="stamp" label="Postal address">
                {contact.postalAddress}
              </ContactRow>
              <ContactRow icon="mapPin" label="Location">
                {contact.location}
              </ContactRow>
            </dl>
          </Card>
          <Card className="flex flex-col gap-4">
            <h3 className="text-xl font-bold">Fee payment details</h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              {paymentDetails.map((detail) => (
                <div key={detail.label} className="contents">
                  <dt className="text-muted-foreground">{detail.label}</dt>
                  <dd className="font-mono font-semibold">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
        <Card className="flex flex-col gap-4">
          <h3 className="text-xl font-bold">Send us feedback</h3>
          <FeedbackForm />
        </Card>
      </div>
      <div id="location" tabIndex={-1} className="flex flex-col gap-4">
        <h3 className="text-2xl font-bold">Find us</h3>
        <iframe
          src={site.mapEmbedUrl}
          title={`Map showing the location of ${site.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-96 w-full rounded-(--radius-card) border border-border"
        />
      </div>
    </Section>
  );
}
