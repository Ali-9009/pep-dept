"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  MapPin,
  Package,
  Pencil,
  Plus,
  Trash2,
  UserRound,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { coaRecords } from "@/data/coa-records";
import type { AccountUser } from "@/lib/local-account";

/* ==========================================
   TYPES
========================================== */

interface AccountOrderItem {
  slug?: string;
  productSlug?: string;
  variantId?: string;
  variant_id?: string;
  name: string;
}

interface AccountOrder {
  id: string;
  order_number: string;
  status: string;
  total: number;
  items: AccountOrderItem[];
}

interface AccountAddress {
  id: string;
  label: string;
  full_name: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postal_code: string;
}

interface AccountData {
  user: AccountUser | null;
  orders: AccountOrder[];
  addresses: AccountAddress[];
}

type Reload = () => Promise<void>;

/* ==========================================
   NAVIGATION
========================================== */

const nav = [
  { slug: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { slug: "orders", label: "Orders", icon: Package },
  { slug: "downloads", label: "Downloads & COAs", icon: Download },
  { slug: "addresses", label: "Addresses", icon: MapPin },
  { slug: "details", label: "Account details", icon: UserRound },
  { slug: "password", label: "Password", icon: LockKeyhole },
  { slug: "payment-methods", label: "Payment methods", icon: CreditCard },
];

/* ==========================================
   SHARED STYLES
========================================== */

const inputClass =
  "h-[52px] w-full min-w-0 rounded-[14px] border border-[#E6DDCD] bg-[#FCFAF6] px-4 font-sans text-base font-medium text-[#29251F] outline-none transition-all duration-300 placeholder:text-[#928777] hover:border-[#D6C3A3] focus:border-[#BE995E] focus:bg-white focus:ring-4 focus:ring-[#D9B77F]/15 sm:text-[15px]";

const cardClass =
  "min-w-0 rounded-[24px] border border-[#E9E0D1] bg-[#FFFEFB] shadow-[0_4px_22px_rgba(103,76,34,0.035)] sm:rounded-[30px]";

const goldText =
  "bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent";

const primaryButton =
  "btn-primary h-[52px] gap-2 px-6 font-sans text-[15px] whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50";

const secondaryButton =
  "inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-[#E0D1B7] bg-white px-5 font-sans text-sm font-semibold whitespace-nowrap text-[#57452C] transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F8F1E5]";

const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(n) || 0);

const emptyAddress = {
  label: "Shipping",
  full_name: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  postal_code: "",
};

/* ==========================================
   API
========================================== */

async function api(
  action: string,
  data: object
): Promise<Record<string, unknown>> {
  const res = await fetch(`/api/account/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = (await res.json()) as Record<string, unknown>;

  if (!res.ok) {
    throw new Error(String(json.error || "Request failed."));
  }

  return json;
}

/* ==========================================
   INPUT FIELD
========================================== */

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = true,
  minLength,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  minLength?: number;
  autoComplete?: string;
  placeholder?: string;
}) {
  const [visible, setVisible] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="min-w-0">
      <label
        htmlFor={name}
        className="mb-2 block font-sans text-[14px] font-semibold text-[#352B1D]"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && visible ? "text" : type}
          value={value}
          onChange={onChange}
          required={required}
          minLength={minLength}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className={`${inputClass} ${isPassword ? "pr-12" : ""}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((previous) => !previous)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-[#89785F] transition-colors duration-300 hover:bg-[#F1E7D6] hover:text-[#352B1D]"
          >
            {visible ? (
              <EyeOff size={18} strokeWidth={1.7} />
            ) : (
              <Eye size={18} strokeWidth={1.7} />
            )}
          </button>
        )}
      </div>
    </div>
  );
}

/* ==========================================
   SUBMIT BUTTON
========================================== */

function Button({
  children,
  busy = false,
  className = "",
}: {
  children: ReactNode;
  busy?: boolean;
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={busy}
      aria-busy={busy}
      className={`${primaryButton} ${className}`}
    >
      {busy && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-[#493318]/25 border-t-[#493318] motion-reduce:animate-none"
        />
      )}

      {busy ? "Please wait..." : children}
    </button>
  );
}

/* ==========================================
   FEEDBACK MESSAGE
========================================== */

function Notice({
  children,
  error = false,
}: {
  children: ReactNode;
  error?: boolean;
}) {
  if (!children) return null;

  return (
    <p
      role={error ? "alert" : "status"}
      className={`mt-4 rounded-[14px] border px-4 py-3 font-sans text-sm leading-relaxed font-medium ${
        error
          ? "border-[#EBCAC4] bg-[#FFF5F3] text-[#A13D32]"
          : "border-[#E6D5B8] bg-[#FAF3E6] text-[#705027]"
      }`}
    >
      {children}
    </p>
  );
}

/* ==========================================
   ACCOUNT PANEL
========================================== */

function Panel({
  title,
  subtitle,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className={`${cardClass} p-5 sm:p-7 lg:p-8`}>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#EDE5D8] pb-5">
        <div className="min-w-0">
          <h2 className="font-heading text-[23px] leading-tight font-bold tracking-[-0.045em] text-[#211D18] sm:text-[28px]">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-2 font-sans text-sm leading-relaxed font-medium text-[#746B5E]">
              {subtitle}
            </p>
          )}
        </div>

        {action}
      </header>

      {children}
    </section>
  );
}

/* ==========================================
   EMPTY STATE
========================================== */

function Empty({
  icon: Icon,
  title,
  description,
  href,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="relative isolate flex flex-col items-center overflow-hidden rounded-[20px] border border-dashed border-[#E4D5BC] bg-[#FCF9F3] px-5 py-10 text-center sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,#F1E1C6_0%,transparent_65%)] opacity-60"
      />

      <div className="relative mb-6">
        <span className="absolute inset-0 -rotate-[14deg] rounded-[22px] border border-[#E1CBA5] bg-[#F3E5CD]" />

        <span className="relative flex size-[72px] items-center justify-center rounded-[22px] border border-white bg-white/85 text-[#916B36] shadow-[0_8px_20px_rgba(110,75,22,0.09)] backdrop-blur-md">
          <Icon size={31} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>

      <h3 className="font-heading text-[21px] font-bold tracking-[-0.04em] text-[#29251F]">
        {title}
      </h3>

      <p className="mt-2 max-w-sm font-sans text-sm leading-relaxed text-[#746B5E]">
        {description}
      </p>

      {href && (
        <Link
          href={href}
          className={`${primaryButton} group mt-6 h-11! text-sm! hover:-translate-y-0.5`}
        >
          {action}

          <ArrowUpRight
            size={17}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:rotate-12"
          />
        </Link>
      )}
    </div>
  );
}

/* ==========================================
   AUTHENTICATION
========================================== */

function AuthForms({
  section,
  onSuccess,
}: {
  section: string;
  onSuccess: () => void;
}) {
  const [mode, setMode] = useState<"login" | "register">("login");

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });

  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const registering = mode === "register";

  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

  const switchMode = (nextMode: "login" | "register") => {
    setMode(nextMode);
    setError("");
    setMessage("");
  };

  async function submit(
    e: FormEvent<HTMLFormElement>,
    action: string
  ) {
    e.preventDefault();

    setBusy(true);
    setMessage("");
    setError("");

    try {
      const result = await api(action, form);

      if (action === "forgot") {
        setMessage(String(result.message));
      } else {
        onSuccess();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  /* Forgot Password */

  if (section === "lost-password") {
    return (
      <div className="mx-auto max-w-[490px] py-6 sm:py-12">
        <section className={`${cardClass} p-6 sm:p-10`}>
          <header className="mb-7 text-center">
            <span className="mx-auto flex size-16 items-center justify-center rounded-[22px] border border-[#E6D4B4] bg-linear-to-br from-[#FAF3E6] to-[#F1DFC0] text-[#896531]">
              <LockKeyhole size={28} strokeWidth={1.5} />
            </span>

            <h1 className="mt-6 font-heading text-[32px] leading-tight font-bold tracking-[-0.05em] text-[#211D18] sm:text-[38px]">
              Forgot <span className={goldText}>Password?</span>
            </h1>

            <p className="mx-auto mt-3 max-w-xs font-sans text-[15px] leading-relaxed text-[#746B5E]">
              Enter your account email to request a password reset.
            </p>
          </header>

          <form onSubmit={(e) => submit(e, "forgot")} className="space-y-5">
            <Field
              label="Email address"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={change}
              autoComplete="email"
            />

            <Button busy={busy} className="w-full">
              Request Password Reset
            </Button>
          </form>

          <Notice>{message}</Notice>
          <Notice error>{error}</Notice>

          {process.env.NODE_ENV === "development" && (
            <p className="mt-4 text-center text-xs leading-relaxed text-[#746B5E]">
              Development mode: reset links are printed in the server terminal.
            </p>
          )}

          <div className="mt-6 border-t border-[#E9DFCE] pt-5 text-center">
            <Link
              href="/account"
              className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#805D2D] transition-colors hover:text-[#211D18]"
            >
              <ArrowLeft
                size={16}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />

              Back to Sign In
            </Link>
          </div>
        </section>
      </div>
    );
  }

  /* Login & Registration */

  return (
    <div className="mx-auto max-w-[1120px]">
      <div className="grid overflow-hidden rounded-[28px] border border-[#E9DFCE] bg-[#FFFEFB] shadow-[0_14px_60px_rgba(108,76,29,0.07)] sm:rounded-[36px] lg:grid-cols-[0.95fr_1.05fr]">
        {/* Brand Photography */}

        <section
          aria-label="Pep Dept. research account"
          className="relative isolate hidden min-h-[590px] overflow-hidden bg-[#F1E3CF] lg:block"
        >
          <Image
            src="/assets-d/research-gate.png"
            alt="Pep Dept. research compounds"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-linear-to-t from-[#F9F0E1] via-[#F9F0E1]/20 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#F9F0E1] via-[#F9F0E1]/95 to-transparent px-9 pt-28 pb-9 xl:px-11 xl:pb-11">
            <h2 className="font-heading text-[clamp(2rem,3vw,2.8rem)] leading-[1.12] font-bold tracking-[-0.055em] text-[#211D18]">
              Your Research.
              <span className="block text-[#896531]">
                All in One Place.
              </span>
            </h2>

            <ul className="mt-6 space-y-3">
              {[
                "Manage your orders",
                "Access batch documentation",
                "Save shipping addresses",
              ].map((label) => (
                <li
                  key={label}
                  className="flex items-center gap-3 font-sans text-[15px] font-medium text-[#514638]"
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[#D8BC8C] bg-white/70 text-[#896531]">
                    <Check size={13} strokeWidth={2.4} />
                  </span>

                  {label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Authentication Form */}

        <section className="relative flex min-w-0 flex-col justify-center px-5 py-7 sm:px-10 sm:py-10 lg:px-12 xl:px-16">
          <div className="mx-auto w-full max-w-[440px]">
            {/* Sliding Navigation */}

            <div className="relative isolate grid grid-cols-2 rounded-full border border-[#E9DFCE] bg-[#F7F3EB] p-1.5">
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] rounded-full border border-[#E7D9C1] bg-white shadow-[0_2px_8px_rgba(137,100,42,0.10)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  registering ? "translate-x-full" : "translate-x-0"
                }`}
              />

              {(["login", "register"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={busy}
                  aria-pressed={mode === item}
                  onClick={() => switchMode(item)}
                  className={`relative z-10 flex h-11 items-center justify-center rounded-full font-sans text-[13px] font-bold whitespace-nowrap transition-colors duration-300 sm:text-[14px] ${
                    mode === item
                      ? "text-[#352B1D]"
                      : "text-[#796C58] hover:text-[#352B1D]"
                  }`}
                >
                  {item === "login" ? "Sign In" : "Create Account"}
                </button>
              ))}
            </div>

            {/* Heading */}

            <header className="mt-8 mb-7">
              <h1 className="font-heading text-[clamp(2rem,3.5vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.055em] text-[#211D18]">
                {registering ? (
                  <>
                    Create an <span className={goldText}>Account.</span>
                  </>
                ) : (
                  <>
                    Welcome <span className={goldText}>Back.</span>
                  </>
                )}
              </h1>

              <p className="mt-3 font-sans text-[15px] leading-relaxed font-medium text-[#746B5E]">
                {registering
                  ? "Join Pep Dept. to manage your orders and documents."
                  : "Sign in to access your Pep Dept. account."}
              </p>
            </header>

            {/* Form */}

            <form
              onSubmit={(e) => submit(e, mode)}
              className="space-y-5"
            >
              {registering && (
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <Field
                    label="First name"
                    name="first_name"
                    value={form.first_name}
                    onChange={change}
                    autoComplete="given-name"
                  />

                  <Field
                    label="Last name"
                    name="last_name"
                    value={form.last_name}
                    onChange={change}
                    autoComplete="family-name"
                  />
                </div>
              )}

              <Field
                label="Email address"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={change}
                autoComplete="email"
              />

              <div>
                <Field
                  label="Password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  minLength={registering ? 8 : undefined}
                  value={form.password}
                  onChange={change}
                  autoComplete={
                    registering ? "new-password" : "current-password"
                  }
                />

                {registering ? (
                  <p className="mt-2 font-sans text-xs text-[#746B5E]">
                    Minimum 8 characters.
                  </p>
                ) : (
                  <div className="mt-3 flex justify-end">
                    <Link
                      href="/account/lost-password"
                      className="font-sans text-[13px] font-semibold text-[#805D2D] underline-offset-4 transition-colors hover:text-[#211D18] hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                )}
              </div>

              <Button busy={busy} className="group h-[54px]! w-full">
                {registering ? "Create Account" : "Sign In"}

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.9}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Button>
            </form>

            <Notice error>{error}</Notice>

            <div className="mt-7 border-t border-[#EDE5D8] pt-5 text-center">
              <p className="font-sans text-sm text-[#746B5E]">
                {registering
                  ? "Already have an account?"
                  : "New to Pep Dept.?"}{" "}

                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    switchMode(registering ? "login" : "register")
                  }
                  className="font-bold text-[#805D2D] underline-offset-4 transition-colors hover:text-[#211D18] hover:underline"
                >
                  {registering ? "Sign In" : "Create Account"}
                </button>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ==========================================
   ORDER STATUS
========================================== */

function OrderStatus({ status }: { status: string }) {
  const normalized = status.toLowerCase();

  const colors = ["completed", "delivered"].includes(normalized)
    ? "border-[#CDE4D4] bg-[#EFF8F1] text-[#326446]"
    : ["cancelled", "canceled", "failed", "refunded"].includes(normalized)
      ? "border-[#EBCAC4] bg-[#FFF3F0] text-[#A13D32]"
      : "border-[#E8D6B5] bg-[#FBF2E1] text-[#805D2D]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-sans text-[11px] font-semibold capitalize sm:text-xs ${colors}`}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-current" />

      {status.replaceAll("_", " ").replaceAll("-", " ")}
    </span>
  );
}

/* ==========================================
   ORDERS
========================================== */

function Orders({
  orders,
  recent = false,
}: {
  orders: AccountOrder[];
  recent?: boolean;
}) {
  return (
    <Panel
      title={recent ? "Recent Orders" : "Your Orders"}
      subtitle={
        recent
          ? "Your latest order activity."
          : "View your order history and current status."
      }
      action={
        recent && orders.length > 0 ? (
          <Link
            href="/account/orders"
            className="group inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[#805D2D] transition-colors hover:text-[#211D18]"
          >
            View all

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        ) : undefined
      }
    >
      {orders.length ? (
        <div className="divide-y divide-[#EDE5D8]">
          {orders.map((order) => (
            <article
              key={order.id}
              className="group flex items-center gap-3 py-4 first:pt-0 last:pb-0 sm:gap-5 sm:py-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[15px] border border-[#E9DFCE] bg-[#F9F5ED] text-[#946F39] transition-all duration-300 group-hover:border-[#D9B77F] group-hover:bg-[#F3E5CC] sm:size-14 sm:rounded-[18px]">
                <Package size={23} strokeWidth={1.6} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate font-heading text-[15px] font-bold tracking-[-0.025em] text-[#29251F] sm:text-[17px]">
                  {order.order_number}
                </p>

                <p className="mt-1 truncate font-sans text-[13px] text-[#746B5E]">
                  {order.items?.map((item) => item.name).join(", ") ||
                    "Order details"}
                </p>

                <div className="mt-2 sm:hidden">
                  <OrderStatus status={order.status} />
                </div>
              </div>

              <div className="hidden sm:block">
                <OrderStatus status={order.status} />
              </div>

              <strong className="shrink-0 text-right font-heading text-[16px] font-bold tracking-[-0.035em] text-[#352B1D] tabular-nums sm:min-w-24 sm:text-[19px]">
                {money(order.total)}
              </strong>
            </article>
          ))}
        </div>
      ) : (
        <Empty
          icon={Package}
          title="No orders yet"
          description="Your order history will appear here once you place your first order."
          href="/shop"
          action="Browse Compounds"
        />
      )}
    </Panel>
  );
}

/* ==========================================
   COA DOCUMENT MATCHING
========================================== */

function getDocuments(orders: AccountOrder[]) {
  const docs: {
    key: string;
    name: string;
    lot: string;
    url: string;
  }[] = [];

  const seen = new Set<string>();

  for (const order of orders) {
    for (const item of order.items || []) {
      const slug = item.slug || item.productSlug;
      const variantId = item.variantId || item.variant_id;

      const record =
        coaRecords[`${slug}:${variantId}`] ||
        (variantId ? coaRecords[variantId] : undefined);

      if (!record?.pdfUrl || record.demo || !slug || !variantId) {
        continue;
      }

      const key = `${slug}:${variantId}:${record.lot || ""}`;

      if (seen.has(key)) continue;

      seen.add(key);

      docs.push({
        key,
        name: item.name,
        lot: record.lot,
        url: record.pdfUrl,
      });
    }
  }

  return docs;
}

/* ==========================================
   DOWNLOADS & COAS
========================================== */

function Downloads({ orders }: { orders: AccountOrder[] }) {
  const docs = getDocuments(orders);

  return (
    <Panel
      title="Downloads & COAs"
      subtitle="Certificates of Analysis associated with your orders."
    >
      {docs.length ? (
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {docs.map((doc) => (
            <a
              key={doc.key}
              target="_blank"
              rel="noopener noreferrer"
              href={doc.url}
              className="group flex min-w-0 items-center gap-3 rounded-[20px] border border-[#E9DFCE] bg-[#FCFAF6] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CFB17E] hover:bg-[#FAF3E7] hover:shadow-[0_6px_16px_rgba(127,89,29,0.07)] sm:p-5"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-[15px] border border-[#E6D8C0] bg-white text-[#896531]">
                <FileCheck2 size={23} strokeWidth={1.6} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate font-heading text-[15px] font-bold tracking-tight text-[#29251F]">
                  {doc.name}
                </span>

                <span className="mt-1 block truncate font-sans text-xs text-[#746B5E]">
                  {doc.lot ? `Lot ${doc.lot}` : "Certificate of Analysis"}
                </span>
              </span>

              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F1E6D2] text-[#805D2D] transition-all duration-300 group-hover:bg-[#E2C28E] group-hover:text-[#352B1D]">
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:rotate-12"
                />
              </span>
            </a>
          ))}
        </div>
      ) : (
        <Empty
          icon={FileCheck2}
          title="No documents available"
          description="Verified certificates for your orders will appear here when available."
          href="/coa"
          action="Browse COA Library"
        />
      )}
    </Panel>
  );
}

/* ==========================================
   SAVED ADDRESSES
========================================== */

function Addresses({
  addresses,
  reload,
}: {
  addresses: AccountAddress[];
  reload: Reload;
}) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(emptyAddress);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

  const edit = (row: AccountAddress | null) => {
    setForm(row ? { ...emptyAddress, ...row } : emptyAddress);
    setEditing(true);
    setError("");
  };

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setBusy(true);
    setError("");

    try {
      await api("address-save", form);

      setEditing(false);

      await reload();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Remove this address?")) return;

    try {
      await api("address-delete", { id });

      await reload();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  return (
    <Panel
      title={editing ? "Address Details" : "Saved Addresses"}
      subtitle="Manage your US shipping addresses."
      action={
        !editing && (
          <button
            type="button"
            onClick={() => edit(null)}
            className={`${primaryButton} h-11! px-5! text-sm!`}
          >
            <Plus size={18} strokeWidth={2} />
            Add Address
          </button>
        )
      }
    >
      {editing ? (
        <form onSubmit={save} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Address label"
              name="label"
              value={form.label}
              onChange={change}
            />

            <Field
              label="Full name"
              name="full_name"
              value={form.full_name}
              onChange={change}
              autoComplete="name"
            />
          </div>

          <Field
            label="Address line 1"
            name="address1"
            value={form.address1}
            onChange={change}
            autoComplete="address-line1"
          />

          <Field
            label="Address line 2 (optional)"
            name="address2"
            required={false}
            value={form.address2}
            onChange={change}
            autoComplete="address-line2"
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="col-span-2 sm:col-span-1">
              <Field
                label="City"
                name="city"
                value={form.city}
                onChange={change}
                autoComplete="address-level2"
              />
            </div>

            <Field
              label="State"
              name="state"
              value={form.state}
              onChange={change}
              autoComplete="address-level1"
            />

            <Field
              label="ZIP code"
              name="postal_code"
              value={form.postal_code}
              onChange={change}
              autoComplete="postal-code"
            />
          </div>

          <div className="flex items-center gap-3 border-t border-[#EDE5D8] pt-5">
            <Button
              busy={busy}
              className="min-w-0 flex-1 px-3! text-sm! sm:flex-none sm:px-7!"
            >
              Save Address
            </Button>

            <button
              type="button"
              disabled={busy}
              onClick={() => setEditing(false)}
              className={secondaryButton}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : addresses.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((address) => (
            <article
              key={address.id}
              className="group flex min-w-0 flex-col rounded-[22px] border border-[#E8DECD] bg-linear-to-br from-[#FFFDF9] to-[#F9F4EB] p-5 transition-all duration-300 hover:border-[#CFB17E] hover:shadow-[0_6px_20px_rgba(115,83,34,0.06)] sm:p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] border border-[#E6D7BD] bg-white text-[#896531]">
                  <MapPin size={21} strokeWidth={1.7} />
                </span>

                <h3 className="truncate font-heading text-lg font-bold tracking-[-0.035em] text-[#29251F]">
                  {address.label}
                </h3>
              </div>

              <address className="mt-5 flex-1 font-sans text-[15px] leading-7 break-words text-[#655B4D] not-italic">
                <strong className="block font-semibold text-[#352B1D]">
                  {address.full_name}
                </strong>

                {address.address1}

                {address.address2 && (
                  <>
                    <br />
                    {address.address2}
                  </>
                )}

                <br />

                {address.city}, {address.state} {address.postal_code}
              </address>

              <div className="mt-5 flex items-center justify-between border-t border-[#E9DFCE] pt-4">
                <button
                  type="button"
                  onClick={() => edit(address)}
                  className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#805D2D] transition-colors hover:text-[#211D18]"
                >
                  <Pencil size={15} strokeWidth={1.8} />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => remove(address.id)}
                  className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#A34A3C] transition-colors hover:text-[#78291F]"
                >
                  <Trash2 size={16} strokeWidth={1.8} />
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Empty
          icon={MapPin}
          title="No addresses saved"
          description="Add a shipping address to your account for future orders."
        />
      )}

      <Notice error>{error}</Notice>
    </Panel>
  );
}

/* ==========================================
   ACCOUNT DETAILS
========================================== */

function Details({
  user,
  reload,
}: {
  user: AccountUser;
  reload: Reload;
}) {
  const [form, setForm] = useState({ ...user });
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [failed, setFailed] = useState(false);

  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setBusy(true);
    setNotice("");
    setFailed(false);

    try {
      await api("details", form);

      setNotice("Account details saved.");

      await reload();
    } catch (e) {
      setFailed(true);
      setNotice(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel
      title="Account Details"
      subtitle="Keep your personal information up to date."
    >
      <form onSubmit={save} className="space-y-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <Field
            label="First name"
            name="first_name"
            value={form.first_name}
            onChange={change}
            autoComplete="given-name"
          />

          <Field
            label="Last name"
            name="last_name"
            value={form.last_name}
            onChange={change}
            autoComplete="family-name"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={change}
            autoComplete="email"
          />

          <Field
            label="Phone number (optional)"
            name="phone"
            type="tel"
            required={false}
            value={form.phone || ""}
            onChange={change}
            autoComplete="tel"
          />
        </div>

        <div className="border-t border-[#EDE5D8] pt-6">
          <Button busy={busy} className="w-full sm:w-auto">
            Save Changes
          </Button>
        </div>

        <Notice error={failed}>{notice}</Notice>
      </form>
    </Panel>
  );
}

/* ==========================================
   PASSWORD MANAGEMENT
========================================== */

function Password({
  resetToken,
  onSuccess,
}: {
  resetToken?: string;
  onSuccess?: () => void;
}) {
  const [form, setForm] = useState({
    current_password: "",
    password: "",
    confirm: "",
  });

  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [failed, setFailed] = useState(false);

  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (form.password !== form.confirm) {
      setFailed(true);
      setNotice("Passwords do not match.");
      return;
    }

    setBusy(true);
    setNotice("");
    setFailed(false);

    try {
      const res = await api(resetToken ? "reset" : "password", {
        ...form,
        token: resetToken,
      });

      setNotice(String(res.message));

      setForm({
        current_password: "",
        password: "",
        confirm: "",
      });

      if (resetToken && onSuccess) {
        setTimeout(onSuccess, 900);
      }
    } catch (e) {
      setFailed(true);
      setNotice(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel
      title={resetToken ? "Reset Password" : "Change Password"}
      subtitle="Your new password must contain at least eight characters."
    >
      <form onSubmit={submit} className="space-y-5">
        {!resetToken && (
          <Field
            label="Current password"
            name="current_password"
            type="password"
            value={form.current_password}
            onChange={change}
            autoComplete="current-password"
          />
        )}

        <div className={`grid gap-5 ${resetToken ? "" : "sm:grid-cols-2"}`}>
          <Field
            label="New password"
            name="password"
            type="password"
            minLength={8}
            value={form.password}
            onChange={change}
            autoComplete="new-password"
          />

          <Field
            label="Confirm password"
            name="confirm"
            type="password"
            minLength={8}
            value={form.confirm}
            onChange={change}
            autoComplete="new-password"
          />
        </div>

        <div className="border-t border-[#EDE5D8] pt-6">
          <Button busy={busy} className="w-full sm:w-auto">
            <LockKeyhole size={17} strokeWidth={1.8} />
            Update Password
          </Button>
        </div>

        <Notice error={failed}>{notice}</Notice>
      </form>
    </Panel>
  );
}

/* ==========================================
   ACCOUNT SIDEBAR
========================================== */

function AccountSidebar({
  user,
  active,
  logout,
}: {
  user: AccountUser;
  active: (typeof nav)[number];
  logout: () => Promise<void>;
}) {
  const [open, setOpen] = useState(false);

  const ActiveIcon = active.icon;

  const initials =
    `${user.first_name?.charAt(0) || ""}${user.last_name?.charAt(0) || ""}`.toUpperCase() ||
    "P";

  return (
    <aside className={`${cardClass} relative z-20 p-2.5 lg:sticky lg:top-[calc(var(--header-offset,96px)+16px)] lg:p-3`}>
      {/* Desktop Profile */}

      <div className="relative isolate hidden overflow-hidden rounded-[21px] border border-[#E8D9BE] bg-linear-to-br from-[#FCF6EB] via-[#F7EDDB] to-[#EEDBB8] p-5 lg:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -right-14 size-40 rounded-full border border-white/60"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-9 -right-9 size-30 rounded-full border border-white/65"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -right-4 size-20 rounded-full border border-white/70"
        />

        <div className="relative flex size-14 items-center justify-center rounded-full border border-white bg-white/85 font-heading text-xl font-bold tracking-tight text-[#805D2D] shadow-[0_4px_12px_rgba(121,84,30,0.08)]">
          {initials}
        </div>

        <p className="relative mt-4 truncate font-heading text-[18px] font-bold tracking-[-0.035em] text-[#29251F]">
          {user.first_name} {user.last_name}
        </p>

        <p className="relative mt-1 truncate font-sans text-[13px] font-medium text-[#655743]">
          {user.email}
        </p>
      </div>

      {/* Mobile Navigation Trigger */}

      <button
        type="button"
        aria-expanded={open}
        aria-controls="account-navigation"
        onClick={() => setOpen((previous) => !previous)}
        className="flex h-12 w-full items-center gap-3 rounded-[16px] border border-[#E6D7BC] bg-linear-to-r from-[#FAF3E7] to-[#F3E5CC] px-4 font-sans text-[15px] font-bold text-[#49371F] lg:hidden"
      >
        <ActiveIcon size={19} strokeWidth={1.8} />

        {active.label}

        <ChevronDown
          size={19}
          strokeWidth={1.8}
          className={`ml-auto transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Navigation */}

      <div
        id="account-navigation"
        className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:grid-rows-[1fr] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div
          className={`min-h-0 overflow-hidden lg:visible ${
            open ? "visible" : "invisible"
          }`}
        >
          {/* Mobile Profile */}

          <div className="mt-3 flex items-center gap-3 border-b border-[#EDE5D8] px-3 pb-4 lg:hidden">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#E8D9BE] bg-[#F7EDDB] font-heading text-base font-bold text-[#805D2D]">
              {initials}
            </span>

            <div className="min-w-0">
              <p className="truncate font-heading text-[15px] font-bold text-[#29251F]">
                {user.first_name} {user.last_name}
              </p>

              <p className="mt-0.5 truncate font-sans text-xs text-[#746B5E]">
                {user.email}
              </p>
            </div>
          </div>

          <nav
            aria-label="Account sections"
            className="mt-3 space-y-1 lg:mt-4"
          >
            {nav.map(({ slug, label, icon: Icon }) => {
              const selected = active.slug === slug;

              return (
                <Link
                  key={slug}
                  href={
                    slug === "dashboard"
                      ? "/account"
                      : `/account/${slug}`
                  }
                  aria-current={selected ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`group flex min-h-[48px] items-center gap-3 rounded-[15px] border px-4 font-sans text-[14px] font-semibold transition-all duration-300 ${
                    selected
                      ? "border-[#E5D1AC] bg-linear-to-r from-[#F8EEDA] to-[#F3E3C7] text-[#493318]"
                      : "border-transparent text-[#675A46] hover:bg-[#F8F4EC] hover:text-[#352B1D]"
                  }`}
                >
                  <Icon
                    size={19}
                    strokeWidth={1.7}
                    className={`shrink-0 transition-colors duration-300 ${
                      selected
                        ? "text-[#896531]"
                        : "text-[#A18B68] group-hover:text-[#896531]"
                    }`}
                  />

                  {label}

                  <ChevronRight
                    size={15}
                    strokeWidth={1.8}
                    className={`ml-auto transition-all duration-300 ${
                      selected
                        ? "translate-x-0 text-[#896531] opacity-100"
                        : "-translate-x-1 text-[#A48250] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Sign Out */}

          <div className="mt-4 border-t border-[#EDE5D8] pt-3">
            <button
              type="button"
              onClick={logout}
              className="group flex h-12 w-full items-center gap-3 rounded-[15px] px-4 font-sans text-[14px] font-semibold text-[#8B493B] transition-all duration-300 hover:bg-[#FFF1ED] hover:text-[#A13D32]"
            >
              <LogOut
                size={18}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />

              Sign Out
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ==========================================
   DASHBOARD
========================================== */

function Dashboard({
  user,
  orders,
  addresses,
}: {
  user: AccountUser;
  orders: AccountOrder[];
  addresses: AccountAddress[];
}) {
  const docs = getDocuments(orders);

  const stats = [
    {
      label: "Total Orders",
      mobileLabel: "Orders",
      value: orders.length,
      icon: Package,
      href: "/account/orders",
    },
    {
      label: "Certificates",
      mobileLabel: "COAs",
      value: docs.length,
      icon: FileCheck2,
      href: "/account/downloads",
    },
    {
      label: "Saved Addresses",
      mobileLabel: "Addresses",
      value: addresses.length,
      icon: MapPin,
      href: "/account/addresses",
    },
  ];

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">
      {/* Welcome Panel */}

      <section className="relative isolate overflow-hidden rounded-[26px] border border-[#E8D9BD] bg-linear-to-br from-[#FCF7EE] via-[#F9F0E0] to-[#EEDAB6] sm:rounded-[32px]">
        {/* Decorative Rings */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[12%] size-[290px] translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 sm:right-[18%] sm:size-[400px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[12%] size-[230px] translate-x-1/2 -translate-y-1/2 rounded-full border border-white/65 sm:right-[18%] sm:size-[320px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[12%] size-[170px] translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 sm:right-[18%] sm:size-[240px]"
        />

        {/* Product Composition */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[32%] select-none sm:block"
        >
          <div className="absolute right-[12%] bottom-[12%] h-6 w-[75%] rounded-[100%] bg-[#896531]/20 blur-xl" />

          <div className="absolute top-[18%] right-[13%] h-[68%] w-[45%] rotate-[14deg]">
            <Image
              src="/prod-pngs/bpc.png"
              alt=""
              fill
              sizes="140px"
              className="object-contain drop-shadow-[0_14px_14px_rgba(92,61,22,0.15)]"
            />
          </div>

          <div className="absolute top-[8%] right-[40%] h-[80%] w-[49%] -rotate-[10deg]">
            <Image
              src="/prod-pngs/bpc.png"
              alt=""
              fill
              sizes="160px"
              className="object-contain drop-shadow-[0_16px_18px_rgba(92,61,22,0.19)]"
            />
          </div>
        </div>

        {/* Welcome Content */}

        <div className="relative z-10 p-6 sm:max-w-[70%] sm:p-8 lg:p-9">
          <h2 className="font-heading text-[clamp(1.85rem,3.3vw,2.8rem)] leading-[1.13] font-bold tracking-[-0.055em] break-words text-[#211D18]">
            Welcome back,{" "}
            <span className={goldText}>{user.first_name}.</span>
          </h2>

          <p className="mt-3 max-w-[390px] font-sans text-[15px] leading-relaxed font-medium text-[#655743]">
            Manage your orders, access certificates and keep your account
            details up to date.
          </p>

          <Link
            href="/shop"
            className="group mt-6 inline-flex h-11 items-center justify-center gap-2.5 rounded-full border border-[#DCC6A0] bg-white/80 px-5 font-sans text-sm font-bold text-[#49371F] shadow-[0_3px_8px_rgba(113,77,24,0.05)] backdrop-blur-md transition-all duration-300 hover:border-[#C6A36A] hover:bg-white hover:shadow-md"
          >
            Explore Collection

            <ArrowUpRight
              size={17}
              strokeWidth={1.9}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>

      {/* Account Statistics */}

      <section
        aria-label="Account overview"
        className={`${cardClass} grid grid-cols-3 divide-x divide-[#E9DFCE] overflow-hidden py-4 sm:py-6`}
      >
        {stats.map(
          ({ label, mobileLabel, value, icon: Icon, href }) => (
            <Link
              key={href}
              href={href}
              className="group relative flex min-w-0 flex-col items-center justify-center gap-2 px-1 text-center sm:items-start sm:gap-3 sm:px-6 sm:text-left lg:px-5 xl:px-7"
            >
              <div className="flex w-full items-center justify-center sm:justify-between">
                <span className="flex size-10 items-center justify-center rounded-[14px] border border-[#E9DABF] bg-[#FAF3E7] text-[#896531] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#D5B47C] group-hover:bg-[#F1DFC0] sm:size-12 sm:rounded-[16px]">
                  <Icon size={21} strokeWidth={1.7} />
                </span>

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.7}
                  className="hidden text-[#AB997B] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#896531] sm:block"
                />
              </div>

              <div>
                <strong className="block font-heading text-[28px] leading-tight font-bold tracking-[-0.055em] text-[#211D18] tabular-nums sm:text-[36px]">
                  {String(value).padStart(2, "0")}
                </strong>

                <span className="mt-1 block font-sans text-xs font-semibold text-[#746B5E] sm:text-sm">
                  <span className="sm:hidden">{mobileLabel}</span>
                  <span className="hidden sm:inline">{label}</span>
                </span>
              </div>
            </Link>
          )
        )}
      </section>

      {/* Recent Orders */}

      <Orders orders={orders.slice(0, 3)} recent />

      {/* Quick Access */}

      <section className={`${cardClass} p-5 sm:p-7`}>
        <h2 className="font-heading text-[23px] font-bold tracking-[-0.045em] text-[#211D18] sm:text-[26px]">
          Quick Access
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
          {nav.slice(1, 5).map(({ slug, label, icon: Icon }) => (
            <Link
              key={slug}
              href={`/account/${slug}`}
              className="group relative flex min-w-0 flex-col items-start gap-3 rounded-[18px] border border-[#E9DFCE] bg-[#FCFAF6] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CFB17E] hover:bg-[#F8F1E5] sm:flex-row sm:items-center sm:gap-4 sm:p-5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[13px] border border-[#E9DFCE] bg-white text-[#896531] transition-all duration-300 group-hover:border-[#D9B77F] group-hover:bg-[#F1DFC0]">
                <Icon size={19} strokeWidth={1.7} />
              </span>

              <span className="font-sans text-[13px] leading-snug font-semibold text-[#352B1D] sm:text-[15px]">
                {label}
              </span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
                className="absolute top-4 right-4 shrink-0 text-[#A48250] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:static sm:ml-auto"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ==========================================
   MAIN ACCOUNT CLIENT
========================================== */

export default function AccountClient({
  section = "dashboard",
}: {
  section?: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const [data, setData] = useState<AccountData>({
    user: null,
    orders: [],
    addresses: [],
  });

  const [ready, setReady] = useState(false);

  const reload = useCallback(async () => {
    try {
      const res = await fetch("/api/account/me", {
        cache: "no-store",
      });

      setData((await res.json()) as AccountData);
    } catch {
      setData({
        user: null,
        orders: [],
        addresses: [],
      });
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  async function logout() {
    await api("logout", {});

    setData({
      user: null,
      orders: [],
      addresses: [],
    });

    router.replace("/account");
  }

  const { user, orders, addresses } = data;

  const active = nav.find((item) => item.slug === section) ?? nav[0]!;

  return (
    <main className="relative isolate min-h-dvh bg-linear-to-b from-[#FCFAF6] via-[#FEFCF9] to-white font-sans text-[#29251F]">
      {/* Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,#F2E4CB_0%,transparent_60%)] opacity-65" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,#F0DFBF_0%,transparent_60%)] opacity-60" />

        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#FCFAF6]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-[calc(var(--header-offset,88px)+24px)] pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pt-[calc(var(--header-offset,88px)+32px)] lg:pb-20">
        {!ready ? (
          /* Loading State */

          <div
            role="status"
            aria-label="Loading account"
            className="flex min-h-[55dvh] flex-col items-center justify-center gap-4"
          >
            <span className="size-10 animate-spin rounded-full border-[3px] border-[#E9DFCE] border-t-[#A48250] motion-reduce:animate-none" />

            <p className="font-sans text-sm font-medium text-[#746B5E]">
              Loading your account...
            </p>
          </div>
        ) : section === "reset-password" && token ? (
          /* Reset Password */

          <div className="mx-auto max-w-xl py-6 sm:py-12">
            <Password
              resetToken={token}
              onSuccess={() => router.replace("/account")}
            />
          </div>
        ) : !user ? (
          /* Authentication */

          <AuthForms
            section={section}
            onSuccess={() => {
              void reload();
              router.replace("/account");
            }}
          />
        ) : (
          /* Authenticated Account */

          <>
            <header className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
              <div className="min-w-0">
                <h1 className="font-heading text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.1] font-bold tracking-[-0.055em] text-[#211D18]">
                  My <span className={goldText}>Account.</span>
                </h1>

                <p className="mt-3 font-sans text-[14px] leading-relaxed font-medium text-[#746B5E] sm:text-[16px]">
                  Your orders, documents and personal details.
                </p>
              </div>

              {/* Breadcrumb */}

              <nav
                aria-label="Breadcrumb"
                className="hidden shrink-0 items-center gap-2 pb-1 font-sans text-sm font-medium text-[#746B5E] lg:flex"
              >
                <Link
                  href="/"
                  className="transition-colors hover:text-[#805D2D]"
                >
                  Home
                </Link>

                <ChevronRight
                  size={14}
                  strokeWidth={1.7}
                  className="text-[#BAA687]"
                />

                <span
                  aria-current="page"
                  className="font-semibold text-[#805D2D]"
                >
                  {active.label}
                </span>
              </nav>
            </header>

            {/* Account Layout */}

            <div className="grid min-w-0 items-start gap-5 sm:gap-6 lg:grid-cols-[265px_minmax(0,1fr)] lg:gap-7 xl:grid-cols-[285px_minmax(0,1fr)] xl:gap-8">
              <AccountSidebar user={user} active={active} logout={logout} />

              <div className="min-w-0">
                {active.slug === "dashboard" && (
                  <Dashboard
                    user={user}
                    orders={orders}
                    addresses={addresses}
                  />
                )}

                {active.slug === "orders" && <Orders orders={orders} />}

                {active.slug === "downloads" && <Downloads orders={orders} />}

                {active.slug === "addresses" && (
                  <Addresses addresses={addresses} reload={reload} />
                )}

                {active.slug === "details" && (
                  <Details key={user.id} user={user} reload={reload} />
                )}

                {active.slug === "password" && <Password />}

                {active.slug === "payment-methods" && (
                  <Panel
                    title="Payment Methods"
                    subtitle="Manage your saved payment information."
                  >
                    <Empty
                      icon={CreditCard}
                      title="No saved payment methods"
                      description="Saved payment methods require an integrated payment provider. Card details are not stored by this local account system."
                    />
                  </Panel>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}