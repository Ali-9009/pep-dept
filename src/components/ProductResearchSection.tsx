"use client";

import { useId, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { Product } from "@/data/products";
import {
  ArrowUpRight,
  FileCheck2,
  FileText,
  FlaskConical,
  Package,
  Plus,
  Minus,
  ShieldCheck,
  Fingerprint,
  CalendarDays,
  Microscope,
  Beaker,
  BookOpen,
} from "lucide-react";

interface SpecificationRow { label: string; value: string }
interface CertificateDisplay { id: string | number; lot: string; date: string; purity: string; laboratory: string; url: string; isFallback: boolean }

const tabs = [
  {
    id: "record",
    label: "Product Record",
    icon: FlaskConical,
  },
  {
    id: "storage",
    label: "Storage & Handling",
    icon: Package,
  },
  {
    id: "documentation",
    label: "Documentation",
    icon: FileCheck2,
  },
];

/* ==========================================
   SPECIFICATION ITEM
========================================== */

function DetailRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="research-spec-item group relative min-w-0 overflow-hidden rounded-xl border border-primary/10 bg-white p-3.5 transition-all duration-300 hover:border-primary/30 hover:bg-accent-light sm:p-4">
      <dt className="text-[10px] leading-relaxed font-semibold tracking-wide text-muted uppercase">
        {label}
      </dt>

      <dd className="mt-2 text-xs leading-relaxed font-semibold wrap-break-word text-dark sm:text-sm">
        {value ?? "Not provided"}
      </dd>

      <span
        aria-hidden="true"
        className="absolute inset-y-3 left-0 w-[2px] origin-center scale-y-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-y-100"
      />
    </div>
  );
}

/* ==========================================
   ACCORDION
========================================== */

function Accordion({ title, icon: Icon, children }: { title: string; icon: LucideIcon; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const contentId = useId();

  return (
    <article
      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
        open
          ? "border-primary/30 bg-accent-light"
          : "border-primary/10 bg-white hover:border-primary/30"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((previous) => !previous)}
        className="group flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5"
      >
        <span className="flex min-w-0 items-center gap-3">
          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
              open
                ? "border-primary/20 bg-primary/15 text-primary-dark"
                : "border-primary/10 bg-accent-light text-primary-dark"
            }`}
          >
            <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
          </span>

          <span className="font-heading text-[13px] font-semibold text-dark sm:text-sm">
            {title}
          </span>
        </span>

        <span
          className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            open
              ? "rotate-180 bg-primary-dark text-white"
              : "bg-primary/10 text-primary-dark group-hover:bg-primary/20"
          }`}
        >
          {open ? <Minus size={15} /> : <Plus size={15} />}
        </span>
      </button>

      <div
        id={contentId}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-primary/10 px-5 py-5 text-xs leading-[1.9] text-muted sm:text-[13px]">
            {children}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ==========================================
   PANEL HEADER
========================================== */

function PanelHeading({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return (
    <header className="mb-6 flex items-start gap-3.5">
      <span className="research-panel-icon flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-linear-to-br from-white to-primary/15 text-primary-dark sm:size-14">
        <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <h3 className="font-heading text-xl font-semibold tracking-tight text-dark sm:text-2xl">
          {title}
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
          {description}
        </p>
      </div>
    </header>
  );
}

/* ==========================================
   TAB CONTENT
========================================== */

function TabContent({ activeTab, product, specificationRows }: { activeTab: string; product: Product; specificationRows: SpecificationRow[] }) {
  const specifications = Object.fromEntries(
    specificationRows.map((row) => [row.label.toLowerCase(), row.value])
  );

  /* Product Record */

  if (activeTab === "record") {
    return (
      <>
        <PanelHeading
          icon={FlaskConical}
          title="Product Record"
          description={`Technical information and specifications for ${product.name}.`}
        />

        <dl className="grid grid-cols-2 gap-2.5 sm:gap-3">
          <DetailRow label="Product" value={product.name} />

          <DetailRow
            label="Category"
            value={product.category || "Research Compound"}
          />

          {specificationRows.map((row) => (
            <DetailRow key={row.label} label={row.label} value={row.value} />
          ))}
        </dl>
      </>
    );
  }

  /* Storage & Handling */

  if (activeTab === "storage") {
    return (
      <>
        <PanelHeading
          icon={Package}
          title="Storage & Handling"
          description={`Handling information for ${product.name}. Follow product-specific documentation when available.`}
        />

        <dl className="grid grid-cols-2 gap-2.5 sm:gap-3">
          <DetailRow label="Form" value={specifications.form} />

          <DetailRow label="Container" value={specifications.container} />

          <DetailRow
            label="Intended Use"
            value={specifications["intended use"]}
          />

          <DetailRow
            label="Storage"
            value={
              product.specifications?.storage ||
              product.storage ||
              "Refer to product documentation"
            }
          />
        </dl>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-primary/10 bg-primary/5 p-4">
          <ShieldCheck
            size={20}
            strokeWidth={1.6}
            className="mt-0.5 shrink-0 text-primary-dark"
          />

          <p className="text-xs leading-relaxed text-muted">
            Always refer to the supplied product documentation for specific
            storage and handling requirements.
          </p>
        </div>
      </>
    );
  }

  /* Documentation */

  const batch =
    product.specifications?.batch || product.batch || "Not provided";

  const lot = product.specifications?.lot || product.lot || "Not provided";

  const laboratory =
    product.specifications?.laboratory || product.laboratory || "Not provided";

  const method =
    product.specifications?.method || product.method || "Not provided";

  return (
    <>
      <PanelHeading
        icon={FileCheck2}
        title="Documentation"
        description={`Available analytical information for ${product.name}.`}
      />

      <dl className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <DetailRow label="Batch" value={batch} />
        <DetailRow label="Lot" value={lot} />
        <DetailRow label="Method" value={method} />
        <DetailRow label="Laboratory" value={laboratory} />
      </dl>

      <div className="mt-5 flex items-start gap-3 rounded-xl border border-primary/10 bg-primary/5 p-4">
        <FileCheck2
          size={19}
          strokeWidth={1.6}
          className="mt-0.5 shrink-0 text-primary-dark"
        />

        <p className="text-xs leading-relaxed text-muted">
          Refer to the certificate archive for available analytical
          documentation. Missing values are not verified results.
        </p>
      </div>
    </>
  );
}

/* ==========================================
   CERTIFICATE INFORMATION
========================================== */

function CertificateDetail({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-start gap-2.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary-dark">
        <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <dt className="text-[10px] font-medium text-muted">{label}</dt>

        <dd className="mt-1 text-xs font-semibold wrap-break-word text-dark">
          {value}
        </dd>
      </div>
    </div>
  );
}

/* ==========================================
   CERTIFICATE CARD
========================================== */

function CertificateCard({ certificate, index }: { certificate: CertificateDisplay; index: number }) {
  return (
    <article className="research-certificate-card group relative isolate overflow-hidden rounded-2xl border border-primary/15 bg-white p-4 sm:p-5">
      {/* Top Accent */}

      <span
        aria-hidden="true"
        className="absolute inset-x-6 top-0 h-[2px] rounded-full bg-linear-to-r from-transparent via-primary/70 to-transparent"
      />

      {/* Certificate Header */}

      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {/* Document Illustration */}

          <span
            aria-hidden="true"
            className="research-document-icon relative flex h-16 w-12 shrink-0 flex-col items-center justify-center gap-1.5 rounded-lg border border-primary/20 bg-linear-to-br from-white to-accent shadow-sm sm:h-[72px] sm:w-[54px]"
          >
            <FileCheck2
              size={25}
              strokeWidth={1.4}
              className="text-primary-dark"
            />

            <span className="h-px w-6 bg-primary/30" />
            <span className="h-px w-4 bg-primary/20" />

            <span className="absolute -right-1 -bottom-1 rounded-md border border-white bg-primary-dark px-1.5 py-1 text-[8px] font-bold text-white">
              PDF
            </span>
          </span>

          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-widest text-primary-dark uppercase">
              {certificate.isFallback
                ? "Reference Document"
                : `Certificate ${String(index + 1).padStart(2, "0")}`}
            </p>

            <h3 className="font-heading mt-1.5 text-base leading-tight font-semibold wrap-break-word text-dark sm:text-lg">
              {certificate.lot}
            </h3>

            <p className="mt-1.5 text-[11px] text-muted">
              Certificate of Analysis
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-primary/15 bg-primary/5 px-2.5 py-1 text-[9px] font-semibold text-primary-dark">
          PDF
        </span>
      </header>

      {/* Analytical Information */}

      <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 rounded-xl border border-primary/10 bg-accent-light/60 p-3.5">
        <CertificateDetail
          icon={Fingerprint}
          label="Lot / Batch"
          value={certificate.lot}
        />

        <CertificateDetail
          icon={CalendarDays}
          label="Analysis Date"
          value={certificate.date}
        />

        <CertificateDetail
          icon={Beaker}
          label="Purity"
          value={certificate.purity}
        />

        <CertificateDetail
          icon={Microscope}
          label="Laboratory"
          value={certificate.laboratory}
        />
      </dl>

      {/* Certificate Action */}

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-1.5 text-[10px] font-medium text-muted sm:text-[11px]">
          <FileText
            size={14}
            strokeWidth={1.6}
            className="shrink-0 text-primary-dark"
          />
          PDF Document
        </span>

        <a
          href={certificate.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View certificate: ${certificate.lot} (opens in a new tab)`}
          className="btn-primary h-9 gap-2 px-4 text-[11px] sm:h-10 sm:px-5"
        >
          View Certificate
          <ArrowUpRight size={14} strokeWidth={1.8} />
        </a>
      </div>

      {certificate.isFallback && (
        <p className="mt-3 text-[10px] leading-relaxed text-muted">
          Reference file. Product and batch association has not been established
          by this record.
        </p>
      )}
    </article>
  );
}

/* ==========================================
   CERTIFICATE ARCHIVE
========================================== */

function CertificateArchive({ product, certificatePdf }: { product: Product; certificatePdf?: string }) {
  const archiveId = useId();

  const certificateUrl = product.coa || certificatePdf;

  const providedCertificates = Array.isArray(product.certificates)
    ? product.certificates
        .filter((certificate) => certificate?.url || certificate?.href)
        .map((certificate, index) => ({
          id: certificate.id ?? index,
          lot: certificate.lot || "Not specified",
          date: certificate.date || "Not provided",
          purity:
            certificate.purity != null
              ? String(certificate.purity)
              : "Not provided",
          laboratory: certificate.laboratory || "Not provided",
          url: certificate.url || certificate.href || "",
          isFallback: false,
        }))
    : [];

  const certificates = providedCertificates.length
    ? providedCertificates
    : certificateUrl
      ? [
          {
            id: "default",
            lot:
              product.specifications?.lot ||
              product.lot ||
              "Product Certificate",
            date: "Not provided",
            purity: "Not provided",
            laboratory:
              product.specifications?.laboratory ||
              product.laboratory ||
              "Not provided",
            url: certificateUrl,
            isFallback: !product.coa,
          },
        ]
      : [];

  return (
    <section
      aria-labelledby={archiveId}
      className="relative isolate min-w-0 overflow-hidden rounded-[26px] border border-primary/15 bg-linear-to-br from-white via-white to-accent-light"
    >
      {/* Archive Header */}

      <header className="relative overflow-hidden border-b border-primary/10 bg-linear-to-br from-white to-primary/5 p-5 sm:p-7">
        {/* Decorative Rings */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full border border-primary/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 size-48 rounded-full border border-primary/10"
        />

        <div className="relative">
          <p className="text-[10px] font-semibold tracking-[0.15em] text-primary-dark uppercase">
            Certificate Archive
          </p>

          <h2
            id={archiveId}
            className="font-heading mt-2 text-[clamp(1.5rem,3vw,2rem)] leading-tight font-semibold tracking-[-0.04em] text-dark"
          >
            Certificates of Analysis
          </h2>

          <p className="mt-2 text-sm text-muted">{product.name}</p>
        </div>
      </header>

      {/* Certificates */}

      <div className="space-y-3 p-4 sm:space-y-4 sm:p-5">
        {certificates.length > 0 ? (
          certificates.map((certificate, index) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              index={index}
            />
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-primary/25 bg-white px-5 py-12 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-primary/15 bg-accent-light text-primary-dark">
              <FileText size={26} strokeWidth={1.4} />
            </span>

            <h3 className="font-heading mt-4 text-base font-semibold text-dark">
              No Documents Available
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-muted">
              No certificate files are currently provided for this product.
            </p>
          </div>
        )}
      </div>

      {/* Archive Footer */}

      <footer className="flex items-start gap-3 border-t border-primary/10 bg-white/70 px-5 py-4 sm:px-6">
        <ShieldCheck
          size={20}
          strokeWidth={1.6}
          className="mt-0.5 shrink-0 text-primary-dark"
        />

        <p className="text-[11px] leading-relaxed text-muted sm:text-xs">
          Review each certificate for its specific analytical information.
          Missing values are not presented as verified results.
        </p>
      </footer>
    </section>
  );
}

/* ==========================================
   MAIN RESEARCH SECTION
========================================== */

export default function ProductResearchSection({
  product,
  specificationRows = [],
  certificatePdf,
}: { product: Product; specificationRows?: SpecificationRow[]; certificatePdf?: string }) {
  const [activeTab, setActiveTab] = useState("record");
  const researchId = useId();

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;

      case "ArrowLeft":
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;

      case "Home":
        nextIndex = 0;
        break;

      case "End":
        nextIndex = tabs.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();

    const nextTab = tabs[nextIndex];

    setActiveTab(nextTab.id);

    document.getElementById(`${researchId}-tab-${nextTab.id}`)?.focus();
  };

  return (
    <section
      aria-label={`${product.name} research and documentation`}
      className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-7"
    >
      {/* =====================================
          LEFT — PRODUCT INFORMATION
      ===================================== */}

      <div className="min-w-0">
        {/* Premium Tab Navigation */}

        <div
          role="tablist"
          aria-label="Product information"
          className="grid grid-cols-3 gap-1.5 rounded-2xl border border-primary/10 bg-accent-light p-1.5 sm:gap-2 sm:p-2"
        >
          {tabs.map(({ id, label, icon: Icon }, index) => {
            const selected = activeTab === id;

            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`${researchId}-tab-${id}`}
                aria-selected={selected}
                aria-controls={`${researchId}-panel-${id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`research-navigation-tab group relative flex min-w-0 md:flex-row flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border px-1.5 py-3.5 text-center transition-all duration-300 sm:px-3 sm:py-4 ${
                  selected
                    ? "border-primary/25 bg-white shadow-[0_4px_14px_rgba(45,183,176,0.12)]"
                    : "border-transparent bg-transparent hover:bg-white/70"
                }`}
              >
                {/* Icon */}

                <span
                  className={`flex size-9 items-center justify-center rounded-xl transition-all duration-300 sm:size-10 ${
                    selected
                      ? "bg-primary-dark text-white shadow-[0_4px_10px_rgba(16,108,106,0.15)]"
                      : "bg-primary/10 text-primary-dark group-hover:bg-primary/15"
                  }`}
                >
                  <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                </span>

                {/* Label */}

                <span
                  className={`text-[10px] leading-tight font-semibold sm:text-xs ${
                    selected ? "text-dark" : "text-muted"
                  }`}
                >
                  {label}
                </span>

                {/* Active Indicator */}

                <span
                  aria-hidden="true"
                  className={`absolute inset-x-5 bottom-0 h-[2px] rounded-full bg-primary transition-all duration-300 ${
                    selected ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}

        <div className="mt-4 min-w-0 rounded-[24px] border border-primary/15 bg-linear-to-br from-white to-accent-light/70 p-4 sm:p-6">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              id={`${researchId}-panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`${researchId}-tab-${tab.id}`}
              tabIndex={0}
              hidden={activeTab !== tab.id}
            >
              {activeTab === tab.id && (
                <div key={activeTab} className="research-panel-enter">
                  <TabContent
                    activeTab={activeTab}
                    product={product}
                    specificationRows={specificationRows}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* =====================================
            RESEARCH ACCORDIONS
        ===================================== */}

        <div className="mt-5 space-y-2.5">
          <Accordion title="Research Summary" icon={BookOpen}>
            <p>
              {product.description ||
                `${product.name} is provided for appropriate scientific and laboratory research.`}
            </p>
          </Accordion>

          <Accordion title="Handling & Reconstitution" icon={Beaker}>
            <p>
              Follow the handling instructions supplied with the product, where
              available.
            </p>

            <p className="mt-3">
              No product-specific reconstitution procedure has been provided in
              this section.
            </p>
          </Accordion>

          <Accordion title="Research Use & Safety" icon={ShieldCheck}>
            <p>
              This product is intended exclusively for appropriate laboratory
              and in-vitro research.
            </p>

            <p className="mt-3">
              Not intended for human consumption, clinical administration,
              veterinary use, or diagnostic or therapeutic purposes.
            </p>
          </Accordion>
        </div>
      </div>

      {/* =====================================
          RIGHT — CERTIFICATE ARCHIVE
      ===================================== */}

      <CertificateArchive product={product} certificatePdf={certificatePdf} />
    </section>
  );
}
