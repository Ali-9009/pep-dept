"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Clock3,
  Send,
  FileCheck2,
  PackageSearch,
  CheckCircle2,
  Navigation,
} from "lucide-react";

import CustomSelect from "@/components/CustomSelect";
import PageHero from "@/components/PageHero";

/* ==========================================
   CONTACT INFORMATION
========================================== */

const contactEmail = "help@rivnresearch.com";

const contactPhone = "(615) 866-6338";

const phoneNumber = "+16158666338";

const contactLocation = "710 Nashville Pike Ste 104, Gallatin, TN 37066";

const contactHours = "Mon–Fri, 9:00 AM–5:00 PM CST";

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactLocation)}`;

/* ==========================================
   CONTACT SUBJECTS
========================================== */

const subjects = [
  "Product Information",
  "Order Assistance",
  "Certificate & Lab Reports",
  "Partnership Inquiry",
  "General Questions",
];

/* ==========================================
   FORM STYLES
========================================== */

const inputClass =
  "h-[52px] w-full rounded-2xl border border-[#E6DCCB] bg-[#FAF7F0] px-4 font-sans text-base font-medium text-[#29251F] transition-all duration-300 outline-none placeholder:text-[#958875] hover:border-[#D6BE94] focus:border-[#C6A36A] focus:bg-white focus:shadow-[0_0_0_4px_rgba(198,163,106,0.12)] sm:text-[15px]";

const labelClass =
  "mb-2.5 block font-sans text-[14px] font-bold text-[#352B1D]";

/* ==========================================
   CONTACT METHOD CARD
========================================== */

interface ContactMethodProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  href?: string;
  external?: boolean;
}

function ContactMethod({
  icon: Icon,
  title,
  children,
  href,
  external = false,
}: ContactMethodProps) {
  const content = (
    <>
      {/* Icon */}

      <span className="flex size-11 shrink-0 items-center justify-center rounded-[15px] border border-[#E5D1AC] bg-linear-to-br from-[#FFFDF9] to-[#F0DFC0] text-[#896531] shadow-[0_3px_8px_rgba(137,101,49,0.06)] transition-all duration-300 group-hover:border-[#D9B77F] group-hover:from-[#F5E9D5] group-hover:to-[#EAD1A7] sm:size-12">
        <Icon size={22} strokeWidth={1.7} />
      </span>

      {/* Content */}

      <div className="min-w-0 flex-1">
        <h3 className="font-sans text-[11px] font-bold tracking-[0.12em] text-[#896531] uppercase">
          {title}
        </h3>

        <div className="mt-1 font-sans text-[14px] leading-[1.6] font-semibold wrap-break-word text-[#30291F] sm:text-[15px]">
          {children}
        </div>
      </div>

      {/* Arrow */}

      {href && (
        <ArrowUpRight
          size={19}
          strokeWidth={1.7}
          className="shrink-0 text-[#A48250] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  const className =
    "group flex min-w-0 items-center gap-3.5 rounded-[20px] border border-[#E9DFCE] bg-[#FFFDF9]/80 p-4 shadow-[0_3px_10px_rgba(112,80,30,0.025)] backdrop-blur-md transition-all duration-300 hover:border-[#D6BE94] hover:bg-white hover:shadow-[0_6px_18px_rgba(112,80,30,0.06)] sm:gap-4 sm:p-5";

  if (!href) {
    return <div className={className}>{content}</div>;
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {content}
    </a>
  );
}

/* ==========================================
   CONTACT PAGE
========================================== */

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
  });

  const [notice, setNotice] = useState("");

  /* ==========================================
     UPDATE FORM
  ========================================== */

  const update = (event: {
    target: {
      name: string;
      value: string;
    };
  }) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice("");
  };

  /* ==========================================
     SUBMIT CONTACT FORM
  ========================================== */

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) return;

    const subject = `[Pep Dept.] ${form.subject}`;

    const body = `Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}`;

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setNotice("Your email draft is ready. Send it to complete your inquiry.");
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-[#FCFAF6] via-[#FEFCF9] to-white">
      {/* ==========================================
          PAGE HERO
      ========================================== */}

      <PageHero
        title="We're Here to"
        highlight="Help."
        description="Get in touch for product inquiries, orders, and support."
        variant="contact"
      />

      {/* ==========================================
          MAIN CONTACT SECTION
      ========================================== */}

      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* ==========================================
              LEFT — CONTACT INFORMATION
          ========================================== */}

          <aside
            data-aos="fade-up"
            className="relative isolate order-2 flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#E7DCC8] bg-linear-to-br from-[#FCF9F3] via-[#FAF5EB] to-[#F1E3CB] p-5 shadow-[0_8px_30px_rgba(128,95,43,0.05)] sm:rounded-[32px] sm:p-8 lg:order-1 lg:p-9"
          >
            {/* Ambient Gold Glow */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -bottom-32 -z-10 size-[450px] rounded-full bg-[radial-gradient(circle,rgba(217,183,127,0.35)_0%,transparent_70%)]"
            />

            {/* Top Ivory Highlight */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -left-32 -z-10 size-[400px] rounded-full bg-white/70 blur-[80px]"
            />

            {/* Scientific Dot Texture */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(153,115,58,0.18)_0.8px,transparent_0.8px)] [background-size:16px_16px] [mask-image:linear-gradient(to_right,transparent_15%,black_100%)]"
            />

            {/* Contact Heading */}

            <header>
              <h2 className="font-heading text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.12] font-bold tracking-[-0.05em] text-[#211D18]">
                Let&apos;s Start a{" "}
                <span className="bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text text-transparent">
                  Conversation.
                </span>
              </h2>

              <p className="mt-3 max-w-sm font-sans text-[14px] leading-[1.8] font-medium text-[#746B5E] sm:text-[15px]">
                Whether you have a question about our compounds or need help
                with an order, we&apos;re here to assist.
              </p>
            </header>

            {/* ==========================================
                CONTACT DETAILS
            ========================================== */}

            <div className="mt-7 space-y-3">
              {/* Address */}

              <ContactMethod
                icon={MapPin}
                title="Our Address"
                href={mapUrl}
                external
              >
                710 Nashville Pike Ste 104
                <br />
                Gallatin, TN 37066
              </ContactMethod>

              {/* Phone */}

              <ContactMethod icon={Phone} title="Text or Call">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`tel:${phoneNumber}`}
                    className="transition-colors duration-300 hover:text-[#896531]"
                  >
                    {contactPhone}
                  </a>

                  <a
                    href={`sms:${phoneNumber}`}
                    aria-label="Send a text message"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D1AC] bg-[#F8F1E5] px-3 py-1.5 font-sans text-[11px] font-bold text-[#76572B] transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F0DFC0]"
                  >
                    <MessageCircle size={13} strokeWidth={1.8} />
                    Text Us
                  </a>
                </div>
              </ContactMethod>

              {/* Email */}

              <ContactMethod
                icon={Mail}
                title="Email Our Team"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </ContactMethod>

              {/* Business Hours */}

              <ContactMethod icon={Clock3} title="Business Hours">
                {contactHours}
              </ContactMethod>
            </div>

            {/* ==========================================
                QUICK SUPPORT LINKS
            ========================================== */}

            <div className="mt-auto pt-7">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#DCC9A8] pt-5">
                {/* Track Order */}

                <Link
                  href="/track-order"
                  className="group/link inline-flex items-center gap-2 font-sans text-[13px] font-bold text-[#76572B] transition-colors duration-300 hover:text-[#211D18]"
                >
                  <PackageSearch size={17} strokeWidth={1.7} />
                  Track Order
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </Link>

                {/* COA */}

                <Link
                  href="/coa"
                  className="group/link inline-flex items-center gap-2 font-sans text-[13px] font-bold text-[#76572B] transition-colors duration-300 hover:text-[#211D18]"
                >
                  <FileCheck2 size={17} strokeWidth={1.7} />
                  Lab Reports
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </aside>

          {/* ==========================================
              RIGHT — CONTACT FORM
          ========================================== */}

          <section
            data-aos="fade-up"
            data-aos-delay="100"
            aria-labelledby="contact-form-heading"
            className="relative isolate order-1 min-w-0 rounded-[26px] border border-[#E7DCC8] bg-white p-5 shadow-[0_8px_30px_rgba(128,95,43,0.045)] sm:rounded-[32px] sm:p-8 lg:order-2 lg:p-10"
          >
            {/* Form Header */}

            <header className="mb-7">
              <h2
                id="contact-form-heading"
                className="font-heading text-[27px] leading-tight font-bold tracking-[-0.045em] text-[#211D18] sm:text-[34px]"
              >
                Send Us a{" "}
                <span className="bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text text-transparent">
                  Message.
                </span>
              </h2>

              <p className="mt-2 font-sans text-[14px] leading-relaxed font-medium text-[#746B5E] sm:text-[15px]">
                Share your inquiry and let us know how we can assist.
              </p>
            </header>

            {/* Contact Form */}

            <form onSubmit={submit} className="space-y-5">
              {/* ==========================================
                  NAME AND EMAIL
              ========================================== */}

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}

                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Full Name <span className="text-[#A47B3D]">*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                {/* Email Address */}

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email Address <span className="text-[#A47B3D]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* ==========================================
                  SUBJECT
              ========================================== */}

              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  What Can We Help With?
                </label>

                <CustomSelect
                  id="contact-subject"
                  value={form.subject}
                  onChange={(event) =>
                    update({
                      target: {
                        name: "subject",
                        value: event.target.value,
                      },
                    })
                  }
                  placeholder="Choose your subject"
                  className="w-full"
                  triggerClassName="h-[52px]! rounded-2xl! px-4! font-medium! text-[#29251F]!"
                  options={subjects.map((subject) => ({
                    value: subject,
                    label: subject,
                  }))}
                />
              </div>

              {/* ==========================================
                  MESSAGE
              ========================================== */}

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Your Message <span className="text-[#A47B3D]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={6}
                  value={form.message}
                  onChange={update}
                  placeholder="Tell us more about your inquiry..."
                  className="min-h-[160px] w-full resize-y rounded-2xl border border-[#E6DCCB] bg-[#FAF7F0] px-4 py-4 font-sans text-base leading-relaxed font-medium text-[#29251F] transition-all duration-300 outline-none placeholder:text-[#958875] hover:border-[#D6BE94] focus:border-[#C6A36A] focus:bg-white focus:shadow-[0_0_0_4px_rgba(198,163,106,0.12)] sm:text-[15px]"
                />
              </div>

              {/* ==========================================
                  SUBMIT BUTTON
              ========================================== */}

              <div>
                <button
                  type="submit"
                  className="btn-primary group h-[52px] w-full gap-2.5 text-[15px]"
                >
                  Prepare Message
                  <Send
                    size={18}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>

                {/* Success Message */}

                {notice && (
                  <div
                    role="status"
                    className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#E6D4B5] bg-[#F8F1E5] p-4 font-sans text-[13px] leading-relaxed font-medium text-[#76572B]"
                  >
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.8}
                      className="mt-0.5 shrink-0"
                    />

                    {notice}
                  </div>
                )}

                <p className="mt-3 text-center font-sans text-xs leading-relaxed font-medium text-[#81735E]">
                  Opens your email application to complete your inquiry.
                </p>
              </div>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}
