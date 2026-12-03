"use client";

import React, { useId } from "react";
import { ArrowRight, CheckCircle2, Search, X } from "lucide-react";

export const industryTypeOptions = [
  {
    label: "General Business & Services",
    value: "general",
    examples: [
      "Stationery Shop", "General Store", "Hardware Store", "Electronics Shop",
      "Electrical & Electronics Shop", "Clothing / Garments Shop", "Wedding Dress & Bridal Wear",
      "Boutique & Tailoring", "Readymade Garments & Fashion", "IT Services",
      "Consulting Firm", "Salon & Beauty Parlour", "Barbershop & Hair Salon",
      "Coaching/Tuition Center", "Tutoring Center", "Interior Design Services", "Event Management/Decoration",
      "Insurance Agency", "Insurance Broker", "Photography Studio",
      "Printing & Xerox Shop", "Cyber Cafe / CSC / Jan Seva Kendra", "Furniture Shop",
      "Automobile Spare Parts Shop", "Car/Bike Service Center", "Auto Repair / Mechanic Shop",
      "Mobile Shop & Accessories", "Mobile & Electronics Repair", "Computer/Laptop Sales & Repair",
      "Footwear Shop", "Cosmetics & Beauty Products Shop", "Bag & Luggage Shop",
      "Spa & Wellness Center", "Bookshop & Library", "Toy Shop", "Sports Goods Shop",
      "Watch & Clock Shop", "Optical Shop", "Flower Shop / Florist",
      "Pet Shop & Pet Grooming / Boarding", "Bicycle Shop & Repair", "Paint Shop",
      "Home Decor & Furnishing", "Gift Shop", "Thrift / Consignment Store",
      "Vape / Smoke Shop", "Laundry & Dry Cleaning", "Bartan / Utensils Shop",
      // Education & Childcare
      "School", "College", "Coaching Institute", "Play School / Preschool",
      "Daycare / Childcare Center", "Computer Training Institute", "Skill Development Center",
      "Online Course Provider", "Language Learning Institute", "Music/Dance/Art Academy",
      "Driving School", "Competitive Exam Coaching", "Education Consultancy",
      // Digital Marketing & Media
      "Digital Marketing Agency", "SEO Services", "Social Media Marketing Agency",
      "Advertising Agency", "Creative & Branding Agency", "Web Design & Development",
      "App Development Company", "Graphic Design Studio", "Video Production / Editing",
      "Content Writing Agency", "Influencer Marketing Agency", "Public Relations Agency",
      "Outdoor Advertising / Hoardings", "YouTube / Media Channel",
      // Healthcare
      "Clinic", "Hospital", "Urgent Care / Outpatient Clinic", "Chiropractor",
      "MedSpa / Aesthetics Clinic", "Home Health Care Agency", "Pathology Lab",
      "Diagnostic Center", "Dental Clinic", "Optometry / Eye Clinic",
      "Physiotherapy Center", "Ayurvedic / Homeopathy Clinic", "Veterinary Clinic",
      "Medical Equipment Supplier", "Medical / Chemist Shop",
      // Construction Suppliers & Home Services
      "Plumbing Contractor", "Electrical Contractor", "HVAC Contractor",
      "Roofing Contractor", "Landscaping & Lawn Care", "Handyman Services",
      "Cleaning / Janitorial Service", "Pool Service & Maintenance", "Locksmith",
      "Junk Removal", "Tree Service", "Hardware & Lumber Yard",
      "Cement Dealer", "Ready Mix Concrete",
      // IT & Professional
      "Software Company", "SaaS Business", "IT Support & AMC Services",
      "IT Managed Service Provider (MSP)", "Cyber Security Services",
      "Call Center", "Freelancer / Consultant", "Ecommerce Seller", "CCTV & Networking Services",
      "Broadband / Cable TV Operator", "CA / Accounting Firm", "CPA / Bookkeeping Firm",
      "Tax Consultant / Tax Preparer", "GST Practitioner", "Lawyer / Law Firm",
      "Notary Public", "HR & Recruitment Agency", "Manpower Supply Agency",
      "Security Services", "Business Consultant", "Loan / Finance Agent",
      "Housekeeping / Facility Management",
      // Agriculture
      "Farm / Agri Business", "Fertilizer & Pesticide Dealer", "Seed Dealer", "Dairy Farm",
      "Poultry Farm", "Nursery / Plants", "Cold Storage", "Flour Mill / Atta Chakki / Rice Mill",
      // Textile, Auto, Events, Others
      "Saree Shop", "Fashion Designer", "Uniform Supplier",
      "Car Showroom", "Bike Showroom", "Used Car Dealer", "Garage / Workshop",
      "Tyre Shop", "Tire Shop", "Car Wash & Auto Detailing", "Petrol Pump",
      "Gas Station & Convenience Store", "Hotel", "Guest House", "Banquet Hall",
      "Wedding Planner", "Tent House", "DJ & Sound Services", "NGO / Trust",
      "Solar & EV Charger Installation", "Water Purifier / RO Service",
      "20L Water Can / Jar Supplier", "AC & Appliance Repair", "Pest Control",
    ],
  },
  {
    label: "Wholesale & B2B Trading",
    value: "trading",
    examples: [
      "Wholesale Trader", "Wholesale Distributor", "Distributor", "Super Stockist",
      "C&F Agent", "Commission Agent", "Mandi / Grain & Arhatiya Trader",
      "Import/Export Business", "Scrap Dealer", "Agri Commodity Trader",
      "Steel / Saria & TMT Bar Dealer", "Timber / Plywood & Laminates Dealer",
      "Lumber & Building Supply Dealer", "Chemical Trader", "Dry Fruits Trader",
      "FMCG Distributor", "Foodservice / Restaurant Supply Distributor",
      "JanSan / Industrial Supply Distributor", "3PL / Fulfillment Warehouse",
      "Stock & Commodity Broker", "Cloth & Textile Wholesaler",
      "Apparel / Merchandise Wholesaler", "Building Material Supplier",
      "Sanitaryware & Hardware Wholesaler",
    ],
  },
  {
    label: "Travels",
    value: "travels",
    examples: [
      "Travel Agency", "Tour Operator", "Bus Operator", "Visa Consultancy Services",
      "Hotel Booking Agency", "Flight/Train/Bus Ticket Booking",
      "Forex/Currency Exchange Services", "Corporate Travel Management",
      "Immigration Consultancy", "Cruise Booking Agency", "Airport Transfer Service",
      "Domestic Tour Package Provider", "International Tour Package Provider",
      "Train Ticket Booking Agency", "Bus Ticket Booking Agency",
      "Passport Assistance Services", "Resort Booking Agency", "Car Rental for Tourists",
      "Bike Rental for Tourists", "Honeymoon Package Provider",
      "Pilgrimage / Religious Tour Operator", "Adventure Tourism Operator",
      "Travel Insurance Agency", "Tour Guide Services", "Study Abroad Consultancy",
      "Destination Wedding Planner",
    ],
  },
  {
    label: "Courier",
    value: "courier",
    examples: [
      "Courier Service", "Courier & Parcel Service", "Courier Franchise (DTDC / BlueDart Partner)",
      "Pack & Ship Store", "Last-Mile Delivery / DSP", "Medical / Legal Courier",
      "Delivery Agency", "Cargo Booking Agency", "Logistics & Shipment Company",
      "Document Delivery Service", "Same-Day Delivery Service", "International Shipping Agency",
    ],
  },
  {
    label: "Trip & Transportation",
    value: "trip_transportation",
    examples: [
      "Trucking / Transport Company", "Owner-Operator Trucking", "Freight Brokerage / 3PL",
      "Goods Transport Agency (GTA)", "Lorry / Bilty / LR Transport",
      "Hotshot Trucking", "Drayage / Intermodal Carrier", "Box Truck / Sprinter Van Delivery",
      "Logistics Provider", "Packers and Movers", "Moving & Storage Company",
      "Freight Forwarder", "Cargo Services", "Cold Chain Transport", "Fleet Operator",
      "Transport Broker", "Cab/Taxi Service", "Limo / Chauffeur & Black Car Service",
      "Towing & Roadside Assistance", "Rideshare / Shuttle Service",
      "School Van/Transport Service", "Employee Transport (Corporate)", "Ambulance Service",
      "Bike Taxi Service", "Vehicle Leasing Service", "Auto/Rickshaw Service",
      "Car Rental (Local/Self-Drive)", "Tempo / Mini Truck Service", "Tourist Bus Rental",
      "Tempo Traveller Service", "Container Transport Service", "Airport Cab Service",
    ],
  },
  {
    label: "Marbles",
    value: "marbles",
    examples: [
      "Marble Shop", "Marble & Granite Shop", "Granite & Quartz Countertops",
      "Countertop & Stone Fabricator", "Granite Dealer", "Tiles Showroom",
      "Flooring & Tile Store", "Kitchen & Bath Showroom", "Sanitaryware & Bath Fittings",
      "Italian Marble / Kota Stone Dealer", "Marble Cutting/Polishing Unit",
      "Stone Mining/Supplier", "Flooring & Interior Stone Contractor",
      "Masonry & Stone Supply", "Natural Stone Exporter",
    ],
  },
  {
    label: "Restaurants & Cafe",
    value: "restaurants_cafe",
    examples: [
      "Restaurant", "Cafe", "Coffee Shop / Roastery", "Bakery", "Donut & Bagel Shop",
      "Dhaba", "Diner / Bistro", "Pizzeria", "Fast Food Outlet", "Food Truck",
      "Bar / Pub / Brewery / Taproom", "Sweet / Mithai & Farsan Shop",
      "Tiffin / Mess Service", "Meal Prep Service", "Tea / Chai & Snacks Stall",
      "Juice & Smoothie Bar", "Catering Service", "Cloud Kitchen / Ghost Kitchen",
      "Ice Cream Parlour",
    ],
  },
  {
    label: "Jewellery",
    value: "jewellery",
    examples: [
      "Jewellery Shop", "Jewelry Store", "Gold & Silver Jewellery", "Goldsmith / Sarafa",
      "Diamond Jewellery Store", "Fine Jewelry & Watch Boutique",
      "Artificial / Imitation Jewellery Shop", "Gems & Stones Dealer",
      "Jewellery Manufacturing Unit",
    ],
  },
  {
    label: "Kirana & Grocery Store",
    value: "kirana_grocery_store",
    examples: [
      "Kirana Store", "Grocery & Ration Store", "Convenience Store / Bodega",
      "Corner Store", "Supermarket", "Supermarket/Mini Mart", "Liquor & Wine Store",
      "Deli / Sandwich Shop", "Butcher Shop / Meat Market", "Wholesale Grocery Dealer",
      "Dairy & Provision Store", "Milk Dairy Booth", "Fruit & Vegetable Shop",
      "Specialty Food Market", "Medical Store / Pharmacy / Drugstore", "Online Grocery Delivery",
    ],
  },
  {
    label: "Manufacturing",
    value: "manufacturing",
    examples: [
      "Manufacturing Unit", "General Production Unit", "Factory", "Workshop",
      "Garment Manufacturing Unit", "Food Processing Unit", "Furniture Manufacturing",
      "Plastic/Packaging Manufacturing", "Auto Parts Manufacturing",
      "CNC Machine Shop / Fabrication",
    ],
  },
  {
    label: "Real Estate & Properties",
    value: "properties",
    examples: [
      "Real Estate Agency", "Real Estate Brokerage / Realtor", "Real Estate Developer",
      "Builder & Developer", "Custom Home Builder", "General Contractor / Remodeling",
      "Property Dealer / Broker", "Property Management Services",
      "Commercial Real Estate", "Residential Township Project",
      "Multifamily / Apartment Complex", "Short-Term / Airbnb & Vacation Rental",
      "Plot & Land Developer / Coloniser", "Rental & Shop Leasing Management",
      "RERA Project Billing", "HOA (Homeowners Association) Management",
      "Self-Storage Facility", "Co-working Space Operator",
      "Warehouse & Industrial Park Leasing", "Hostel / PG / Co-living Accommodation",
      "Construction Company", "Civil Contractor", "Architect Firm",
      "Turnkey Interior Contractor", "Housing Society / RWA Maintenance",
      "Facility & Estate Management",
    ],
  },
  {
    label: "Gyms & Fitness",
    value: "gyms",
    examples: [
      "Gym & Fitness Center", "Fitness Studio", "CrossFit Box",
      "Yoga & Meditation Center", "Pilates Studio", "Spin / Indoor Cycling Studio",
      "Zumba & Dance Fitness", "Martial Arts / MMA Academy",
      "Boxing & Kickboxing Club", "Personal Training Studio", "Health & Wellness Club",
      "Pickleball / Tennis Club", "Gymnastics & Cheer Academy",
      "Recovery / Sauna & Cryo Studio", "Turf / Box Cricket & Sports Arena",
      "Sports Coaching & Athletic Academy", "Swimming & Sports Complex",
    ],
  },
];

export interface IndustrySearchProps {
  /** Render matched results inline in document flow instead of a floating desktop dropdown. */
  inlineResults?: boolean;
  /** Optional handler invoked when a user clicks a matched category card. */
  onSelectCategory?: (categoryValue: string) => void;
  className?: string;
}

export default function IndustrySearch({
  inlineResults = false,
  onSelectCategory,
  className = "",
}: IndustrySearchProps) {
  const inputId = useId();
  const [query, setQuery] = React.useState("");

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matches: { label: string; value: string; matchedExample: string | null }[] = [];

    industryTypeOptions.forEach((item) => {
      if (item.label.toLowerCase().includes(q)) {
        matches.push({ label: item.label, value: item.value, matchedExample: null });
        return;
      }

      let matchedExample = item.examples.find((ex) =>
        ex.toLowerCase().includes(q),
      );

      if (!matchedExample && q.includes(" ")) {
        const tokens = q.split(/\s+/).filter(Boolean);
        matchedExample = item.examples.find((ex) => {
          const exLower = ex.toLowerCase();
          return tokens.every((token) => exLower.includes(token));
        });
      }

      if (matchedExample) {
        matches.push({ label: item.label, value: item.value, matchedExample });
      }
    });

    return matches;
  }, [query]);

  return (
    <div className={`relative max-w-xl ${className}`}>
      <div className="relative">
        <label htmlFor={inputId} className="sr-only">
          Search your business type
        </label>
        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          id={inputId}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your business type (e.g. Shipping, Kirana, Cab service)..."
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-sm text-slate-800 placeholder:text-slate-400 shadow-sm focus:outline-none focus:border-[#7552da] focus:ring-2 focus:ring-[#7552da]/20 transition-colors"
        />
      </div>

      {query.trim() && (
        <div
          className={
            inlineResults
              ? "mt-3"
              : "mt-3 lg:absolute lg:left-0 lg:right-0 lg:top-full lg:z-30 lg:mt-2 lg:rounded-2xl lg:bg-white/95 lg:p-2 lg:shadow-2xl lg:backdrop-blur-md lg:border lg:border-slate-200/80"
          }
        >
          {results.length > 0 ? (
            <div className="space-y-2">
              {results.map((item) => {
                const body = (
                  <>
                    <span className="flex items-center gap-2 min-w-0">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        Yes!{" "}
                        {item.matchedExample ? (
                          <>
                            <strong>{item.matchedExample}</strong> businesses are supported under{" "}
                            <strong>{item.label}</strong>.
                          </>
                        ) : (
                          <>
                            Businesses like yours are supported under <strong>{item.label}</strong>.
                          </>
                        )}
                      </span>
                    </span>
                    {onSelectCategory && (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-green-800">
                        View <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </>
                );

                return onSelectCategory ? (
                  <button
                    key={`${item.value}-${item.matchedExample ?? "label"}`}
                    type="button"
                    onClick={() => onSelectCategory(item.value)}
                    className="w-full flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 hover:bg-green-100/80 px-4 py-3 text-left text-sm text-green-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {body}
                  </button>
                ) : (
                  <div
                    key={`${item.value}-${item.matchedExample ?? "label"}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
                  >
                    {body}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-700">
              We don&apos;t have a dedicated category for &quot;{query}&quot; yet — but our{" "}
              <strong>General</strong> tools work for almost any business type.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const QUICK_SEARCH_CHIPS = [
  "Kirana Store",
  "Gym & Fitness",
  "Real Estate",
  "Restaurant",
  "Courier",
  "Cab Service",
];

const normalizeSearchText = (text: string) =>
  text
    .toLowerCase()
    .replace(/[/&-]+/g, " ")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export interface SmartIndustrySearchProps {
  /** Optional handler invoked when a user picks a matched category or fallback General suite. */
  onSelectCategory?: (categoryValue: string) => void;
  className?: string;
}

/**
 * Enhanced industry search with multi-match results, cross-field/punctuation-insensitive
 * token matching, quick-pick chips, clear button, and actionable General fallback.
 */
export function SmartIndustrySearch({
  onSelectCategory,
  className = "",
}: SmartIndustrySearchProps) {
  const inputId = useId();
  const [query, setQuery] = React.useState("");

  const results = React.useMemo(() => {
    const normalizedQuery = normalizeSearchText(query);
    if (!normalizedQuery) return [];

    const tokens = normalizedQuery.split(" ").filter(Boolean);

    return industryTypeOptions
      .map((item) => {
        const normalizedLabel = normalizeSearchText(item.label);
        const labelDirectMatch = normalizedLabel.includes(normalizedQuery);

        const matchedExamples = item.examples.filter((ex) => {
          const normalizedEx = normalizeSearchText(ex);
          if (normalizedEx.includes(normalizedQuery)) return true;
          const combined = `${normalizedLabel} ${normalizedEx}`;
          return tokens.every((token) => combined.includes(token));
        });

        if (!labelDirectMatch && matchedExamples.length === 0) return null;

        return {
          label: item.label,
          value: item.value,
          labelDirectMatch,
          matchedExamples,
        };
      })
      .filter(
        (
          entry,
        ): entry is {
          label: string;
          value: string;
          labelDirectMatch: boolean;
          matchedExamples: string[];
        } => entry !== null,
      );
  }, [query]);

  return (
    <div className={`relative max-w-xl ${className}`}>
      <div className="relative">
        <label htmlFor={inputId} className="sr-only">
          Search your business type
        </label>
        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          id={inputId}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && query) {
              setQuery("");
            }
          }}
          placeholder="Search your business type (e.g. Gym, Real Estate, Kirana, Cab)..."
          className="w-full pl-11 pr-10 py-3 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-sm text-slate-800 placeholder:text-slate-400 shadow-sm focus:outline-none focus:border-[#7552da] focus:ring-2 focus:ring-[#7552da]/20 transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {!query.trim() && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 mr-1">Try:</span>
          {QUICK_SEARCH_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {query.trim() && (
        <div className="mt-3 max-h-[340px] overflow-y-auto space-y-2 pr-0.5">
          {results.length > 0 ? (
            results.map((item) => {
              const visibleExamples = item.matchedExamples.slice(0, 4);
              const extraCount = item.matchedExamples.length - visibleExamples.length;

              const content = (
                <div className="w-full flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-sm text-green-800">
                        Yes! Supported under <strong>{item.label}</strong>
                        {visibleExamples.length === 1 && !item.labelDirectMatch ? (
                          <>
                            {" "}
                            (<strong>{visibleExamples[0]}</strong>).
                          </>
                        ) : (
                          "."
                        )}
                      </p>
                      {(visibleExamples.length > 1 ||
                        (visibleExamples.length >= 1 && item.labelDirectMatch)) && (
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {visibleExamples.map((ex) => (
                            <span
                              key={ex}
                              className="inline-block rounded-md bg-white/80 border border-green-200/80 px-2 py-0.5 text-[11px] font-medium text-green-800"
                            >
                              {ex}
                            </span>
                          ))}
                          {extraCount > 0 && (
                            <span className="inline-block rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-green-700">
                              +{extraCount} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  {onSelectCategory && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-green-800 mt-0.5">
                      View <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              );

              return onSelectCategory ? (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => onSelectCategory(item.value)}
                  className="w-full rounded-xl border border-green-200 bg-green-50 hover:bg-green-100/80 px-4 py-3 text-left text-green-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {content}
                </button>
              ) : (
                <div
                  key={item.value}
                  className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-700"
                >
                  {content}
                </div>
              );
            })
          ) : (
            <div className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-800 flex flex-wrap items-center justify-between gap-3">
              <span>
                We don&apos;t have a dedicated category for &quot;{query.trim()}&quot; yet — but
                our <strong>General Business</strong> suite works for almost any workflow.
              </span>
              {onSelectCategory && (
                <button
                  type="button"
                  onClick={() => onSelectCategory("general")}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-orange-600 hover:bg-orange-700 px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  Open General Suite <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}