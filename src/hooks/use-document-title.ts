import { useEffect } from "react";
import { site } from "@/data/site";

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${site.shortName}`;
  }, [title]);
}
