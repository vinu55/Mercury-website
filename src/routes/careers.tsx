import { pageHead } from "@/lib/seo";

import { COMPANY } from "@/lib/site-data";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowDownRight,
  BriefcaseBusiness,
  ClipboardList,
  DraftingCompass,
  Anchor,
  CircuitBoard,
} from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () =>
    pageHead(
      "/careers",
      "Careers | Mercury Energy Solutions",
      "Explore career opportunities at Mercury Energy Solutions Private Limited across thermal engineering, marine boiler services, E&I automation, bioenergy, and solar projects in India.",
      "/media/career.png",
      { robots: "index, follow" },
    ),
  component: CareersPage,
});

const teams = [
  {
    title: "Thermal & Boiler Engineering",
    description: "Design industrial steam systems, thermal equipment, and boiler retrofits.",
    Icon: DraftingCompass,
  },
  {
    title: "Marine & Field Service Operations",
    description:
      "Support onboard inspections, troubleshooting, repairs, and commissioning at project sites.",
    Icon: Anchor,
  },
  {
    title: "Electrical, Instrumentation & Automation (E&I)",
    description: "Support boiler instrumentation, burner controls, and automation upgrades.",
    Icon: CircuitBoard,
  },
  {
    title: "Project Execution & Supply Chain",
    description:
      "Coordinate procurement, equipment sourcing, and delivery across boiler and clean energy projects.",
    Icon: ClipboardList,
  },
];

function CareersPage() {
  return (
    <main className="overflow-hidden bg-white text-[#10233F]">
      {/* HERO — SAME RESPONSIVE LAYOUT AS CASE STUDIES */}
      <section className="relative isolate flex min-h-[440px] items-end overflow-hidden bg-[#061A34] sm:min-h-[520px] lg:min-h-[600px]">
        <img
          src="/media/career.png"
          alt="Careers at Mercury Energy Solutions"
          fetchPriority="high"
          loading="eager"
          decoding="async"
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
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Careers
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Our teams deliver boiler, automation, and clean energy projects across India, with an
            engineering office in Pune, Maharashtra, and a registered office in Kalaburagi,
            Karnataka.
          </p>

          <motion.a
            href="#engineering-teams"
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F58220] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#e87312] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Explore Teams
            <ArrowDownRight size={18} />
          </motion.a>
        </motion.div>
      </section>

      {/* CAREER ROLES */}
      <section
        id="engineering-teams"
        className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-28"
      >
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8 sm:mb-10 lg:mb-12"
        >
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#10233F] sm:text-4xl">
            Engineering & Operations Teams
          </h2>
        </motion.div>

        {/* Responsive role cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 lg:gap-6">
          {teams.map(({ title, description, Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="group flex min-w-0 flex-col rounded-2xl border border-[#10233F]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F58220]/50 hover:shadow-lg sm:p-7 lg:p-8"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#F58220]/10">
                <Icon className="size-6 text-[#F58220]" />
              </div>

              <h3 className="mt-6 text-xl font-semibold leading-snug text-[#10233F]">{title}</h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-[#10233F]/75">{description}</p>
            </motion.article>
          ))}
        </div>

        {/* CURRENT OPENINGS NOTICE */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-10 rounded-2xl border border-[#F58220]/25 bg-[#fff8f1] px-6 py-8 text-center sm:mt-12 sm:px-10 sm:py-10"
        >
          <BriefcaseBusiness className="mx-auto size-8 text-[#F58220]" />

          <h2 className="mt-4 text-2xl font-semibold text-[#10233F]">No New Openings at Present</h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#10233F]/80 sm:text-base">
            There are no current openings. Engineers and technicians can email their CV to{" "}
            <a className="font-semibold underline" href={`mailto:${COMPANY.email}`}>
              {COMPANY.email}
            </a>{" "}
            for future opportunities or reach out through our{" "}
            <Link className="font-semibold underline" to="/contact">
              Contact
            </Link>{" "}
            page.
          </p>
        </motion.div>
      </section>
    </main>
  );
}
