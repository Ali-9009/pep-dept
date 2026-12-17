"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  FileCheck2,
  Headphones,
  CheckCircle2,
  Info,
} from "lucide-react";

import CustomSelect from "@/components/CustomSelect";
import PageHero from "@/components/PageHero";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
const contactLocation = process.env.NEXT_PUBLIC_CONTACT_LOCATION || "";
const whatsapp = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "";

const subjects = [
  "Product Information",
  "Order Assistance",
  "Certificate & Lab Reports",
  "Partnership Inquiry",
  "General Questions",
];

const inputClass =
  "h-12 w-full rounded-xl border border-border bg-white px-4 font-sans text-sm text-secondary outline-none transition-all duration-300 placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10";

const labelClass = "mb-2 block font-sans text-sm font-medium text-secondary";

function ContactMethod({ icon: Icon, title, description, href, external }: { icon: LucideIcon; title: string; description: string; href?: string; external?: boolean }) {
  const content = (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-white/80 text-primary transition-colors duration-300 group-hover:bg-accent">
        <Icon size={23} strokeWidth={1.6} />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-base font-semibold text-secondary">
          {title}
        </h3>

        <p className="mt-1 font-sans text-xs leading-relaxed text-muted wrap-break-word sm:text-sm">
          {description}
        </p>
      </div>

      {href && (
        <ArrowUpRight
          size={18}
          strokeWidth={1.7}
          className="shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  const className =
    "group flex min-w-0 items-center gap-3 rounded-2xl border border-primary/10 bg-white/60 p-4 transition-all duration-300 hover:border-primary/25 hover:bg-white";

  if (!href) {
    return <div className={className}>{content}</div>;
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
  });

  const [notice, setNotice] = useState("");
  const [hasError, setHasError] = useState(false);

  const update = (event: { target: { name: string; value: string } }) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice("");
    setHasError(false);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) return;

    if (!contactEmail) {
      setHasError(true);
      setNotice("Contact email is currently unavailable.");
      return;
    }

    const subject = `[Pursuit Biolabs] ${form.subject}`;

    const body = `Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}`;

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setHasError(false);
    setNotice("Your email draft is ready. Send it to complete your inquiry.");
  };

const mapLocation = contactLocation || "Los Angeles, California, USA";

  return (
    <main className="min-h-screen bg-white">
      <PageHero
        breadcrumb="Contact"
        title="We're Here to"
        highlight="Help."
        description="Get in touch for product inquiries, orders, and support."
      />

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto grid max-w-7xl items-stretch gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Contact Information */}
          <aside className="relative isolate order-2 min-w-0 overflow-hidden rounded-3xl border border-primary/15 bg-linear-to-br from-accent-light via-accent-light to-accent p-5 sm:p-8 lg:order-1 lg:p-9">
            {/* Background Grid */}
            <div
              aria-hidden="true"
              className="hero-background-grid pointer-events-none absolute inset-0 -z-10"
            />

            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-20 -z-10 size-80 rounded-full bg-primary/10 blur-[90px]"
            />

            <h2 className="font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.04em] text-secondary">
              Let's Start a <span className="text-primary">Conversation.</span>
            </h2>

            <p className="mt-3 max-w-sm font-sans text-sm leading-[1.8] text-muted sm:text-base">
              Whether you have a question about our compounds or need help with
              an order, we're here to assist.
            </p>

            {/* Contact Methods */}
            <div className="mt-7 space-y-3">
              <ContactMethod
                icon={Mail}
                title="Email Our Team"
                description={contactEmail || "Email details coming soon."}
                href={contactEmail ? `mailto:${contactEmail}` : undefined}
              />

              <ContactMethod
                icon={Headphones}
                title="Order Support"
                description="Assistance with your orders and delivery."
                href="/track-order"
              />

              <ContactMethod
                icon={FileCheck2}
                title="Laboratory Documentation"
                description="Explore available batch certificates."
                href="/coa"
              />

              {whatsapp && (
                <ContactMethod
                  icon={MessageCircle}
                  title="WhatsApp Support"
                  description="Connect with our support team."
                  href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                  external
                />
              )}
            </div>

            {/* Location */}
            <div className="mt-7 flex items-center gap-3 border-t border-primary/15 pt-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                <MapPin size={22} strokeWidth={1.7} />
              </span>

              <div>
                <h3 className="font-heading text-sm font-semibold text-secondary">
                  {contactLocation ? "Our Location" : "Shipping Coverage"}
                </h3>

                <p className="mt-1 text-sm text-muted">
                  {contactLocation || "United States"}
                </p>
              </div>
            </div>
          </aside>

          {/* Contact Form */}
          <section
            aria-labelledby="contact-form-heading"
            className="order-1 min-w-0 rounded-3xl border border-border bg-white p-5 sm:p-8 lg:order-2 lg:p-10"
          >
            {/* Form Header */}
            <header className="mb-7">
              <h2
                id="contact-form-heading"
                className="font-heading text-2xl font-bold tracking-tight text-secondary sm:text-3xl"
              >
                Send Us a Message.
              </h2>

              <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                Share your inquiry and let us know how we can assist.
              </p>
            </header>

            <form onSubmit={submit} className="space-y-5">
              {/* Name & Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Full Name <span className="text-primary">*</span>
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

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email Address <span className="text-primary">*</span>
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

              {/* Subject */}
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
                  options={subjects.map((subject) => ({
                    value: subject,
                    label: subject,
                  }))}
                  triggerClassName="h-12! rounded-xl! font-medium! text-secondary!"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Your Message <span className="text-primary">*</span>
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
                  className="min-h-[150px] w-full resize-y rounded-xl border border-border bg-white px-4 py-3.5 font-sans text-sm leading-relaxed text-secondary outline-none transition-all duration-300 placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              {/* Submit */}
              <div>
                <button type="submit" className="btn-primary group w-full">
                  Prepare Message
                  <Send
                    size={17}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>

                {notice && (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${hasError ? "border-red-200 bg-red-50 text-red-700" : "border-primary/15 bg-accent-light text-primary-dark"}`}
                  >
                    {hasError ? (
                      <Info size={17} className="shrink-0" />
                    ) : (
                      <CheckCircle2 size={17} className="shrink-0" />
                    )}

                    {notice}
                  </div>
                )}

                <p className="mt-3 text-center font-sans text-xs text-muted">
                  Opens your email application to complete your inquiry.
                </p>
              </div>
            </form>
          </section>
        </div>

        {/* Location Map */}
        <section
          aria-labelledby="location-heading"
          className="mx-auto mt-8 max-w-7xl overflow-hidden rounded-3xl border border-border bg-white"
        >
          {/* Map Header */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-4 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <MapPin size={24} strokeWidth={1.7} />
              </span>

              <div>
                <h2
                  id="location-heading"
                  className="font-heading text-lg font-semibold tracking-tight text-secondary sm:text-xl"
                >
                  {contactLocation ? "Our Location" : "Regional Map"}
                </h2>

                <p className="mt-1 text-xs text-muted sm:text-sm">
                  {contactLocation ||
                    "Los Angeles, California — illustrative location"}
                </p>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapLocation)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/15 bg-accent-light px-4 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-accent sm:text-sm"
            >
              Open in Maps
              <ArrowUpRight
                size={16}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </header>

          {/* Google Map */}
          <div className="relative h-[280px] w-full overflow-hidden bg-accent-light sm:h-[350px] lg:h-[400px]">
            <iframe
              title={`Location map for ${mapLocation}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(mapLocation)}&t=&z=11&ie=UTF8&iwloc=&output=embed`}
              className="block size-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </section>
      </section>
    </main>
  );
}
