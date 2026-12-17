"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import {
  Clock3,
  MapPin,
  Navigation,
  RotateCcw,
  Truck,
  MapPinned,
  PackageCheck,
} from "lucide-react";

import usa from "@/data/us-map-data.json";

const hub = { x: 115.5, y: 314.8 };

const destinations = [
  { name: "Seattle", x: 124.3, y: 51.6 },
  { name: "Denver", x: 328.9, y: 240.9 },
  { name: "Minneapolis", x: 546, y: 163 },
  { name: "Chicago", x: 575.2, y: 201.2 },
  { name: "Nashville", x: 614, y: 321 },
  { name: "New York", x: 768.3, y: 192.4 },
];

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

  const stateCount = new Set(
    usa.states
      .filter((state) => stateNames[state.id] && state.id !== "DC")
      .map((state) => state.id)
  ).size;

  const reset = () => {
    setActiveState(null);
    setHoveredState(null);
    setActiveCity(null);
    setHoveredCity(null);
  };

  const selectState = (id: string) => {
    setActiveState(id);
    setActiveCity(null);
  };

  const selectCity = (name: string) => {
    setActiveCity(name);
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
      className="relative isolate w-full overflow-hidden bg-linear-to-b from-[#fffefa] via-[#faf6ef] to-[#f7f0e4] px-4 py-12 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}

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

        {/* Main Shipping Panel */}

        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]"
        >
          {/* ==========================================
              INTERACTIVE MAP
          ========================================== */}

          <div className="flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#e7ddcb] bg-[#fffefa] p-3 shadow-[0_8px_30px_rgba(128,95,43,0.05)] sm:rounded-[32px] sm:p-5">
            {/* Map Header */}

            <header className="mb-4 flex items-center justify-between gap-3 px-1 pt-1">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] border border-[#e8d6b5] bg-linear-to-br from-[#faf3e6] to-[#ead2a7] text-[#785528]">
                  <MapPinned size={22} strokeWidth={1.7} />
                </span>

                <div>
                  <h3 className="font-heading text-[16px] leading-tight font-extrabold tracking-[-0.035em] text-[#30291f] sm:text-[19px]">
                    Delivery Network
                  </h3>

                  <p className="mt-1 font-sans text-xs text-[#81735e] sm:text-[13px]">
                    Interactive US map
                  </p>
                </div>
              </div>

              {/* Reset Button */}

              <button
                type="button"
                onClick={reset}
                className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#e6dac6] bg-[#f9f5ed] px-3.5 font-sans text-[13px] font-semibold text-[#5a4525] transition-all duration-300 hover:border-[#c8a66e] hover:bg-[#efdfc2] active:scale-95 sm:px-5 sm:text-sm"
              >
                <RotateCcw
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-500 group-hover:-rotate-90 motion-reduce:transform-none"
                />
                Reset
              </button>
            </header>

            {/* Map Canvas */}

            <div className="relative isolate flex flex-1 items-center justify-center overflow-hidden rounded-[20px] border border-[#eee5d6] bg-[linear-gradient(135deg,#faf6ee_0%,#fffdf8_45%,#f3e8d4_100%)] p-1 sm:rounded-[24px] sm:p-3">
              <svg
                viewBox="0 0 900 540"
                role="group"
                aria-label="Illustrative United States shipping map"
                className="block h-auto w-full"
              >
                {/* Map Definitions */}

                <defs>
                  <linearGradient
                    id="pep-map-state"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#f1e3c9" />
                    <stop offset="100%" stopColor="#e6d1ab" />
                  </linearGradient>

                  <linearGradient
                    id="pep-map-selected"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#ddba7f" />
                    <stop offset="100%" stopColor="#bf914f" />
                  </linearGradient>

                  <linearGradient
                    id="pep-map-hub"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#fffdf7" />
                    <stop offset="100%" stopColor="#f0dfbf" />
                  </linearGradient>
                </defs>

                {/* Country Outline */}

                <path
                  d={usa.outline}
                  fill="#eee0c5"
                  stroke="#d8bd8e"
                  strokeWidth={1.5}
                />

                {/* Interactive States */}

                {usa.states.map((state) => {
                  const isHub = state.id === "CA";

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
                        selected
                          ? "url(#pep-map-selected)"
                          : isHub
                            ? "#d4ae72"
                            : "url(#pep-map-state)"
                      }
                      stroke="#fffdf8"
                      strokeWidth={1.8}
                      strokeLinejoin="round"
                      className="cursor-pointer outline-none transition-all duration-300 hover:brightness-95 focus-visible:stroke-[#765327] focus-visible:stroke-[3px]"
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

                {/* Animated Shipping Routes */}

                {destinations.map((city, index) => {
                  const active = selectedCity === city.name;

                  const midX = (hub.x + city.x) / 2;

                  const midY =
                    Math.min(hub.y, city.y) -
                    Math.min(Math.abs(city.x - hub.x) * 0.18, 90);

                  const route = `M ${hub.x} ${hub.y} Q ${midX} ${midY} ${city.x} ${city.y}`;

                  return (
                    <g
                      key={`route-${city.name}`}
                      className="pointer-events-none"
                      aria-hidden="true"
                    >
                      {/* Route Base */}

                      <path
                        d={route}
                        fill="none"
                        stroke="#ac8245"
                        strokeWidth={active ? 3 : 1.6}
                        strokeLinecap="round"
                        opacity={active ? 0.9 : selectedCity ? 0.1 : 0.3}
                      />

                      {/* Moving Route */}

                      <path
                        d={route}
                        fill="none"
                        stroke={active ? "#765020" : "#a47b3d"}
                        strokeWidth={active ? 3.5 : 2}
                        strokeLinecap="round"
                        strokeDasharray="5 12"
                        opacity={active ? 1 : selectedCity ? 0.1 : 0.75}
                        className="shipping-route"
                        style={{
                          animationDelay: `${index * -0.35}s`,
                        }}
                      />
                    </g>
                  );
                })}

                {/* Destination Markers */}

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
                        r="19"
                        fill="transparent"
                      />

                      {/* Active Marker Glow */}

                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={active ? 15 : 10}
                        fill="#ac8245"
                        opacity={active ? 0.25 : 0.12}
                        className="pointer-events-none transition-all duration-300"
                      />

                      {/* Marker */}

                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={active ? 7 : 5.5}
                        fill={active ? "#6f4b1a" : "#a57b3e"}
                        stroke="#fffdf8"
                        strokeWidth="2.5"
                        className="transition-all duration-300 group-focus-visible:stroke-[#503613]"
                      />

                      {/* City Name */}

                      <text
                        x={city.x}
                        y={city.y - 16}
                        textAnchor="middle"
                        fontSize="15"
                        fontWeight="700"
                        fill={active ? "#704b1a" : "#51412b"}
                        stroke="#fffaf1"
                        strokeWidth="4"
                        paintOrder="stroke"
                        className="pointer-events-none font-sans"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}

                {/* Los Angeles Dispatch Hub */}

                <g className="pointer-events-none">
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="15"
                    fill="#a77a38"
                    opacity="0.25"
                    className="shipping-hub-pulse"
                  />

                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="8"
                    fill="#795323"
                    stroke="#fffdf8"
                    strokeWidth="3"
                  />

                  {/* Origin Label */}

                  <rect
                    x={hub.x - 72}
                    y={hub.y + 18}
                    width="144"
                    height="48"
                    rx="13"
                    fill="url(#pep-map-hub)"
                    stroke="#c9a66b"
                    strokeWidth="1.5"
                  />

                  <text
                    x={hub.x}
                    y={hub.y + 38}
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="800"
                    fill="#49371f"
                    className="font-heading"
                  >
                    Los Angeles, CA
                  </text>

                  <text
                    x={hub.x}
                    y={hub.y + 54}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="500"
                    fill="#80663e"
                    className="font-sans"
                  >
                    Dispatch Origin
                  </text>
                </g>
              </svg>
            </div>

            {/* Map Legend */}

            <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 font-sans text-xs font-medium text-[#776950] sm:text-[13px]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-2">
                  <span className="size-3 rounded-[4px] border border-[#dfc699] bg-[#efdfc1]" />
                  Coverage
                </span>

                <span className="flex items-center gap-2">
                  <span className="size-3 rounded-[4px] bg-[#c49a5e]" />
                  Selected
                </span>
              </div>

              <span className="hidden items-center gap-1.5 sm:flex">
                <Navigation size={14} strokeWidth={1.8} />
                Select a destination
              </span>
            </footer>
          </div>

          {/* ==========================================
              SHIPPING INFORMATION
          ========================================== */}

          <aside
            aria-label="Shipping information"
            className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#e3d3b6] bg-[linear-gradient(145deg,#faf4e9_0%,#f4e7cf_50%,#ead4ab_100%)] p-5 shadow-[0_8px_30px_rgba(128,95,43,0.06)] sm:rounded-[32px] sm:p-7 lg:p-6 xl:p-8"
          >
            {/* Coverage Heading */}

            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 font-heading text-[16px] font-bold tracking-[-0.025em] text-[#594421]">
                <MapPin size={19} strokeWidth={1.8} />
                Nationwide Coverage
              </span>

              <span className="flex size-12 shrink-0 items-center justify-center rounded-[16px] border border-white/80 bg-white/50 text-[#876332] shadow-[0_3px_10px_rgba(128,95,43,0.05)] backdrop-blur-md">
                <Truck size={25} strokeWidth={1.6} />
              </span>
            </div>

            {/* State Count */}

            <div className="mt-4 flex items-end gap-3">
              <span className="bg-linear-to-br from-[#765323] to-[#b48a4b] bg-clip-text font-heading text-[68px] leading-none font-extrabold tracking-[-0.075em] text-transparent sm:text-[76px]">
                {stateCount}
              </span>

              <span className="pb-2 font-heading text-[24px] leading-none font-bold tracking-[-0.045em] text-[#49371f]">
                States
              </span>
            </div>

            <p className="mt-2 font-sans text-[15px] leading-relaxed text-[#746245]">
              Explore shipping coverage across the United States.
            </p>

            {/* Divider */}

            <div className="my-5 h-px bg-linear-to-r from-[#c8a76e]/70 via-[#d8bd90] to-transparent sm:my-6" />

            {/* Dynamic Destination */}

            <div className="flex items-start gap-3.5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] border border-white/80 bg-white/55 text-[#876332]">
                <Navigation size={22} strokeWidth={1.7} />
              </span>

              <div className="min-w-0" aria-live="polite">
                <p className="font-sans text-[11px] font-bold tracking-[0.13em] text-[#866b40] uppercase">
                  {location ? "Selected Destination" : "Dispatch Origin"}
                </p>

                <h3 className="mt-1 font-heading text-[22px] leading-tight font-extrabold tracking-[-0.045em] text-[#352919] sm:text-[25px]">
                  {location || "Los Angeles, CA"}
                </h3>
              </div>
            </div>

            <p className="mt-3 font-sans text-[15px] leading-[1.6] text-[#746245]">
              {location
                ? `Shipping to ${location} depends on carrier availability and the selected delivery service.`
                : "Select a state or city on the map to explore your destination."}
            </p>

            {/* Delivery Estimate */}

            <div className="mt-5 rounded-[20px] border border-white/90 bg-white/55 p-4 shadow-[0_4px_14px_rgba(128,95,43,0.04)] backdrop-blur-lg sm:p-5">
              <div className="flex items-center gap-2">
                <Clock3
                  size={19}
                  strokeWidth={1.8}
                  className="text-[#96713b]"
                />

                <p className="font-heading text-[15px] font-bold tracking-[-0.025em] text-[#624b26]">
                  Estimated Delivery
                </p>
              </div>

              <h4 className="mt-2 font-heading text-[22px] font-extrabold tracking-[-0.045em] text-[#30291f]">
                At Checkout
              </h4>

              <p className="mt-1 font-sans text-[14px] leading-relaxed text-[#786b56]">
                Delivery estimates are calculated by your carrier.
              </p>
            </div>

            {/* Disclaimer */}

            <div className="mt-auto flex items-start gap-2.5 pt-5">
              <PackageCheck
                size={18}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-[#896735]"
              />

              <p className="font-sans text-[13px] leading-relaxed text-[#746142]">
                Routes are illustrative only. Actual shipping times and carrier
                availability may vary.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* ==========================================
          SHIPPING ROUTE ANIMATIONS
      ========================================== */}

      <style jsx>{`
        .shipping-route {
          animation: shippingRoute 1.8s linear infinite;
        }

        @keyframes shippingRoute {
          from {
            stroke-dashoffset: 34;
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
            transform: scale(0.7);
            opacity: 0.4;
          }

          80%,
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
        }
      `}</style>
    </section>
  );
}
