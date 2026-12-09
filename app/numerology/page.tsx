import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";
import { getServicePage } from "@/lib/site-data";

const page = getServicePage("numerology")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.description,
  alternates: { canonical: "/numerology" },
  openGraph: { title: page.title, description: page.description, url: "/numerology", type: "website" },
};

export default function Page() {
  return <ServiceLanding page={page} />;
}
