import { Nav, Footer, WhatsAppFAB } from "@/components/Sections";
import { ABOUT_ANIKITA, FAQS, PRICES, SERVICE_PAGES, type ServicePage } from "@/lib/site-data";

const SITE_URL = "https://astroanikita.in";

const STEPS = [
  "Pick the consultation, choose 30 or 60 minutes, and select a date and time.",
  "Complete the payment step in the booking form.",
  "We confirm your slot on WhatsApp.",
  "Meet Anikita on Google Meet at your scheduled time, in Hindi or English.",
];

export default function ServiceLanding({ page }: { page: ServicePage }) {
  const url = `${SITE_URL}/${page.slug}`;
  const faqs = [...page.faqs, ...FAQS];
  const other = SERVICE_PAGES.find((p) => p.slug !== page.slug);
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.name,
      serviceType: page.name,
      description: page.description,
      url,
      areaServed: "IN",
      availableChannel: { "@type": "ServiceChannel", name: "Google Meet" },
      provider: { "@id": `${SITE_URL}/#service` },
      offers: Object.entries(PRICES).map(([duration, price]) => ({
        "@type": "Offer",
        name: `${duration} ${page.name.toLowerCase()}`,
        price: String(price),
        priceCurrency: "INR",
        url: `${SITE_URL}/#book`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.name, item: url },
      ],
    },
  ];

  return (
    <>
      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className="pt-28 sm:pt-36 pb-16 px-4 sm:px-6">
        <article className="max-w-3xl mx-auto">
          <p className="text-sm tracking-widest uppercase text-inkSoft">Astro Anikita</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink leading-tight mt-3">{page.title}</h1>
          <p className="text-lg text-inkSoft leading-relaxed mt-5">{page.intro}</p>

          <div className="card mt-8 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-serif text-2xl text-ink">
              30 min · <span className="text-sun-grad">₹ {PRICES["30 minutes"].toLocaleString("en-IN")}</span>
              <span className="text-muted mx-3">/</span>
              60 min · <span className="text-sun-grad">₹ {PRICES["60 minutes"].toLocaleString("en-IN")}</span>
            </p>
            <a href="/#book" className="btn-sun whitespace-nowrap">Book now</a>
          </div>

          <Block title="What the consultation covers" items={page.covers} />
          <Block title="Who it's for" items={page.forWhom} />

          <section className="mt-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-ink">What you'll need to share</h2>
            <p className="text-inkSoft leading-relaxed mt-3">{page.needs}</p>
          </section>

          <section className="mt-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-ink">How it works</h2>
            <ol className="mt-4 space-y-3">
              {STEPS.map((s, i) => (
                <li key={s} className="flex gap-3 text-inkSoft">
                  <span className="text-sunDeep font-semibold">0{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-ink">About Anikita</h2>
            <p className="text-inkSoft leading-relaxed mt-3">{ABOUT_ANIKITA}</p>
          </section>

          <section className="mt-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-ink">Frequently asked questions</h2>
            <div className="mt-5 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="card p-5">
                  <summary className="cursor-pointer font-medium text-ink">{f.q}</summary>
                  <p className="mt-3 text-sm text-inkSoft leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a href="/#book" className="btn-sun">Book your consultation</a>
            {other && (
              <a href={`/${other.slug}`} className="text-sunDeep hover:underline text-sm font-medium">
                Also offered: {other.name} →
              </a>
            )}
          </div>
        </article>
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl sm:text-3xl text-ink">{title}</h2>
      <ul className="mt-4 space-y-2">
        {items.map((b) => (
          <li key={b} className="flex items-start gap-2 text-inkSoft">
            <span className="text-sunDeep mt-0.5">✦</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
