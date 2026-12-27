import type { ComponentProps } from "react";
import { useSitePages } from "@/lib/site-content";

export function CmsSection({
  scope,
  sectionKey,
  children,
  ...props
}: ComponentProps<"section"> & { scope: string; sectionKey: string }) {
  const { data, isPending } = useSitePages();
  // Wait for published settings so hidden sections do not flash on first load.
  if (isPending || data?.[scope]?.[sectionKey] === "Hidden") return null;
  return <section {...props}>{children}</section>;
}
