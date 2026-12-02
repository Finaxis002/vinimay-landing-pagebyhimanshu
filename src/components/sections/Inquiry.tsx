"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import ArcHeading from "@/components/common/ArcHeading";
import AccountsLineArt, { type NodeId } from "../common/AccountsLineArt ";

const lineClass = "border-b border-slate-300";

const inputClass =
  "peer block h-12 w-full bg-transparent pt-4 pb-1 text-sm leading-7 text-slate-800 placeholder-transparent focus:outline-none focus:ring-0";

const labelTransition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

function AnimatedFloatingLabel({
  htmlFor,
  label,
  required,
  isFocused,
  hasValue,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
  isFocused: boolean;
  hasValue: boolean;
}) {
  const isFloated = isFocused || hasValue;
  return (
    <motion.label
      htmlFor={htmlFor}
      initial={false}
      animate={{
        y: isFloated ? -18 : 0,
        scale: isFloated ? 0.78 : 1,
        color: isFocused ? "#8B77FF" : "#64748b",
      }}
      transition={labelTransition}
      style={{ transformOrigin: "left top" }}
      className="pointer-events-none absolute top-[20px] left-0 text-sm leading-5 select-none"
    >
      {label}
      {required && <span className="text-[#8B77FF]">*</span>}
    </motion.label>
  );
}

function FocusBottomBar({ isFocused }: { isFocused: boolean }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={{
        scaleX: isFocused ? 1 : 0,
        opacity: isFocused ? 1 : 0,
      }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute right-0 -bottom-px left-0 h-[2px] origin-center bg-[#8B77FF]"
    />
  );
}

function FloatingInput({
  id,
  label,
  required = false,
  onFocus,
  onBlur,
  value,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; label: string }) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = typeof value === "string" ? value.length > 0 : Boolean(value);

  return (
    <div className={`relative ${lineClass}`}>
      <input
        {...props}
        id={id}
        value={value}
        required={required}
        placeholder=" "
        onFocus={(e) => {
          setIsFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur?.(e);
        }}
        className={inputClass}
      />
      <AnimatedFloatingLabel
        htmlFor={id}
        label={label}
        required={required}
        isFocused={isFocused}
        hasValue={hasValue}
      />
      <FocusBottomBar isFocused={isFocused} />
    </div>
  );
}

const countryLabels: Record<string, string> = {
  "India (+91)": "IN +91",
  "UAE (+971)": "AE +971",
  "USA (+1)": "US +1",
  "UK (+44)": "UK +44",
};

// Which parts of the illustration light up for each industry
const industryNodes: Record<string, NodeId[]> = {
  "Restaurant & Cafe": ["stock", "invoice"],
  Manufacturing: ["stock", "accounts"],
  "Retail & Trading": ["invoice", "stock", "payments"],
  "Real Estate": ["payments", "reports"],
  Gym: ["invoice", "payments"],
  Others: ["reports", "accounts"],
};

// TODO: replace this delay with your real API call. Throw an error if it fails.
async function sendInquiry(data: Record<string, string>) {
  console.log("Inquiry (not sent yet):", data);
  await new Promise((resolve) => setTimeout(resolve, 1500));
}

export default function Inquiry() {
  const [industry, setIndustry] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("India (+91)");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState("");
  const [isFetchingCity, setIsFetchingCity] = useState(false);
  const [isPhoneFocused, setIsPhoneFocused] = useState(false);

  const productOptions = [
    "Restaurant & Cafe",
    "Manufacturing",
    "Retail & Trading",
    "Real Estate",
    "Gym",
    "Others",
  ];

  const productIcons: Record<string, string> = {
    "Restaurant & Cafe":
      "M4 9h13v5a5 5 0 01-5 5H9a5 5 0 01-5-5zM17 10h1a3 3 0 010 6h-1.5M8 3v3M12 3v3M4 22h13",
    Manufacturing: "M3 21V10l6 4v-4l6 4V4h6v17zM7 18h2M12 18h2M17 18h1",
    "Retail & Trading": "M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4",
    "Real Estate":
      "M4 21V5l9-2v18M13 9h7v12M2 21h20M7 8h3M7 12h3M7 16h3M16 13h1M16 17h1",
    Gym: "M3 10v4M6 7v10M6 12h12M18 7v10M21 10v4",
    Others:
      "M5 11a1 1 0 100 2 1 1 0 100-2zM12 11a1 1 0 100 2 1 1 0 100-2zM19 11a1 1 0 100 2 1 1 0 100-2z",
  };
  // Return the button to its normal state a few seconds after success
  useEffect(() => {
    if (status !== "success") return;
    const timer = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  // Auto-fill City when a valid 6-digit Indian pincode is entered
  useEffect(() => {
    const trimmed = pincode.trim();
    if (!/^[1-9]\d{5}$/.test(trimmed)) {
      setIsFetchingCity(false);
      return;
    }

    const controller = new AbortController();
    setIsFetchingCity(true);

    fetch(`https://api.postalpincode.in/pincode/${trimmed}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const postOffice = data?.[0]?.Status === "Success" ? data[0].PostOffice?.[0] : null;
        const detectedCity = postOffice?.District || postOffice?.Region;
        if (detectedCity) {
          setCity(detectedCity);
        }
      })
      .catch(() => {
        // Ignore abort/network errors so manual city entry is never blocked
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsFetchingCity(false);
        }
      });

    return () => controller.abort();
  }, [pincode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setError("");
    setStatus("loading");
    try {
      await sendInquiry({ name, email, countryCode, phone, city, pincode, businessName, industry });
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setCity("");
      setPincode("");
      setBusinessName("");
      setIndustry("");
    } catch {
      setStatus("idle");
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <section id="inquiry" className="relative bg-white pt-10 sm:pt-20 pb-0">
      <div className="max-w-350 mx-auto px-3 sm:px-6 relative z-20 -mb-16 sm:-mb-32">
        <div className="bg-[#f4f5f7] rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] p-5 sm:p-12 lg:p-16 border border-[#E2E8F0] shadow-[0_20px_40px_-15px_rgba(15,23,42,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-14 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col pr-0 lg:pr-4">
              <div className="lg:-mt-3">
                <ArcHeading
                  as="h2"
                  className="text-2xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-2 sm:mb-4"
                >
                  Need help getting started?
                </ArcHeading>
              </div>
              <p className="text-slate-500 text-xs sm:text-base leading-relaxed">
                Have questions? Share your details here. Our team will reach out
                to understand your business needs and set up your
                account—completely free.
              </p>
              <AccountsLineArt
                activeNodes={industryNodes[industry]}
                className="hidden lg:block w-full max-w-[330px] h-auto mt-auto pt-6"
              />
            </div>

            {/* Right Column Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                id="quick-inquiry-form"
                className="flex h-full flex-col justify-between gap-4"
              >
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FloatingInput
                    id="inquiry-name"
                    label="Name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <FloatingInput
                    id="inquiry-email"
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Row 2: Phone number & City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className={`relative flex ${lineClass}`}>
                    <div className="relative mr-3 flex shrink-0 items-center gap-1 pt-4 pb-1">
                      <span className="text-sm font-medium leading-7 text-slate-800">
                        {countryLabels[countryCode]}
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        className="h-3 w-3 text-slate-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M2.5 4.5L6 8l3.5-3.5" />
                      </svg>
                      <select
                        aria-label="Country code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="absolute inset-0 w-full cursor-pointer opacity-0"
                      >
                        {Object.keys(countryLabels).map((country) => (
                          <option key={country}>{country}</option>
                        ))}
                      </select>
                    </div>
                    <div className="relative min-w-0 flex-1">
                      <input
                        type="tel"
                        id="inquiry-phone"
                        required
                        placeholder=" "
                        value={phone}
                        onFocus={() => setIsPhoneFocused(true)}
                        onBlur={() => setIsPhoneFocused(false)}
                        onChange={(e) => setPhone(e.target.value)}
                        className={inputClass}
                      />
                      <AnimatedFloatingLabel
                        htmlFor="inquiry-phone"
                        label="Phone number"
                        required
                        isFocused={isPhoneFocused}
                        hasValue={phone.length > 0}
                      />
                    </div>
                    <FocusBottomBar isFocused={isPhoneFocused} />
                  </div>
                  <FloatingInput
                    id="inquiry-city"
                    label="City"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>

                {/* Row 3: Pincode & Business Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <FloatingInput
                      id="inquiry-pincode"
                      label="Pincode"
                      type="text"
                      inputMode="numeric"
                      maxLength={10}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                    />
                    {isFetchingCity && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-1 bottom-2.5 h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#8B77FF]/30 border-t-[#8B77FF]"
                      />
                    )}
                  </div>
                  <FloatingInput
                    id="inquiry-business"
                    label="Business Name"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                  />
                </div>

                {/* Row 4: Product interest pills */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">
                    What best describes your business?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                    {productOptions.map((prod) => {
                      const isSelected = industry === prod;
                      return (
                        <motion.button
                          key={prod}
                          type="button"
                          aria-pressed={isSelected}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setIndustry(isSelected ? "" : prod)}
                          className={`product-interest-btn relative flex items-center gap-2 sm:gap-3 rounded-xl border p-1.5 sm:p-2 text-left text-[11px] sm:text-[13px] font-semibold leading-tight transition-colors duration-200 ${
                            isSelected
                              ? "border-transparent bg-transparent text-white"
                              : "border-slate-200 bg-white text-slate-900 hover:border-[#7169CD]"
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="industry-highlight"
                              aria-hidden="true"
                              className="absolute -inset-px bg-[#7169CD] shadow-md shadow-[#7169CD]/20"
                              style={{ borderRadius: 12 }}
                              transition={{ type: "spring", stiffness: 500, damping: 38 }}
                            />
                          )}
                          <span
                            className={`relative z-10 flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isSelected
                                ? "border-white/30 bg-white/10 text-white"
                                : "border-slate-200 bg-white text-slate-600 shadow-sm"
                            }`}
                          >
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              className="h-3.5 w-3.5 sm:h-[18px] sm:w-[18px]"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d={productIcons[prod]} />
                            </svg>
                          </span>

                          <span className="relative z-10">{prod}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Row 5: Submit Button */}
                <div className="pt-2">
                  <motion.button
                    type="submit"
                    disabled={status !== "idle"}
                    whileTap={status === "idle" ? { scale: 0.98 } : undefined}
                    className="group relative h-12 w-full overflow-hidden rounded-lg bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 text-sm font-bold tracking-wide text-white shadow-md transition-shadow hover:shadow-lg disabled:cursor-default"
                  >
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 bg-emerald-600"
                      initial={false}
                      animate={{ opacity: status === "success" ? 1 : 0 }}
                      transition={{ duration: 0.35 }}
                    />
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={status}
                        className="relative flex h-full items-center justify-center gap-2 px-3"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.18 }}
                      >
                        {status === "idle" && (
                          <>
                            Request Free Setup Call
                            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                              &rarr;
                            </span>
                          </>
                        )}
                        {status === "loading" && (
                          <>
                            <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                            Sending...
                          </>
                        )}
                        {status === "success" && (
                          <>
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                              <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15, duration: 0.35 }} />
                            </svg>
                            Request Received! We&apos;ll call you shortly.
                          </>
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                  <p role="status" className="sr-only">
                    {status === "success" ? "Request received. We'll call you shortly." : ""}
                  </p>
                  {error && (
                    <p role="alert" className="mt-2 text-center text-xs text-red-600">
                      {error}
                    </p>
                  )}
                </div>

                {/* Disclaimer */}
                <p className="text-[11px] text-slate-500 text-center pt-1 leading-relaxed">
                  By submitting this form, you agree to receive updates from
                  Vinimay and accept our{" "}
                  <Link
                    href="/privacy"
                    className="underline hover:text-slate-800"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}