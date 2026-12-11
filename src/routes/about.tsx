import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Handshake,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { motion } from "motion/react";
import { COMPANY } from "@/lib/site-data";
import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";

const EarthScene = lazy(() => import("@/components/three/earthScene"));
const globeFallback = <p className="text-center">Explore our regional and global operations below.</p>;

class GlobeErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    return this.state.failed ? globeFallback : this.props.children;
  }
}

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "/about",
      "About | Mercury Energy Solutions",
      "Meet Mercury Energy Solutions Private Limited, a Pune-based engineering company supporting marine and industrial boilers, thermal equipment and renewable energy projects.",
      "/media/01.jpg",
    ),
  component: About,
});

const values = [
  {
    number: "01",
    title: "Integrity",
    description:
      "Honest decisions, transparent communication and accountability.",
    Icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Client-centered",
    description: "Solutions shaped around our customers' needs and goals.",
    Icon: Handshake,
  },
  {
    number: "03",
    title: "Quality",
    description: "Reliable engineering with safety and performance in focus.",
    Icon: Check,
  },
  {
    number: "04",
    title: "Excellence",
    description:
      "Continuous improvement and a commitment to getting it right.",
    Icon: Sparkles,
  },
];

const markets = [
  { role: "Headquarters", countries: ["India"] },
  { role: "Manufacturing", countries: ["India", "Vietnam"] },
  {
    role: "Local Partners",
    countries: ["India", "Vietnam", "Malaysia", "Singapore", "China"],
  },
  {
    role: "BDA",
    countries: ["Germany", "Finland", "Indonesia", "Singapore", "China"],
  },
];

const services = [
  { label: "Marine", href: "/services/marine-boiler" },
  { label: "Industry", href: "/services/land-boiler" },
  { label: "Bioenergy", href: "/services/bioenergy" },
  { label: "Solar", href: "/services/solar-energy" },
  { label: "Spare parts", href: "/services/spare-parts" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function About() {
  const [activeMarket, setActiveMarket] = useState<string[]>(["IND"]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="overflow-hidden bg-white text-[#10233F]">
      {/* HERO — MUTED BACKGROUND VIDEO */}
      <section className="relative isolate flex min-h-[440px] items-end overflow-hidden bg-[#061A34] sm:min-h-[520px] lg:min-h-[600px]">
        <video
          src="/media/intro.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Mercury Energy Solutions overview featuring a ship, an industrial plant, welding, combustion and solar panels"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        {/* Dark overlays for readable text */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#041329]/90 via-[#061A34]/60 to-[#061A34]/25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061A34]/75 via-transparent to-[#061A34]/10" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-32 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24"
        >
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#F58220]">
            About Mercury
          </p>

          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Built on Trust,
            <br />
            <span className="text-white">
              Driven by Engineering<span className="text-[#F58220]">.</span>
            </span>
          </h1>

          <motion.a
            href="#who-we-are"
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F58220] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#e87312] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Discover Mercury
            <ArrowDownRight size={18} />
          </motion.a>
        </motion.div>
      </section>

      {/* WHO WE ARE */}
      <section
        id="who-we-are"
        className="scroll-mt-20 px-5 py-20 sm:px-10 sm:py-28 lg:px-16"
      >
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F58220]">
              Who we are
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Built around the realities of operating energy systems
              <span className="text-[#F58220]">.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="self-center"
          >
            <p className="text-base leading-8 text-slate-600">
              Mercury Energy Solutions Private Limited provides comprehensive
              Design, Engineering, Manufacturing, Supply, Installation
              Commissioning, and Services for Boilers and Thermal Equipment
              across Marine and Land-Based Applications.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Our expertise spans Boiler Systems, Fuel Conversion, Bioenergy,
              Solar Power, Retrofits, Maintenance, and Spare Parts. Through our
              integrated engineering capabilities and lifecycle support, we
              deliver reliable, efficient, and sustainable thermal energy
              solutions for diverse industrial requirements.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {services.map((service, index) => (
                <motion.div
                  key={service.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07, duration: 0.35 }}
                >
                  <Link
                    to={service.href}
                    className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#10233F] transition-all duration-300 hover:border-[#F58220] hover:bg-[#F58220] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] focus-visible:ring-offset-2"
                  >
                    {service.label}
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* VISION + MISSION */}
      <section className="bg-[#F5F7FA] px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-10 max-w-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F58220]">
              Our direction
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              whileHover={{ y: -5 }}
              className="group rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-500 hover:border-[#F58220] hover:bg-[#F58220] hover:shadow-xl hover:shadow-orange-900/10 sm:p-10"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-orange-50 text-[#F58220] transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                <Lightbulb size={23} />
              </div>

              <h3 className="mt-6 text-xl font-semibold text-slate-900 transition-colors duration-500 group-hover:text-white">
                Our vision<span className="text-[#F58220]">.</span>
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 transition-colors duration-500 group-hover:text-white/90">
                To transform marine and industrial thermal systems through
                engineering excellence, intelligent technologies and
                sustainable energy solutions.
              </p>
            </motion.article>

            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="group rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-500 hover:border-[#F58220] hover:bg-[#F58220] hover:shadow-xl hover:shadow-orange-900/10 sm:p-10"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-orange-50 text-[#F58220] transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                <Target size={23} />
              </div>

              <h3 className="mt-6 text-xl font-semibold text-slate-900 transition-colors duration-500 group-hover:text-white">
                Our mission<span className="text-[#F58220]">.</span>
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 transition-colors duration-500 group-hover:text-white/90">
                To deliver trusted engineering, quality equipment, and
                innovative, sustainable solutions—every time—enhancing
                reliability, productivity, and long-term value for marine,
                industrial, and energy-sector customers worldwide.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* VALUES — STATIC INTERACTIVE CARDS */}
      <section className="bg-[#061A34] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-10 lg:px-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F58220]">
              What guides us
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Our values<span className="text-[#F58220]">.</span>
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ number, title, description, Icon }, index) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition-colors duration-300 hover:border-[#F58220] hover:bg-[#F58220] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium tracking-widest text-white/40 transition-colors duration-300 group-hover:text-white">
                    {number}
                  </span>

                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#F58220]/10 text-[#F58220] transition-all duration-300 group-hover:scale-110 group-hover:bg-white/15 group-hover:text-white">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>
                </div>

                <h3 className="mt-8 text-lg font-semibold text-white">
                  {title}
                  <span className="text-[#F58220] transition-colors duration-300 group-hover:text-white">
                    .
                  </span>
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/65 transition-colors duration-300 group-hover:text-white">
                  {description}
                </p>

                <div className="mt-6 h-0.5 w-8 rounded-full bg-[#F58220] transition-all duration-300 group-hover:w-16 group-hover:bg-white" />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL PRESENCE */}
      <section className="overflow-hidden bg-[#F5F7FA] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F58220]">
              Global presence
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#10233F] sm:text-5xl">
              Connected across markets
              <span className="text-[#F58220]">.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Explore our international network by selecting a market below.
            </p>
          </motion.div>

          {/* Centered interactive globe with mount guard and Suspense */}
          <div className="mt-4 min-h-[360px] sm:min-h-[440px] md:min-h-[520px] lg:min-h-[600px]">
            {mounted && (
              <GlobeErrorBoundary>
                <Suspense
                  fallback={
                    <div className="flex h-full min-h-[360px] w-full items-center justify-center sm:min-h-[440px] md:min-h-[520px] lg:min-h-[600px]">
                      <div className="size-9 animate-spin rounded-full border-2 border-slate-300 border-t-[#F58220]" />
                    </div>
                  }
                >
                  <EarthScene focusCountries={activeMarket} />
                </Suspense>
              </GlobeErrorBoundary>
            )}
          </div>

          {/* Clickable market cards */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {markets.map((market, index) => {
              const isActive =
                activeMarket.length === market.countries.length &&
                market.countries.every((code) => activeMarket.includes(code));

              return (
                <motion.div
                  key={market.role}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -3 }}
                  className={`rounded-xl border p-4 transition-all duration-300 sm:p-5 ${
                    isActive
                      ? "border-[#F58220] bg-[#061A34] text-white shadow-md shadow-[#061A34]/10"
                      : "border-slate-200 bg-white text-[#061A34] hover:border-[#F58220]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveMarket(market.countries)}
                    aria-pressed={isActive}
                    className="w-full text-left"
                  >
                    <h3 className="text-sm font-semibold">{market.role}</h3>
                  </button>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {market.countries.map((country) => {
                      const isCountryActive =
                        activeMarket.length === 1 &&
                        activeMarket[0] === country;

                      return (
                        <button
                          key={country}
                          type="button"
                          onClick={() => setActiveMarket([country])}
                          aria-pressed={isCountryActive}
                          aria-label={`Show ${country} on the globe`}
                          className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            isCountryActive
                              ? "border-[#F58220] bg-[#F58220] text-white"
                              : isActive
                                ? "border-white/30 text-white hover:border-[#F58220] hover:text-[#F58220]"
                                : "border-slate-200 bg-white text-slate-600 hover:border-[#F58220] hover:text-[#061A34]"
                          }`}
                        >
                          {country}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FIND US — OFFICE DETAILS LEFT, MAP RIGHT */}
      <section
        id="find-us"
        className="bg-[#061A34] px-5 py-20 text-white sm:px-10 sm:py-24 lg:px-16"
      >
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mb-9"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F58220]">
              Find us
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Our office<span className="text-[#F58220]">.</span>
            </h2>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-stretch">
            {/* LEFT — OFFICE DETAILS */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-start justify-center py-4 lg:py-8"
            >
              <div className="flex size-12 items-center justify-center rounded-xl border border-[#F58220]/25 bg-[#F58220]/10 text-[#F58220]">
                <MapPin size={23} />
              </div>

              <p className="mt-7 inline-block rounded-md bg-[#061A34] px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                India · Headquarters
              </p>

              <h3 className="mt-3 text-xl font-semibold text-white">
                Mercury Energy Solutions
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/70">
                {COMPANY.office}
              </p>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  COMPANY.office,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="group mt-7 inline-flex min-h-11 w-fit items-center gap-3 rounded-full bg-[#F58220] px-5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#e87312] hover:shadow-lg hover:shadow-orange-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061A34]"
              >
                Open in Google Maps
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>

            {/* RIGHT — MAP */}
            {/* RIGHT — MAP */}
<motion.div
  initial={{ opacity: 0, x: 18 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.6 }}
  className="relative min-h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-[#102d4c] sm:min-h-[400px] lg:min-h-[440px]"
>
  <iframe
    title="Mercury Energy Solutions office in Pune, India"
    src={`https://maps.google.com/maps?q=${encodeURIComponent(
      COMPANY.office
    )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
    className="absolute inset-0 h-full w-full border-0"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    allowFullScreen
  />
</motion.div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-br from-[#eef3f8] via-[#f8fafc] to-[#e9eff6] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-5 rounded-2xl bg-[#F58220] p-5 shadow-lg shadow-[#061A34]/10 sm:gap-7 sm:p-10 lg:flex-row lg:items-center lg:p-12 motion-reduce:opacity-100! motion-reduce:transform-none!"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#061A34]">
              Start a conversation
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#061A34] sm:text-3xl">
              Let’s discuss your next project.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#061A34]">
              Connect with our team to discuss your engineering and energy
              requirements.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-[#061A34] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#092B59] focus-visible:bg-[#092B59] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#061A34] sm:w-auto"
          >
            Contact
            <ArrowRight
              aria-hidden="true"
              className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}