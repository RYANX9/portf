import type { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";

/** Every page except the 404 ends with the blue footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
