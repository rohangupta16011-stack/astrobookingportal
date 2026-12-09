import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";
import { getServicePage } from "@/lib/site-data";

const page = getServicePage("vedic-astrology")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.description,
  alternates: { canonical: "/vedic-astrology" },
  openGraph: { title: page.title, description: page.description, url: "/vedic-astrology", type: "website" },
};

export default function Page() {
  return <ServiceLanding page={page} />;
}
