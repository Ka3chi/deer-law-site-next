"use client";

import { useState } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

type ServiceIconName = "people" | "home" | "hands" | "heart" | "house" | "ring" | "doc" | "paper" | "gavel";

type Service = {
  icon: ServiceIconName;
  title: string;
  copy: string;
};

type Partner = {
  image: string;
  name: string;
  role: string;
  grayscale?: boolean;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

type Office = {
  name: string;
  line1: string;
  line2: string;
};

const navItems = ["About", "Family Law", "Estate Planning", "Testimonials", "Resources", "Contact"];

const services: Service[] = [
  {
    icon: "people",
    title: "DIVORCE & SEPARATION",
    copy: "Steady, strategic guidance through divorce, with a focus on protecting your future at every stage.",
  },
  {
    icon: "home",
    title: "HIGH-ASSET DIVORCE",
    copy: "Sophisticated representation for divorces involving substantial assets, complex finances, and long-term financial interests.",
  },
  {
    icon: "hands",
    title: "CHILD CUSTODY",
    copy: "Thoughtful advocacy for parenting arrangements that protect your children and preserve what matters most.",
  },
  {
    icon: "heart",
    title: "CHILD SUPPORT",
    copy: "Clear, informed guidance on establishing, modifying, and enforcing child support with care and precision.",
  },
  {
    icon: "house",
    title: "PROPERTY DIVISION",
    copy: "Strategic counsel for dividing assets and debts in a way that safeguards your financial future.",
  },
  {
    icon: "ring",
    title: "SPOUSAL SUPPORT",
    copy: "Experienced representation in alimony matters involving lifestyle, earning capacity, and long-term stability.",
  },
  {
    icon: "doc",
    title: "PRENUPTIAL AGREEMENTS",
    copy: "Carefully crafted agreements designed to protect assets, set clear expectations, and support peace of mind.",
  },
  {
    icon: "paper",
    title: "ESTATE PLANNING",
    copy: "Personalized estate planning services to help you protect your wishes, your assets, and the people you love.",
  },
  {
    icon: "gavel",
    title: "DOMESTIC VIOLENCE",
    copy: "Compassionate, decisive legal support when your safety, stability, and next steps cannot wait.",
  },
];

const partners: Partner[] = [
  {
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=720&auto=format&fit=crop",
    name: "DEER DESIGNER",
    role: "Managing Partner",
    grayscale: true,
  },
  {
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=720&auto=format&fit=crop",
    name: "AMANDA C. KNIGHT",
    role: "Partner",
    grayscale: true,
  },
  {
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=720&auto=format&fit=crop",
    name: "AUTUMN D. OSBOURNE",
    role: "Partner",
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "Autumn Osbourne offered top-notch counsel and legal support during a difficult, high-conflict divorce. My family wouldn’t be where we are today without her. The entire Deer Designer Family Law team consistently goes above and beyond for their clients.",
    name: "MARY",
    role: "Placeholder",
  },
  {
    quote:
      "We highly recommend the legal services of attorney Buckley. The firm is extremely knowledgeable about family law and has consistently conducted themselves with the utmost professionalism. We would not think of going into a courtroom without them.",
    name: "DAVID AND PAM",
    role: "Placeholder",
  },
  {
    quote:
      "The attorneys and staff were thoughtful, responsive, and prepared at every stage. They helped us understand our options clearly and gave us confidence during a stressful time.",
    name: "FAMILY LAW CLIENT",
    role: "Placeholder",
  },
];

const offices: Office[] = [
  { name: "DURHAM OFFICE", line1: "3511 Shannon Road Suite 150", line2: "Durham, NC, 27707" },
  { name: "CARY OFFICE", line1: "201 Shannon Oaks Circle Suite 100", line2: "Cary, NC, 27511" },
  { name: "WAKE FOREST OFFICE", line1: "1740 Heritage Center Drive Suite", line2: "202 Wake Forest, NC, 27587" },
  { name: "PITTSBORO OFFICE", line1: "27 Hillsboro Street Pittsboro,", line2: "NC, 27312" },
];

const footerGroups: { heading: string; links: string[] }[] = [
  { heading: "Quick Links", links: ["About Us", "Blog", "Testimonials", "Resources", "Contact", "Schedule a Consultation"] },
  { heading: "Family Law", links: ["Divorce", "High-Asset Divorce", "Child Custody", "Child Support", "Property Division", "Spousal Support", "Prenuptial Agreements", "Domestic Violence"] },
  { heading: "Estate Planning", links: ["Will and Trust", "Power of Attorney"] },
];

function Logo() {
  return (
    <div className="flex items-center gap-2 text-white">
      {/* Flaticon deer icon */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/15707/15707542.png"
        alt="Deer logo"
        className="h-7 w-7 object-contain brightness-0 invert"
      />
      <span className="text-[15px] font-semibold tracking-[-0.03em] md:text-[16px]">deerdesigner</span>
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="flex items-center gap-2 normal-case tracking-normal">
      {["f", "in", "▶"].map((item) => (
        <a
          key={item}
          href="#"
          aria-label={`Social link ${item}`}
          className="grid h-[15px] w-[15px] place-items-center rounded-full border border-[#b99268]/70 text-[7px] transition-all duration-200 hover:scale-110 hover:bg-[#b99268] hover:text-[#111820]"
        >
          {item}
        </a>
      ))}
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="bg-[#101820] pt-[10px]">
      <div className="flex min-h-[30px] flex-col items-center justify-center gap-2 bg-[#0c131b] px-6 py-2 text-[9px] uppercase tracking-[0.2em] text-[#b99268] sm:flex-row sm:justify-between md:px-10 lg:px-[68px] lg:text-[10px] lg:tracking-[0.28em]">
        <SocialLinks />
        <a href="tel:9196269148" className="transition-colors hover:text-white">
          CALL 919-626-9148
        </a>
      </div>

      <header className="relative bg-[#101820] px-6 py-4 text-white md:px-10 lg:px-[68px]">
        <div className="flex min-h-[54px] items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-[19px] text-[8px] uppercase tracking-[0.23em] text-white/72 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item} href="#" className="transition-colors duration-200 hover:text-[#c4a17b]">
                {item}
              </a>
            ))}
          </nav>

          <button className="hidden h-[33px] border border-[#b99268]/70 px-4 text-[8px] uppercase tracking-[0.16em] text-[#c4a17b] transition-all duration-200 hover:scale-[1.03] hover:bg-[#b99268] hover:text-[#111820] lg:block">
            Schedule a Consultation
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center border border-white/15 text-white/80 transition-colors hover:border-[#bd936e] hover:text-[#bd936e] lg:hidden"
          >
            <span className="text-xl leading-none">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>

        {menuOpen && (
          <nav className="mt-4 grid gap-3 border-t border-white/10 pt-4 text-center text-[10px] uppercase tracking-[0.2em] text-white/72 lg:hidden" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item} href="#" className="py-2 transition-colors hover:text-[#bd936e]">
                {item}
              </a>
            ))}
            <button className="mt-2 h-10 border border-[#b99268]/70 text-[9px] uppercase tracking-[0.16em] text-[#c4a17b] transition-all hover:bg-[#b99268] hover:text-[#111820]">
              Schedule a Consultation
            </button>
          </nav>
        )}
      </header>
    </section>
  );
}

function HeroSection() {
  return (
    <section className="relative h-[520px] overflow-hidden bg-[#0b1118] sm:h-[460px] lg:h-[377px]">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,14,21,.65),rgba(8,14,21,.35)_48%,rgba(8,14,21,.7)),linear-gradient(180deg,rgba(8,14,21,.2),rgba(8,14,21,.8)),url('https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />
      <div className="absolute -left-[130px] top-[-20px] hidden h-[420px] w-[190px] rounded-r-full border-r-[14px] border-[#b99268]/25 sm:block lg:-left-[95px]" />
      <div className="absolute -right-[130px] top-[-20px] hidden h-[420px] w-[190px] rounded-l-full border-l-[14px] border-[#b99268]/25 sm:block lg:-right-[95px]" />

      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="mx-4 w-full max-w-[610px] rounded-[8px] border border-white/10 bg-white/[0.06] px-6 py-8 text-center backdrop-blur-[2px] sm:mx-8 sm:px-10 lg:px-[58px] lg:py-[34px]">
          <h1 className="font-serif text-[34px] italic leading-[1.08] tracking-[-0.03em] text-white sm:text-[38px] lg:text-[42px]">
            Your Future <span className="not-italic text-[#be9166]">Starts Here</span>
          </h1>
          <p className="mx-auto mt-[17px] max-w-[390px] font-serif text-[11px] leading-[18px] text-white/75">
            Divorce &amp; Family Law Attorneys Serving Durham, Raleigh, Cary, the Triangle,<span className="hidden sm:inline"><br /></span> and Throughout North Carolina.
          </p>
          <p className="mt-[18px] text-[8px] uppercase tracking-[0.22em] text-[#c4a17b] sm:text-[9px] sm:tracking-[0.35em]">
            ★ &nbsp; Led by Board Certified Specialists in Family Law &nbsp; ★
          </p>
          <div className="mt-[22px] flex flex-col justify-center gap-[13px] sm:flex-row">
            <button className="h-[38px] bg-[#c49b73] px-[29px] text-[10px] uppercase tracking-[0.13em] text-[#111820] transition-all duration-200 hover:scale-[1.03] hover:brightness-110">
              Call Now →
            </button>
            <button className="h-[38px] border border-white/30 px-[29px] text-[10px] uppercase tracking-[0.13em] text-white/85 transition-all duration-200 hover:scale-[1.03] hover:border-[#c49b73] hover:text-[#c49b73]">
              Schedule a Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  return (
    <section className="bg-[#f5ebe2] text-[#171717]">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-10 px-6 py-12 md:px-10 md:py-14 lg:grid-cols-[minmax(0,560px)_360px] lg:items-center lg:justify-center lg:gap-20 xl:gap-28">
        <div>
          <p className="text-[10px] uppercase tracking-[0.34em] text-[#968c84]">Newsletter Signup</p>

          <h2 className="mt-[12px] font-serif text-[30px] italic leading-[1.1] tracking-[-0.03em] text-[#25211d] md:text-[34px]">
            Ex Files featuring <span className="not-italic text-[#c09974]">Pour Decisions</span>
          </h2>

          <ul className="mt-[22px] ml-[18px] list-disc space-y-[6px] font-serif text-[13px] leading-[20px] text-[#3d3935]">
            <li>Stay up to date on changes in North Carolina law</li>
            <li>Get specialist legal insights to your most pressing family law questions</li>
            <li>Access exclusive guides and resources you won’t find anywhere else</li>
          </ul>

          <p className="mt-[18px] max-w-[520px] font-serif text-[13px] italic leading-[20px] text-[#3d3935]">
            And for a fun twist: don’t miss our “Pour Decisions” section, featuring wine tips from our lawyer-wine specialist Deer Designer!
          </p>
        </div>

        <form className="w-full max-w-[360px] justify-self-start lg:justify-self-end">
          <input className="h-[38px] w-full border border-[#cfd2d2] bg-white px-[14px] font-serif text-[12px] text-[#777] outline-none focus:border-[#bd936e]" placeholder="Enter your Name" />

          <input className="mt-[16px] h-[38px] w-full border border-[#cfd2d2] bg-white px-[14px] font-serif text-[12px] text-[#777] outline-none focus:border-[#bd936e]" placeholder="Enter your Email" />

          <button className="mt-[18px] h-[42px] w-full bg-[#bd936e] text-[11px] uppercase tracking-[0.16em] text-[#211915] transition-all duration-200 hover:scale-[1.02] hover:brightness-110">
            Subscribe Now
          </button>
        </form>
      </div>
    </section>
  );
}

function ServiceIcon({ icon }: { icon: ServiceIconName }) {
  const common = "h-5 w-5";

  return (
    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md border border-[#c6a46a]/40 text-[#c6a46a] transition-all duration-300 group-hover:border-[#c6a46a]/80 group-hover:bg-[#c6a46a]/10">
      {icon === "people" && <svg className={common} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-3-3.87M7 21v-2a4 4 0 013-3.87M7 7a4 4 0 118 0 4 4 0 01-8 0z" /></svg>}
      {icon === "home" && <svg className={common} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2h-4V12H9v10H5a2 2 0 01-2-2z" /></svg>}
      {icon === "hands" && <svg className={common} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M8 12l2 2 4-4M6 6h12v12H6z" /></svg>}
      {icon === "heart" && <svg className={common} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 21C12 21 4 13 4 8a4 4 0 018-1 4 4 0 018 1c0 5-8 13-8 13z" /></svg>}
      {icon === "house" && <svg className={common} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 3l9 9-1.5 1.5L18 12v8H6v-8l-1.5 1.5L3 12l9-9z" /></svg>}
      {icon === "ring" && <svg className={common} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4" /></svg>}
      {icon === "doc" && <svg className={common} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></svg>}
      {icon === "paper" && <svg className={common} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M6 2h9l5 5v15a2 2 0 01-2 2H6a2 2 0 01-2-2V2z" /></svg>}
      {icon === "gavel" && <svg className={common} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M14 4l6 6-4 4-6-6 4-4zM2 22l6-6" /></svg>}
    </div>
  );
}

function ServicesSection() {
  return (
    <section className="bg-[#0c1420] px-6 py-14 md:px-10 md:py-16 lg:px-16 lg:py-20">
      <p className="text-center text-xs uppercase tracking-[0.24em] text-[#c6a46a] md:tracking-[0.3em]">Deer Designer Family Practice Areas</p>
      <h2 className="mt-3 text-center font-serif text-3xl italic tracking-[-0.03em] md:text-4xl">Legal Guidance For Every Step Forward</h2>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
        {services.map((service) => (
          <article key={service.title} className="group flex h-full min-h-[255px] flex-col rounded-xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c6a46a]/60 hover:shadow-[0_10px_30px_rgba(0,0,0,.25)]">
            <ServiceIcon icon={service.icon} />
            <h3 className="font-serif text-[15px] tracking-[0.05em] text-white/90">{service.title}</h3>
            <p className="mt-2 flex-1 text-[12px] leading-[18px] text-white/65">{service.copy}</p>
            <a href="#" className="mt-6 block pt-4 text-[10px] uppercase tracking-[0.2em] text-[#c6a46a] transition-colors hover:text-white">
              Learn More →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function BoardCertifiedBadge() {
  return (
    <div className="flex h-[190px] w-[190px] items-center justify-center rounded-full border-[3px] border-[#bd936e] sm:h-[230px] sm:w-[230px] lg:h-[260px] lg:w-[260px]">
      <img
        src="https://cdn-icons-png.flaticon.com/512/10810/10810396.png"
        alt="Certified badge"
        className="h-full w-full object-contain p-6"
      />
    </div>
  );
}

function PartnersSection() {
  return (
    <section className="bg-[#f5ebe2] px-6 py-14 text-[#1d1a17] md:px-10 md:py-16 lg:px-[88px] lg:py-[76px]">
      <div className="mx-auto grid max-w-[1030px] grid-cols-1 items-center gap-10 lg:grid-cols-[330px_1fr] lg:gap-[92px]">
        <div className="flex justify-center">
          <BoardCertifiedBadge />
        </div>

        <div className="text-center lg:text-left">
          <h2 className="font-serif text-[30px] italic leading-[1.1] tracking-[-0.03em] text-[#1d1a17] md:text-[34px] lg:text-[38px]">
            Caring Representation Led By<span className="hidden lg:inline"><br /></span> <span className="not-italic text-[#bd8f67]">Board-Certified Specialists</span>
          </h2>
          <p className="mx-auto mt-[24px] max-w-[610px] font-serif text-[14px] leading-[23px] text-[#2d2925] lg:mx-0">
            When you are facing a divorce or another family law challenge in the Triangle area, it can seem like the world is falling apart around you. At Deer Designer Family Law, P.L.L.C., we understand the turmoil you are going through, and we are committed to guiding you toward the best resolution possible.
          </p>
          <p className="mx-auto mt-[16px] max-w-[610px] font-serif text-[14px] leading-[23px] text-[#2d2925] lg:mx-0">
            Our team of attorneys is led by Gray Deer Designer and Autumn Osbourne, both specialists with a board certification in family law from the North Carolina State Board of Legal Specialization, and includes other board-certified family law specialists as well.
          </p>
          <button className="mt-[22px] min-h-[45px] bg-[#bd936e] px-[22px] py-3 text-[10px] uppercase tracking-[0.14em] text-[#201813] transition-all duration-200 hover:scale-[1.03] hover:brightness-110 sm:text-[11px] sm:tracking-[0.18em]">
            What Does It Mean To Be A Certified Family Law Specialist? &nbsp; →
          </button>
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-[820px] text-center lg:mt-[130px]">
        <h2 className="font-serif text-[32px] italic tracking-[-0.03em] text-[#1d1a17] md:text-[40px]">Meet Our Partners</h2>
        <p className="mx-auto mt-[18px] max-w-[560px] font-serif text-[13px] leading-[20px] text-[#3d3935]">
          Get to know the experienced leaders guiding our firm with strength, strategy, and a commitment to exceptional client service.
        </p>

        <div className="mt-[40px] grid grid-cols-1 gap-8 sm:grid-cols-3 lg:mt-[50px] lg:gap-[44px]">
          {partners.map((partner) => (
            <article key={partner.name} className="group relative h-[320px] overflow-hidden rounded-[6px] bg-[#111] shadow-[0_8px_16px_rgba(0,0,0,.24)] transition-transform duration-300 hover:-translate-y-1 sm:h-[250px]">
              <div className={`absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 ${partner.grayscale ? "grayscale" : ""}`} style={{ backgroundImage: `url(${partner.image})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute bottom-[18px] left-[20px] text-left">
                <h3 className="font-serif text-[14px] uppercase tracking-[0.06em] text-white">{partner.name}</h3>
                <p className="mt-[5px] font-serif text-[12px] italic text-[#d0a477]">{partner.role}</p>
              </div>
            </article>
          ))}
        </div>

        <button className="mt-[44px] h-[43px] bg-[#bd936e] px-[27px] text-[11px] uppercase tracking-[0.18em] text-[#201813] transition-all duration-200 hover:scale-[1.03] hover:brightness-110">
          Meet All Attorneys &nbsp; →
        </button>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [["01", "CONSULT"], ["02", "MATCH"], ["03", "ADVOCATE"]];

  return (
    <section className="bg-[#f5ebe2] px-6 py-14 text-center text-[#1d1a17] md:px-10 md:py-16 lg:px-[88px] lg:py-[90px]">
      <h2 className="font-serif text-[30px] italic tracking-[-0.03em] md:text-[36px]">Close Attention To What You Need</h2>

      <div className="mt-[40px] flex flex-col items-center justify-center gap-7 md:flex-row md:gap-[36px] lg:mt-[50px] lg:gap-[60px]">
        {steps.map(([num, label], index) => (
          <div key={num} className="flex flex-col items-center gap-5 md:flex-row md:gap-[36px] lg:gap-[60px]">
            <div className="flex flex-col items-center">
              <div className="grid h-[70px] w-[70px] place-items-center rounded-full border border-[#c6a46a] bg-[#0c1420] font-serif text-[18px] text-white transition-transform duration-300 hover:scale-105">{num}</div>
              <p className="mt-[12px] font-serif text-[14px] tracking-[0.12em]">{label}</p>
            </div>
            {index < steps.length - 1 && <div className="rotate-90 text-[28px] text-[#1d1a17] md:rotate-0">→</div>}
          </div>
        ))}
      </div>

      <p className="mx-auto mt-[40px] max-w-[720px] font-serif text-[13px] leading-[22px] text-[#3d3935]">
        When you have your first consultation with our firm, you will personally speak with Deer Designer or another senior level attorney to tell your story. From there, you will work with one lawyer for the duration of your case.
      </p>
      <p className="mx-auto mt-[18px] max-w-[720px] font-serif text-[13px] leading-[22px] text-[#3d3935]">
        We take care to match you with the attorney at our firm who can be of the most help in your unique situation. We respect that this is your life, and what happens now can have cascading effects in the future.
      </p>

      <button className="mt-[30px] h-[44px] bg-[#bd936e] px-[28px] text-[11px] uppercase tracking-[0.18em] text-[#201813] transition-all duration-200 hover:scale-[1.03] hover:brightness-110">
        Learn More About Us →
      </button>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="bg-[#0c1420] px-6 py-14 text-center md:px-10 md:py-16 lg:px-16 lg:py-20">
      <p className="text-xs uppercase tracking-[0.24em] text-[#c6a46a] md:tracking-[0.3em]">Testimonials</p>
      <h2 className="mt-3 font-serif text-3xl italic tracking-[-0.03em] md:text-4xl">Hear What Our Clients Have to Say</h2>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {["Family", "Divorce", "Child Custody", "Domestic Violence"].map((filter, index) => (
          <button key={filter} className={`h-[30px] rounded-full border px-5 text-[10px] uppercase tracking-[0.14em] transition-all duration-200 hover:scale-[1.03] sm:px-6 sm:text-[11px] ${index === 0 ? "border-[#bd936e] bg-[#bd936e] text-white" : "border-[#bd936e] text-[#bd936e] hover:bg-[#bd936e] hover:text-[#111820]"}`}>
            {filter}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-[1060px] overflow-hidden">
        <Swiper
          modules={[Pagination, Autoplay]}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 18 },
            768: { slidesPerView: 1, spaceBetween: 28 },
            1024: { slidesPerView: 2, spaceBetween: 42 },
          }}
          autoHeight={false}
          loop
          grabCursor
          speed={800}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true, el: ".testimonial-pagination" }}
          className="!pb-12 [&_.swiper-slide]:h-auto [&_.swiper-wrapper]:items-stretch"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.name}>
              <article className="flex h-full min-h-[315px] flex-col rounded-[8px] border border-white/10 bg-gradient-to-b from-white/[0.045] to-white/[0.015] px-6 py-8 text-center shadow-[0_18px_45px_rgba(0,0,0,.18)] sm:px-8 lg:px-12 lg:py-9">
                <div className="font-serif text-[72px] leading-none text-[#8d705d]">”</div>
                <p className="mx-auto mt-2 max-w-[420px] flex-1 font-serif text-[15px] italic leading-[24px] text-white/75 md:text-[18px] md:leading-[27px]">{testimonial.quote}</p>
                <div className="mt-8 flex items-center justify-center gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#bd936e] bg-[#d8d9d9] text-[#6f7c88]">
                    <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
                      <rect x="9" y="9" width="22" height="22" rx="2" stroke="currentColor" strokeWidth="3" />
                      <circle cx="16" cy="16" r="3" fill="currentColor" />
                      <path d="M11 29L20 20L26 26L29 23V29H11Z" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="font-serif text-[14px] uppercase tracking-[0.08em] text-[#bd936e]">{testimonial.name}</p>
                    <p className="mt-1 font-serif text-[12px] italic text-white/45">{testimonial.role}</p>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="testimonial-pagination flex justify-center gap-2 [&_.swiper-pagination-bullet]:h-[8px] [&_.swiper-pagination-bullet]:w-[8px] [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-white/25 [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet-active]:w-[22px] [&_.swiper-pagination-bullet-active]:bg-[#bd936e]" />
      </div>

      <button className="mt-10 h-[48px] bg-[#bd936e] px-9 text-[12px] uppercase tracking-[0.18em] text-[#201813] transition-all duration-200 hover:scale-[1.03] hover:brightness-110">
        Read More Testimonials →
      </button>
    </section>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z" />
      <circle cx="12" cy="11" r="2.5" fill="currentColor" />
    </svg>
  );
}

function ImagePlaceholder() {
  return (
    <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none" aria-hidden="true">
      <rect x="14" y="8" width="92" height="74" rx="4" stroke="currentColor" strokeWidth="8" />
      <circle cx="37" cy="30" r="9" fill="currentColor" />
      <path d="M25 72L55 43L75 62L88 50L102 72H25Z" fill="currentColor" />
    </svg>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-[#111821] text-white">
      <section className="border-t border-white/10 px-6 py-12 md:px-10 lg:px-16 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-y-10 text-center sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {offices.map((office, index) => (
            <article key={office.name} className={`flex min-h-[280px] flex-col items-center justify-between px-4 ${index !== 0 ? "lg:border-l lg:border-white/10" : ""}`}>
              <div>
                <div className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-[#c49b69] text-[#c49b69]">
                  <LocationIcon />
                </div>
                <h3 className="mt-5 font-serif text-[20px] uppercase tracking-[0.08em] text-white/90 lg:text-[22px]">{office.name}</h3>
                <p className="mt-2 font-serif text-[13px] leading-6 text-white/75">
                  {office.line1}<br />{office.line2}
                </p>
              </div>
              <div className="mt-5 grid h-[125px] w-full place-items-center bg-[#edf0f2] text-[#738292]">
                <ImagePlaceholder />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-12 md:px-10 lg:px-16 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-16">
          <div>
            <div className="mb-8"><Logo /></div>
            <div className="flex gap-4">
              {["f", "in", "▶"].map((item) => (
                <a key={item} href="#" className="grid h-9 w-9 place-items-center rounded-full border border-[#c49b69] text-[13px] text-[#c49b69] transition-all duration-200 hover:scale-110 hover:bg-[#c49b69] hover:text-[#111821]">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.heading}>
              <h4 className="mb-6 text-[13px] uppercase tracking-[0.34em] text-[#c49b69]">{group.heading}</h4>
              <ul className="space-y-3 font-serif text-[14px] uppercase tracking-[0.04em] text-white/48">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="cursor-pointer transition-colors hover:text-white">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-10 md:px-10 lg:px-16 lg:pb-12">
        <div className="border-t border-white/10 pt-5">
          <div className="grid grid-cols-1 gap-4 text-center text-[11px] uppercase tracking-[0.08em] text-white/42 md:grid-cols-3 md:text-left lg:text-[12px]">
            <div className="flex justify-center gap-6 md:justify-start lg:gap-10">
              <a href="#" className="transition-colors hover:text-white">Privacy Policy</a>
              <a href="#" className="transition-colors hover:text-white">Disclaimer</a>
            </div>
            <div className="text-center">© Deer Designer Family Law, P.L.L.C.</div>
            <div className="text-center md:text-right">Designed By Second Click Media</div>
          </div>
        </div>
      </section>
    </footer>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen scroll-smooth bg-[#0c1420] text-white antialiased selection:bg-[#bd936e] selection:text-[#111820]">
      <SiteHeader />
      <HeroSection />
      <NewsletterSection />
      <ServicesSection />
      <PartnersSection />
      <ProcessSection />
      <TestimonialsSection />
      <SiteFooter />
    </main>
  );
}
