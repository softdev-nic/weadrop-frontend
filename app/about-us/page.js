
import Link from "next/link";
import { Metadata } from "next";

export const metadata = {
  title: "About Us",
  description:
    "Discover WeaDrop, a platform connecting businesses, suppliers and delivery partners through a unified ordering and logistics experience.",
  alternates: {
    canonical: "/about",
  },
};

const features = [
  {
    number: "01",
    title: "For businesses",
    description:
      "A connected space to discover suppliers, manage orders and coordinate business operations.",
    icon: "◫",
  },
  {
    number: "02",
    title: "For suppliers",
    description:
      "A platform to connect with buyers and manage incoming business opportunities.",
    icon: "▤",
  },
  {
    number: "03",
    title: "For delivery partners",
    description:
      "Connect with vendors and participate in a more organized delivery network.",
    icon: "↗",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="relative isolate bg-[#102B46] text-white">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-sky-400/15 blur-[100px]" />
          <div className="absolute -bottom-48 left-10 h-[400px] w-[400px] rounded-full bg-blue-500/20 blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:px-12 md:pb-32 md:pt-32">
          <div className="max-w-3xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              Get to know WeaDrop
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight md:text-7xl">
              Business moves
              <br />
              better when
              <br />
              <span className="text-sky-300">everything connects.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
              WeaDrop is building a connected platform for businesses,
              suppliers and delivery partners — bringing ordering and
              logistics into one coordinated experience.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/"
                className="rounded-xl bg-white px-7 py-3.5 font-semibold text-[#102B46] transition hover:bg-sky-100"
              >
                Explore WeaDrop →
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 md:grid-cols-3">
            {[
              ["01", "Connected businesses"],
              ["02", "Supplier discovery"],
              ["03", "Delivery coordination"],
            ].map(([number, label]) => (
              <div key={number}>
                <p className="text-sm font-bold text-sky-300">{number}</p>
                <p className="mt-2 text-sm text-slate-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 md:px-12 md:py-32">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Who we are
          </p>
          <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            More than ordering.
            <br />
            <span className="text-slate-400">A connected workflow.</span>
          </h2>
        </div>

        <div className="space-y-6 text-lg leading-8 text-slate-600">
          <p>
            Business transactions often involve multiple people, separate
            systems and a lot of coordination. Finding suppliers, placing
            orders and arranging transportation can become disconnected
            processes.
          </p>
          <p>
            WeaDrop aims to bring these interactions together. We are
            developing a platform where buyers, vendors and delivery
            partners can work within a connected business ecosystem.
          </p>
          <p className="font-semibold text-slate-900">
            Our focus is simple: make business ordering and delivery
            easier to coordinate.
          </p>
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="bg-slate-50 py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              The WeaDrop ecosystem
            </p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
              Three participants.
              <br />
              One connected platform.
            </h2>
            <p className="mt-5 leading-7 text-slate-500">
              Bringing the different sides of business transactions into
              a coordinated experience.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl text-blue-700">
                    {feature.icon}
                  </span>
                  <span className="text-sm font-bold text-slate-300">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-12 text-2xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-500">
                  {feature.description}
                </p>

                <div className="mt-8 h-1 w-12 rounded-full bg-blue-600 transition-all group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#102B46] px-8 py-16 text-white md:px-16 md:py-20">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border-[60px] border-white/[0.04]" />
          <div className="absolute -bottom-40 right-40 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">
              Looking ahead
            </p>

            <h2 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
              A more connected
              <br />
              way to do business.
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              We envision a business ecosystem where discovering
              suppliers, managing orders and coordinating deliveries
              are part of one seamless journey.
            </p>

            <Link
              href="/"
              className="mt-10 inline-flex items-center gap-3 rounded-xl bg-sky-300 px-7 py-4 font-bold text-[#102B46] transition hover:bg-white"
            >
              Discover WeaDrop <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="border-t border-slate-100 px-6 py-12 text-center">
        <p className="text-sm text-slate-500">
          Have a question or want to connect?
        </p>
        <Link
          href="/contact"
          className="mt-3 inline-block font-bold text-blue-700 hover:text-blue-900"
        >
          Contact WeaDrop →
        </Link>
      </section>
    </main>
  );
}
