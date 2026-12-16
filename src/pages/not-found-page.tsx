import { Link } from "react-router";
import { buttonClasses } from "@/components/ui/button";
import { useDocumentTitle } from "@/hooks/use-document-title";

export function NotFoundPage({ embedded = false }: { embedded?: boolean }) {
  useDocumentTitle("Page not found");
  const Heading = embedded ? "h2" : "h1";

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-20 text-center">
      <p className="font-semibold text-primary">404</p>
      <Heading className="text-4xl font-bold">Page not found</Heading>
      <p className="text-muted-foreground">
        {"The page you're looking for doesn't exist or has moved."}
      </p>
      <Link to="/" className={buttonClasses()}>
        Back to home
      </Link>
    </div>
  );
}
