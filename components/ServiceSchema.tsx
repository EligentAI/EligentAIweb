import { SITE_URL } from "@/lib/site";

const areas = {
  Lucknow: {
    "@type": "City",
    name: "Lucknow",
    containedInPlace: { "@type": "State", name: "Uttar Pradesh", containedInPlace: { "@type": "Country", name: "India" } },
  },
  India: { "@type": "Country", name: "India" },
};

type Props = {
  path: string;
  title: string;
  description: string;
  area: keyof typeof areas;
  services: string[];
};

export default function ServiceSchema({ path, title, description, area, services }: Props) {
  const url = SITE_URL + path;
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url + "#service",
    url,
    name: title,
    description,
    areaServed: areas[area],
    serviceType: services,
    provider: { "@id": SITE_URL + "/#organization" },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
