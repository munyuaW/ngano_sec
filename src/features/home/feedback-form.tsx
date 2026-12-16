import { useId, useRef, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { site } from "@/data/site";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:border-primary";

export function FeedbackForm() {
  const [status, setStatus] = useState<Status>("idle");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const ids = {
    name: useId(),
    phone: useId(),
    email: useId(),
    message: useId(),
    error: useId(),
  };

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("access_key", site.feedback.accessKey);
    data.append("subject", "New feedback from the school website");
    setStatus("submitting");

    try {
      const response = await fetch(site.feedback.endpoint, {
        method: "POST",
        body: data,
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) throw new Error("Submission failed");
      form.reset();
      setStatus("success");
      dialogRef.current?.showModal();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        aria-describedby={status === "error" ? ids.error : undefined}
        className="flex flex-col gap-4">
        <Field id={ids.name} label="Name">
          <input
            id={ids.name}
            name="name"
            required
            minLength={3}
            maxLength={80}
            autoComplete="name"
            className={inputClasses}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={ids.phone} label="Phone" hint="Optional, 10 digits">
            <input
              id={ids.phone}
              name="phone"
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              autoComplete="tel"
              placeholder="07xxxxxxxx"
              className={inputClasses}
            />
          </Field>
          <Field id={ids.email} label="Email">
            <input
              id={ids.email}
              name="email"
              type="email"
              required
              autoComplete="email"
              className={inputClasses}
            />
          </Field>
        </div>
        <Field id={ids.message} label="Message">
          <textarea
            id={ids.message}
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={5}
            className={inputClasses}
          />
        </Field>
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          aria-hidden="true"
          className="hidden"
        />
        {status === "error" ?
          <p
            id={ids.error}
            role="alert"
            className="rounded-lg border border-primary bg-primary-soft px-3 py-2 text-foreground">
            {
              "Sorry, your message couldn't be sent. Please try again or email us directly."
            }
          </p>
        : null}
        <Button
          type="submit"
          disabled={status === "submitting"}
          className="self-start">
          {status === "submitting" ? "Sending…" : "Send feedback"}
        </Button>
      </form>

      <dialog
        ref={dialogRef}
        aria-labelledby={`${ids.message}-thanks`}
        className="m-auto max-w-sm rounded-(--radius-card) bg-surface p-8 text-center text-foreground">
        <div className="flex flex-col items-center gap-4">
          <Icon name="check" size={48} className="text-primary" />
          <h2 id={`${ids.message}-thanks`} className="text-2xl font-bold">
            Thank you
          </h2>
          <p>{"We've received your feedback and will get back to you soon."}</p>
          <form method="dialog">
            <Button type="submit" autoFocus>
              Close
            </Button>
          </form>
        </div>
      </dialog>
    </>
  );
}

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
        {hint ?
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            {hint}
          </span>
        : null}
      </label>
      {children}
    </div>
  );
}
