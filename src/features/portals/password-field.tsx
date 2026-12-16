import { useState } from "react";
import { Icon } from "@/components/ui/icon";

export function PasswordField({
  id,
  inputClassName,
}: {
  id: string;
  inputClassName: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        name="password"
        type={visible ? "text" : "password"}
        required
        minLength={6}
        autoComplete="current-password"
        className={`${inputClassName} pr-12`}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        aria-controls={id}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-primary">
        <Icon name={visible ? "eyeOff" : "eye"} />
      </button>
    </div>
  );
}
