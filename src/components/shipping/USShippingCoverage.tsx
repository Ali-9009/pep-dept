"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";

import usa from "@/data/us-map-data.json";

/* ==========================================
   DISPATCH ORIGIN — GALLATIN, TENNESSEE
========================================== */

const hub = {
  x: 619,
  y: 317,
};

/* ==========================================
   SHIPPING DESTINATIONS
========================================== */

const destinations = [
  {
    name: "Seattle",
    x: 124.3,
    y: 51.6,
    curve: -145,
    align: "start",
  },
  {
    name: "Los Angeles",
    x: 115.5,
    y: 314.8,
    curve: -100,
    align: "start",
  },
  {
    name: "Denver",
    x: 328.9,
    y: 240.9,
    curve: -65,
    align: "start",
  },
  {
    name: "Chicago",
    x: 575.2,
    y: 201.2,
    curve: -24,
    align: "start",
  },
  {
    name: "Austin",
    x: 405,
    y: 451,
    curve: -35,
    align: "start",
  },
  {
    name: "Atlanta",
    x: 646,
    y: 359,
    curve: -12,
    align: "start",
  },
  {
    name: "Miami",
    x: 723,
    y: 511,
    curve: 38,
    align: "start",
  },
  {
    name: "New York",
    x: 768.3,
    y: 192.4,
    curve: 35,
    align: "end",
  },
  {
    name: "Boston",
    x: 796,
    y: 162,
    curve: 48,
    align: "end",
  },
] as const;

/* ==========================================
   STATE NAMES
========================================== */

const stateNames: Record<string, string> = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
  DC: "District of Columbia",
};

/* ==========================================
   SHIPPING COVERAGE
========================================== */

export default function USShippingCoverage() {
  const [activeState, setActiveState] = useState<string | null>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  const selectedState = hoveredState || activeState;
  const selectedCity = hoveredCity || (hoveredState ? null : activeCity);

  const location =
    hoveredCity ||
    (hoveredState
      ? stateNames[hoveredState]
      : activeCity || (activeState ? stateNames[activeState] : undefined));

  const selectState = (id: string) => {
    setActiveState((previous) => (previous === id ? null : id));
    setActiveCity(null);
  };

  const selectCity = (name: string) => {
    setActiveCity((previous) => (previous === name ? null : name));
    setActiveState(null);
  };

  const handleKey = (event: KeyboardEvent<SVGElement>, action: () => void) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      action();
    }
  };

  return (
    <section
      aria-labelledby="shipping-coverage-title"
      className="relative isolate overflow-hidden px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* ==========================================
            SECTION HEADER
        ========================================== */}

        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2
            id="shipping-coverage-title"
            data-aos="fade-up"
            className="section-heading tracking-[-0.055em] text-text"
          >
            Shipping{" "}
            <span className="bg-linear-to-r from-[#896531] via-[#ae8952] to-[#896531] bg-clip-text text-transparent">
              Nationwide.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-xl font-sans text-md leading-relaxed tracking-[-0.015em] text-[#746b5e] md:text-xl"
          >
            Explore our delivery network across the United States.
          </p>
        </header>

        {/* ==========================================
            MAIN SHIPPING PANEL
        ========================================== */}

        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="relative isolate overflow-hidden rounded-[24px] border border-[#EAE0CE] bg-[#FAF6EF] p-4 shadow-[0_12px_40px_rgba(128,95,43,0.05)] sm:rounded-[32px] sm:p-6 lg:p-8"
        >
          {/* Cream Background */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,#FFFDF8_0%,#FAF5EB_48%,#F7EFDF_100%)]"
          />

          {/* Top Right Champagne Glow */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[35%] -right-[10%] -z-10 h-[95%] w-[65%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(222,185,123,0.32)_0%,transparent_72%)]"
          />

          {/* Bottom Left Gold Glow */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[45%] -left-[15%] -z-10 h-[100%] w-[70%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(228,198,145,0.35)_0%,transparent_72%)]"
          />

          {/* Soft Center Highlight */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_48%_45%,rgba(255,255,255,0.6)_0%,transparent_65%)]"
          />

          {/* ==========================================
              MAP AND SHIPPING CARD
          ========================================== */}

          <div className="relative grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_235px] xl:grid-cols-[minmax(0,1fr)_255px]">
            {/* INTERACTIVE MAP */}

            <div className="relative min-w-0">
              <svg
                viewBox="0 0 900 540"
                role="group"
                aria-label="United States shipping routes from Gallatin, Tennessee"
                className="block h-auto w-full overflow-visible"
              >
                {/* ==========================================
                    MAP DEFINITIONS
                ========================================== */}

                <defs>
                  {/* Champagne Dotted Pattern */}

                  <pattern
                    id="pep-map-dots"
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="3" cy="3" r="1.3" fill="#C9AA76" />
                  </pattern>

                  {/* Hovered State Pattern */}

                  <pattern
                    id="pep-map-selected"
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="6" height="6" fill="#F1DFC0" />

                    <circle cx="3" cy="3" r="1.55" fill="#A57B3E" />
                  </pattern>

                  {/* Tennessee Gold Gradient */}

                  <linearGradient
                    id="pep-map-tennessee"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#D9B77F" />
                    <stop offset="48%" stopColor="#BC9355" />
                    <stop offset="100%" stopColor="#926B32" />
                  </linearGradient>

                  {/* Origin Marker Gradient */}

                  <linearGradient
                    id="pep-map-origin"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#CDA363" />
                    <stop offset="100%" stopColor="#79501D" />
                  </linearGradient>

                  {/* Origin Label Shadow */}

                  <filter
                    id="pep-map-shadow"
                    x="-30%"
                    y="-50%"
                    width="160%"
                    height="220%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="4"
                      stdDeviation="5"
                      floodColor="#765323"
                      floodOpacity="0.14"
                    />
                  </filter>
                </defs>

                {/* ==========================================
                    COUNTRY OUTLINE
                ========================================== */}

                <path
                  d={usa.outline}
                  fill="#FFFDF8"
                  fillOpacity="0.7"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  className="pointer-events-none"
                />

                {/* ==========================================
                    INTERACTIVE DOTTED STATES
                ========================================== */}

                {usa.states.map((state) => {
                  const isHub = state.id === "TN";

                  const selected = selectedState === state.id && !selectedCity;

                  const name =
                    stateNames[state.id] ||
                    (state as { name?: string }).name ||
                    state.id;

                  return (
                    <path
                      key={state.id}
                      d={state.d}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${name}`}
                      aria-pressed={activeState === state.id}
                      fill={
                        isHub
                          ? "url(#pep-map-tennessee)"
                          : selected
                            ? "url(#pep-map-selected)"
                            : "url(#pep-map-dots)"
                      }
                      stroke="#FFFDF8"
                      strokeWidth={isHub ? 2 : 1.5}
                      strokeLinejoin="round"
                      pointerEvents="all"
                      className="cursor-pointer outline-none transition-opacity duration-300 hover:opacity-95 focus-visible:stroke-[#896531] focus-visible:stroke-[3px]"
                      onMouseEnter={() => setHoveredState(state.id)}
                      onMouseLeave={() => setHoveredState(null)}
                      onFocus={() => setHoveredState(state.id)}
                      onBlur={() => setHoveredState(null)}
                      onClick={() => selectState(state.id)}
                      onKeyDown={(event) =>
                        handleKey(event, () => selectState(state.id))
                      }
                    >
                      <title>{name}</title>
                    </path>
                  );
                })}

                {/* ==========================================
                    ANIMATED SHIPPING ROUTES
                ========================================== */}

                {destinations.map((city, index) => {
                  const active = selectedCity === city.name;

                  const midX = (hub.x + city.x) / 2;
                  const midY = (hub.y + city.y) / 2 + city.curve;

                  const route = `M ${hub.x} ${hub.y} Q ${midX} ${midY} ${city.x} ${city.y}`;

                  return (
                    <g
                      key={`route-${city.name}`}
                      aria-hidden="true"
                      className="pointer-events-none"
                    >
                      {/* Route Background */}

                      <path
                        d={route}
                        fill="none"
                        stroke="#C7A265"
                        strokeWidth={active ? 2 : 1}
                        strokeLinecap="round"
                        opacity={active ? 0.35 : 0.12}
                      />

                      {/* Moving Dashed Route */}

                      <path
                        d={route}
                        fill="none"
                        stroke={active ? "#79501D" : "#B18A4E"}
                        strokeWidth={active ? 2.5 : 1.45}
                        strokeDasharray="4 6"
                        strokeLinecap="round"
                        opacity={active ? 1 : selectedCity ? 0.15 : 0.8}
                        className="shipping-route transition-opacity duration-300"
                        style={{
                          animationDelay: `${index * -0.45}s`,
                        }}
                      />

                      {/* Moving Delivery Marker */}

                      <circle
                        r={active ? 4.5 : 3.2}
                        fill="#FFFDF8"
                        stroke="#A47B3D"
                        strokeWidth="1.7"
                        opacity={selectedCity && !active ? 0.15 : 1}
                        className="shipping-particle"
                      >
                        <animateMotion
                          dur={`${5 + (index % 4) * 1.2}s`}
                          begin={`${index * -1.8}s`}
                          repeatCount="indefinite"
                          path={route}
                        />
                      </circle>
                    </g>
                  );
                })}

                {/* ==========================================
                    DESTINATION CITY MARKERS
                ========================================== */}

                {destinations.map((city) => {
                  const active = selectedCity === city.name;

                  return (
                    <g
                      key={city.name}
                      role="button"
                      tabIndex={0}
                      aria-label={`Highlight route to ${city.name}`}
                      aria-pressed={activeCity === city.name}
                      className="group cursor-pointer outline-none"
                      onMouseEnter={() => setHoveredCity(city.name)}
                      onMouseLeave={() => setHoveredCity(null)}
                      onFocus={() => setHoveredCity(city.name)}
                      onBlur={() => setHoveredCity(null)}
                      onClick={() => selectCity(city.name)}
                      onKeyDown={(event) =>
                        handleKey(event, () => selectCity(city.name))
                      }
                    >
                      {/* Touch Area */}

                      <circle
                        cx={city.x}
                        cy={city.y}
                        r="18"
                        fill="transparent"
                      />

                      {/* Active Marker Glow */}

                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={active ? 12 : 7}
                        fill="#C9A46A"
                        opacity={active ? 0.28 : 0.08}
                        className="pointer-events-none transition-all duration-300"
                      />

                      {/* City Marker */}

                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={active ? 5 : 3.5}
                        fill={active ? "#A57B3E" : "#FFFDF8"}
                        stroke="#A37B40"
                        strokeWidth="1.7"
                        className="transition-all duration-300 group-focus-visible:stroke-[#49371F]"
                      />

                      {/* City Name */}

                      <text
                        x={city.align === "end" ? city.x - 8 : city.x + 8}
                        y={city.y + 4}
                        textAnchor={city.align}
                        fontSize="12.5"
                        fontWeight="700"
                        fill={active ? "#80551E" : "#30291F"}
                        stroke="#FFFDF8"
                        strokeWidth="3.5"
                        paintOrder="stroke"
                        className="pointer-events-none font-sans max-sm:text-[17px]"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}

                {/* ==========================================
                    GALLATIN — DISPATCH ORIGIN
                ========================================== */}

                <g className="pointer-events-none">
                  {/* Outer Pulse */}

                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="15"
                    fill="#B98E4D"
                    opacity="0.3"
                    className="shipping-hub-pulse"
                  />

                  {/* Inner Glow */}

                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="11"
                    fill="#D9B77F"
                    opacity="0.35"
                  />

                  {/* Hub Pin */}

                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="7.5"
                    fill="url(#pep-map-origin)"
                    stroke="#FFFDF8"
                    strokeWidth="2.8"
                  />

                  {/* Origin Label Background */}

                  <rect
                    x={hub.x - 150}
                    y={hub.y + 13}
                    width="139"
                    height="45"
                    rx="9"
                    fill="#FFFDF9"
                    stroke="#EBDDC4"
                    strokeWidth="1"
                    filter="url(#pep-map-shadow)"
                  />

                  {/* Origin Name */}

                  <text
                    x={hub.x - 138}
                    y={hub.y + 31}
                    fontSize="12.5"
                    fontWeight="800"
                    fill="#30291F"
                    className="font-heading"
                  >
                    Gallatin, TN origin
                  </text>

                  {/* Dispatch Text */}

                  <text
                    x={hub.x - 138}
                    y={hub.y + 47}
                    fontSize="11.5"
                    fontWeight="600"
                    fill="#896531"
                    className="font-sans"
                  >
                    Same day dispatch
                  </text>
                </g>
              </svg>
            </div>

            {/* ==========================================
                FLOATING SHIPPING INFORMATION
            ========================================== */}

            <aside
              aria-label="Shipping information"
              className="relative isolate min-w-0 overflow-hidden rounded-[22px] border border-white/90 bg-[#FFFDF9]/90 p-5 shadow-[0_18px_45px_rgba(115,80,29,0.10),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xl sm:p-6 lg:p-5 xl:p-6"
            >
              {/* Gold Top Accent */}

              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[4px] bg-linear-to-r from-[#EAD1A7] via-[#C6A36A] to-[#A47B3D]"
              />

              {/* Shipping Offer */}

              <p className="font-sans text-[11px] leading-[1.5] font-bold tracking-[0.12em] text-[#786343] uppercase">
                Free 2-Day Shipping Over $200
              </p>

              {/* Dispatch Time */}

              <div className="mt-3 flex items-end gap-2">
                <span className="font-heading text-[58px] leading-none font-extrabold tracking-[-0.075em] text-[#211D18] xl:text-[64px]">
                  24
                </span>

                <span className="bg-linear-to-br from-[#896531] to-[#B18A4E] bg-clip-text pb-1.5 font-heading text-[17px] font-bold tracking-[-0.035em] text-transparent">
                  hrs
                </span>
              </div>

              {/* Dynamic Shipping Location */}

              <div className="mt-4" aria-live="polite">
                <h3 className="font-heading text-[17px] leading-[1.45] font-bold tracking-[-0.035em] text-[#211D18] xl:text-[19px]">
                  {location
                    ? `Shipping to ${location}`
                    : "Shipped from Nashville, TN"}
                </h3>

                <p className="mt-3 font-sans text-[13px] leading-[1.75] font-medium text-[#746B5E]">
                  {location
                    ? `Orders to ${location} are dispatched from Gallatin, TN.`
                    : "Hover over or tap a state to see how orders reach it from Gallatin, TN."}
                </p>
              </div>

              {/* Divider */}

              <div className="my-5 h-px bg-linear-to-r from-[#DCC7A2] via-[#E9DFCE] to-[#F0E8DA]" />

              {/* Shipping Service Details */}

              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-xs font-medium text-[#746B5E]">
                    Service
                  </span>

                  <span className="text-right font-sans text-xs font-bold text-[#30291F]">
                    Free 2-day over $200
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-xs font-medium text-[#746B5E]">
                    Origin
                  </span>

                  <span className="text-right font-sans text-xs font-bold text-[#30291F]">
                    Gallatin, TN
                  </span>
                </div>
              </div>
            </aside>
          </div>

          {/* ==========================================
              BOTTOM SHIPPING LEGEND
          ========================================== */}

          <footer className="mt-5 flex flex-wrap items-center gap-3 sm:gap-5 lg:mt-3">
            <p className="font-sans text-[11px] font-bold tracking-[0.13em] text-[#746245] uppercase">
              Delivery from Gallatin, TN
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Same Day Dispatch */}

              <div className="inline-flex items-center gap-2 rounded-xl border border-white/90 bg-white/75 px-3.5 py-2.5 shadow-[0_3px_10px_rgba(128,95,43,0.04)] backdrop-blur-sm">
                <span className="size-2.5 shrink-0 rounded-[3px] bg-linear-to-br from-[#D9B77F] to-[#A47B3D]" />

                <span className="font-sans text-[11px] font-bold whitespace-nowrap text-[#352B1D] sm:text-xs">
                  Same day dispatch
                </span>
              </div>

              {/* Delivery Time */}

              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E9DFCE] bg-white/75 px-3.5 py-2.5 shadow-[0_3px_10px_rgba(128,95,43,0.04)] backdrop-blur-sm">
                <span className="size-2.5 shrink-0 rounded-[3px] border border-[#DDC49A] bg-[#F0DFC0]" />

                <span className="font-sans text-[11px] font-bold whitespace-nowrap text-[#352B1D] sm:text-xs">
                  2–3 business days
                </span>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* ==========================================
          SHIPPING ROUTE ANIMATIONS
      ========================================== */}

      <style jsx>{`
        .shipping-route {
          animation: shippingRoute 3s linear infinite;
        }

        @keyframes shippingRoute {
          from {
            stroke-dashoffset: 40;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        .shipping-hub-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: shippingHubPulse 2.5s ease-out infinite;
        }

        @keyframes shippingHubPulse {
          0% {
            transform: scale(0.65);
            opacity: 0.45;
          }

          75% {
            opacity: 0.08;
          }

          100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .shipping-route,
          .shipping-hub-pulse {
            animation: none;
          }

          .shipping-particle {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
