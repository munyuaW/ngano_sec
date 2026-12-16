import { useId, useState, type SubmitEvent } from "react";
import { NavLink, useParams } from "react-router";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { getPortal, portals } from "@/data/portals";
import { contact } from "@/data/site";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { cn } from "@/lib/cn";
import { NotFoundPage } from "@/pages/not-found-page";
import type { Portal } from "@/types";
import { PasswordField } from "./password-field";

const inputClasses =
  "w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:border-primary";

export function PortalLoginPage() {
  const { portalId } = useParams();
  const portal = getPortal(portalId);
  if (!portal) return <NotFoundPage />;
  return <PortalLogin key={portal.id} portal={portal} />;
}

function PortalLogin({ portal }: { portal: Portal }) {
  useDocumentTitle(portal.title);
  const [submitted, setSubmitted] = useState(false);
  const ids = {
    heading: useId(),
    username: useId(),
    password: useId(),
    remember: useId(),
  };

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-12">
      <nav aria-label="Portals">
        <ul className="grid grid-cols-3 gap-1 rounded-xl border border-border bg-surface p-1">
          {portals.map((item) => (
            <li key={item.id}>
              <NavLink
                to={`/portals/${item.id}`}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-11 items-center justify-center rounded-lg text-sm font-semibold transition-colors",
                    isActive ?
                      "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-primary",
                  )
                }>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <section
        aria-labelledby={ids.heading}
        className="flex flex-col gap-6 rounded-(--radius-card) border border-border bg-surface p-8 shadow-sm">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Icon name={portal.icon} size={28} />
          </span>
          <h1 id={ids.heading} className="text-3xl font-bold">
            {portal.title}
          </h1>
          <p className="text-pretty text-muted-foreground">
            {portal.description}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={ids.username} className="font-semibold">
              {portal.usernameLabel}
            </label>
            <input
              id={ids.username}
              name="username"
              type={portal.usernameType}
              required
              autoComplete="username"
              placeholder={portal.usernamePlaceholder}
              className={inputClasses}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={ids.password} className="font-semibold">
              Password
            </label>
            <PasswordField id={ids.password} inputClassName={inputClasses} />
          </div>
          <div className="flex items-center justify-between gap-4 text-sm">
            <label
              htmlFor={ids.remember}
              className="flex min-h-11 items-center gap-2">
              <input
                id={ids.remember}
                name="remember"
                type="checkbox"
                className="size-4 accent-primary"
              />
              Remember me
            </label>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent(`${portal.title} password reset`)}`}
              className="font-semibold text-primary underline-offset-4 hover:underline">
              Forgot password?
            </a>
          </div>
          <Button type="submit" className="w-full">
            <Icon name="lock" size={18} />
            Sign in
          </Button>
          <p
            role="status"
            className={cn(
              "rounded-lg bg-primary-soft px-3 py-2 text-sm text-foreground",
              !submitted && "sr-only",
            )}>
            {submitted ?
              "Online portals are still being set up. Please contact the school office for access."
            : ""}
          </p>
        </form>
        <p className="text-center text-sm text-muted-foreground">
          {portal.helpText}
        </p>
      </section>
    </div>
  );
}
