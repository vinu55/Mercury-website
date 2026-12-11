import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { faqPageScript, pageHead } from "@/lib/seo";
import { COMPANY, SERVICES } from "@/lib/site-data";

const overviewHead = pageHead(
  "/services",
  "Services | Mercury Energy Solutions",
  "Explore marine boiler troubleshooting, land steam boilers, E&I automation, biomass conversion, industrial solar systems and boiler spare parts.",
  "/media/01.jpg",
);

const SERVICE_FAQS = [
  {
    question: "Do you offer 24/7 emergency breakdown support and Annual Maintenance Contracts (AMCs)?",
    answer:
      "Yes. Mercury Energy Solutions provides 24/7 emergency breakdown support for urgent onboard marine vessels and industrial plant shutdowns, as well as customized Annual Maintenance Contracts (AMCs) covering preventive inspections, combustion tuning, chemical descaling, and E&I instrumentation checks.",
  },
  {
    question: "What industries and equipment types does Mercury Energy Solutions support?",
    answer:
      "We provide end-to-end thermal, renewable, and automation engineering across marine vessels and land-based process industries—including marine auxiliary and exhaust gas boilers, industrial steam and thermic fluid boilers, biomass energy systems, commercial and industrial (C&I) solar plants, and OEM spare parts.",
  },
  {
    question: "Which regions and ports do your field service teams cover?",
    answer:
      "Operating from our offices in Pune (Maharashtra) and Kalaburagi (Karnataka), our engineering teams mobilize across major Indian industrial corridors and ports—including Mumbai/JNPT, Kandla, Visakhapatnam, Chennai, and Cochin—as well as international maritime ports for onboard vessel support.",
  },
  {
    question: "Which boiler and burner OEM brands do you service or supply parts for?",
    answer:
      "We support multi-brand marine and industrial equipment, including SAACKE, Kangrim, and Green's boilers and burners, alongside standard industrial boiler mountings, valves, flame scanners, ignition systems, refractory materials, and PLC/BMS control components.",
  },
  {
    question:
      "What details should we share to request an emergency mobilization, service quote, or spare parts availability?",
    answer:
      "Please share the equipment make and model, capacity or nameplate details, a brief description of the operating fault or required part numbers, and your plant location or vessel port schedule via our Contact page or WhatsApp so our engineering team can respond immediately.",
  },
] as const;

const siteOrigin = new URL(overviewHead.links[0]!.href).origin;
const serviceList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Engineering solutions",
  itemListElement: SERVICES.map(({ title, href, description }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: title,
      url: new URL(href, siteOrigin).href,
      description,
      provider: {
        "@type": "Organization",
        "@id": `${siteOrigin}/#organization`,
        name: COMPANY.name,
      },
    },
  })),
};

const SERVICE_MEDIA: Record<(typeof SERVICES)[number]["href"], { image: string; alt: string }> = {
  "/services/marine-boiler": {
    image: "/media/ship.jpg",
    alt: "Deck of a marine vessel underway at sea",
  },
  "/services/land-boiler": {
    image: "/media/instustry.jpg",
    alt: "Industrial plant towers and process piping",
  },
  "/services/bioenergy": {
    image: "/media/bioenergy.jpg",
    alt: "Round straw bale in a field, an agricultural biomass feedstock",
  },
  "/services/solar-energy": {
    image: "/media/solar_energy.jpg",
    alt: "Rows of photovoltaic panels at a solar installation",
  },
  "/services/spare-parts": {
    image: "/media/spare_parts.png",
    alt: "Industrial valves, gauges, fittings, and other spare parts",
  },
};

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...overviewHead,
    scripts: [
      ...overviewHead.scripts,
      {
        type: "application/ld+json",
        children: JSON.stringify(serviceList).replace(/</g, "\\u003c"),
      },
      faqPageScript(SERVICE_FAQS),
    ],
  }),
  component: ServicesPage,
});

const contactButtonClass =
  "group inline-flex min-h-12 w-full items-center sm:w-auto justify-center gap-3 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 hover:bg-[#092B59] focus-visible:bg-[#092B59] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#061A34]";

function ServicesPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const visible = { opacity: 1, y: 0 };
  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: visible,
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.6, ease: "easeOut" as const },
  };

  return (
    <main>
      <header className="relative isolate flex min-h-[min(62svh,48rem)] items-end overflow-hidden bg-[#061A34] pt-20 text-white">
        <video
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/media/intro.mp4" type="video/mp4" />
        </video>
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#061A34]/45 via-[#061A34]/15 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/45 to-transparent lg:via-black/30"
          aria-hidden="true"
        />
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={visible}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }}
          className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-8 sm:py-20 lg:px-10 lg:py-24 motion-reduce:opacity-100! motion-reduce:transform-none!"
        >
          <p className="eyebrow text-[#F58220]">Services</p>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Services
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-100 sm:mt-6 sm:text-base sm:leading-8">
            Marine boiler troubleshooting, land steam boiler engineering, electrical and
            instrumentation automation, bioenergy, commercial solar systems and industrial spare
            parts.
          </p>
          <Link
            to="/contact"
            className="group mt-6 inline-flex min-h-12 max-w-full items-center sm:mt-8 justify-center gap-3 rounded-full bg-[#F58220] px-6 py-3 text-sm font-semibold text-[#061A34] transition-colors duration-300 hover:bg-[#E06D0B] focus-visible:bg-[#E06D0B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F58220]"
          >
            Discuss Your Requirement
            <ArrowRight
              aria-hidden="true"
              className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </header>

      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-24">
        <motion.div
          {...reveal}
          className="motion-reduce:opacity-100! motion-reduce:transform-none!"
        >
          <p className="eyebrow text-[#F58220]">Capabilities</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            Engineering solutions<span className="text-[#F58220]">.</span>
          </h2>
        </motion.div>

        <motion.ul
          {...reveal}
          className="mt-8 grid grid-cols-1 gap-4 lg:pointer-fine:flex lg:pointer-fine:h-[520px] motion-reduce:opacity-100! motion-reduce:transform-none!"
        >
          {SERVICES.map(({ title, href, icon: Icon, description }, index) => {
            const isExpanded = activeIndex === index;
            const media = SERVICE_MEDIA[href];

            return (
              <li
                key={href}
                data-expanded={isExpanded}
                className="group/card min-w-0 lg:pointer-fine:basis-0 lg:pointer-fine:grow lg:pointer-fine:data-[expanded=true]:grow-[3.4] motion-safe:lg:pointer-fine:transition-[flex-grow] motion-safe:lg:pointer-fine:duration-500 motion-safe:lg:pointer-fine:ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <Link
                  to={href}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") setActiveIndex(index);
                  }}
                  onFocus={() => setActiveIndex(index)}
                  className="group relative isolate flex h-full min-h-[clamp(16rem,55vw,22rem)] flex-col justify-end overflow-hidden rounded-2xl border border-black/10 bg-neutral-900 p-5 text-white transition-colors duration-300 hover:border-[#F58220] focus-visible:border-[#F58220] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F58220] sm:p-6 lg:pointer-fine:p-3 xl:pointer-fine:p-6 lg:pointer-fine:min-h-0 lg:pointer-fine:group-data-[expanded=true]/card:border-[#F58220]"
                >
                  <img
                    src={media.image}
                    alt={media.alt}
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:lg:pointer-fine:group-data-[expanded=true]/card:scale-105"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/45 to-transparent"
                  />

                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-[#F58220] group-hover:text-[#061A34] group-focus-visible:bg-[#F58220] group-focus-visible:text-[#061A34] lg:pointer-fine:group-data-[expanded=true]/card:bg-[#F58220] lg:pointer-fine:group-data-[expanded=true]/card:text-[#061A34]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight sm:text-xl lg:pointer-fine:text-base xl:pointer-fine:text-xl">
                    {title}
                  </h3>

                  <div className="grid grid-rows-[1fr] lg:pointer-fine:grid-rows-[0fr] lg:pointer-fine:opacity-0 lg:pointer-fine:group-data-[expanded=true]/card:grid-rows-[1fr] lg:pointer-fine:group-data-[expanded=true]/card:opacity-100 motion-safe:transition-[grid-template-rows,opacity,translate] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:lg:pointer-fine:translate-y-2 motion-safe:lg:pointer-fine:group-data-[expanded=true]/card:translate-y-0">
                    <div className="min-h-0 overflow-hidden">
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-100">
                        {description}
                      </p>
                      <span
                        aria-hidden="true"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F58220]"
                      >
                        Explore Service
                        <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </motion.ul>
      </section>

      <section
        aria-labelledby="services-faq"
        className="w-full border-y border-slate-200 bg-slate-50/70"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <h2
            id="services-faq"
            className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-6 grid w-full gap-3 sm:mt-8">
            {SERVICE_FAQS.map(({ question, answer }) => (
              <details
                key={question}
                className="group min-w-0 rounded-2xl border border-slate-200 bg-white open:border-[#F58220]/50"
              >
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-4 font-semibold leading-snug text-[#061A34] hover:bg-orange-50 hover:text-[#A34300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A34300] group-open:text-[#A34300] motion-safe:transition-colors sm:gap-5 sm:px-6 [&::-webkit-details-marker]:hidden">
                  <span>{question}</span>
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-orange-50 text-[#A34300] group-open:bg-orange-100 sm:size-9"
                  >
                    <ChevronDown className="size-4 group-open:rotate-180 motion-safe:transition-transform" />
                  </span>
                </summary>
                <p className="mx-4 border-t border-orange-100 py-4 text-sm leading-7 text-slate-700 sm:mx-6 sm:text-base">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#eef3f8] via-[#f8fafc] to-[#e9eff6] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <motion.div
          {...reveal}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-5 rounded-2xl bg-[#F58220] p-5 shadow-lg shadow-[#061A34]/10 sm:gap-7 sm:p-10 lg:flex-row lg:items-center lg:p-12 motion-reduce:opacity-100! motion-reduce:transform-none!"
        >
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#061A34] sm:text-3xl">
              Let’s discuss your next project.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#061A34]">
              Talk to our team about your boiler or engineering requirements.
            </p>
          </div>
          <Link to="/contact" className={`${contactButtonClass} shrink-0 bg-[#061A34] text-white`}>
            Contact
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
