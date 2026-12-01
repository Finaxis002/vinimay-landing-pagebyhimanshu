"use client";

import React, { useState } from "react";
import {
  Truck,
  ArrowRight,
  Filter,
  Plus,
  FileText,
  Search,
  ChevronDown,
  MoreVertical,
  User,
  Weight,
  CheckCircle2,
  Clock,
  Navigation,
  Bot,
} from "lucide-react";

interface TripItem {
  id: string;
  from: string;
  to: string;
  distance: string;
  cargo: string;
  weight: string;
  totalAmount: string;
  advanceAmount: string;
  status: "Completed" | "In Transit" | "Dispatched" | "Draft" | "Delivered";
  statusColor: string;
  dispatchDate: string;
  deliveryDate: string;
  vehicleType: string;
  vehicleNumber: string;
  driverName: string;
}

const TRIPS_DATA: TripItem[] = [
  {
    id: "TTTR10260001",
    from: "Bhopal Junction",
    to: "Delhi Junction",
    distance: "779 km",
    cargo: "Steel Rods",
    weight: "4,545 kg",
    totalAmount: "₹9,448.00",
    advanceAmount: "₹5,748.00",
    status: "Completed",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dispatchDate: "26 Oct 2026",
    deliveryDate: "28 Oct 2026",
    vehicleType: "TRUCK",
    vehicleNumber: "MP-04-HE-8821",
    driverName: "Ramesh Driver",
  },
  {
    id: "TTTR10260002",
    from: "Indore Logistics Hub",
    to: "Mumbai Nhava Sheva",
    distance: "585 km",
    cargo: "Textiles & Garments",
    weight: "8,200 kg",
    totalAmount: "₹18,500.00",
    advanceAmount: "₹10,000.00",
    status: "In Transit",
    statusColor: "bg-blue-50 text-blue-700 border-blue-200",
    dispatchDate: "28 Oct 2026",
    deliveryDate: "30 Oct 2026",
    vehicleType: "EICHER",
    vehicleNumber: "MP-09-KA-4412",
    driverName: "Suresh Yadav",
  },
  {
    id: "TTTR10260003",
    from: "Ahmedabad GIDC",
    to: "Jaipur Industrial",
    distance: "670 km",
    cargo: "Ceramic & Sanitary",
    weight: "12,400 kg",
    totalAmount: "₹24,800.00",
    advanceAmount: "₹15,000.00",
    status: "Dispatched",
    statusColor: "bg-purple-50 text-purple-700 border-purple-200",
    dispatchDate: "29 Oct 2026",
    deliveryDate: "01 Nov 2026",
    vehicleType: "TATA 16-WHEELER",
    vehicleNumber: "GJ-01-TC-9031",
    driverName: "Vikram Singh",
  },
  {
    id: "TTTR10260004",
    from: "Nagpur Logistics Park",
    to: "Hyderabad Junction",
    distance: "502 km",
    cargo: "Agricultural Produce",
    weight: "6,800 kg",
    totalAmount: "₹14,200.00",
    advanceAmount: "₹8,500.00",
    status: "Draft",
    statusColor: "bg-slate-100 text-slate-700 border-slate-200",
    dispatchDate: "30 Oct 2026",
    deliveryDate: "02 Nov 2026",
    vehicleType: "CONTAINER",
    vehicleNumber: "MH-31-AP-6677",
    driverName: "Mahesh Verma",
  },
  {
    id: "TTTR10260005",
    from: "Raipur Steel Yard",
    to: "Kolkata Haldia Port",
    distance: "830 km",
    cargo: "Industrial Billets",
    weight: "16,500 kg",
    totalAmount: "₹32,600.00",
    advanceAmount: "₹20,000.00",
    status: "Delivered",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dispatchDate: "24 Oct 2026",
    deliveryDate: "27 Oct 2026",
    vehicleType: "TRAILER",
    vehicleNumber: "CG-04-LT-1290",
    driverName: "Gurpreet Singh",
  },
];

export function TripsScreen() {
  const [activeSubTab, setActiveSubTab] = useState<"trips" | "invoices">("trips");

  return (
    <div className="relative space-y-2.5 text-slate-800 text-left cursor-default select-none pb-2">
      {/* 1. Page Title & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Trips</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-[#7c5cfc]">
              Fleet &amp; Logistics
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Filter by Date Button */}
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-[10.5px] hover:bg-slate-50 shadow-2xs transition-colors"
          >
            <Filter className="w-3 h-3 text-slate-500" />
            <span>Filter by date</span>
          </button>

          {/* Add Trip (Emerald Green) */}
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#00A968] hover:bg-[#009259] text-white font-bold text-[10.5px] shadow-sm shadow-emerald-600/25 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Trip</span>
          </button>

          {/* Create Trip Invoice (Purple Outline) */}
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#7c5cfc]/60 text-[#7c5cfc] font-bold text-[10.5px] hover:bg-purple-50/50 shadow-2xs transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Create Trip Invoice</span>
          </button>
        </div>
      </div>

      {/* 2. Sub-Tabs & Search Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 bg-white p-1.5 rounded-xl border border-slate-200/90 shadow-2xs">
        {/* Sub-Tabs: Trips vs Trip Invoices */}
        <div className="flex items-center gap-1 bg-slate-100/80 p-0.5 rounded-lg text-[10px]">
          <button
            type="button"
            onClick={() => setActiveSubTab("trips")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-bold transition-all ${
              activeSubTab === "trips"
                ? "bg-white text-[#7c5cfc] shadow-2xs"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <Truck className="w-3 h-3 text-[#7c5cfc]" />
            <span>Trips</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab("invoices")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-bold transition-all ${
              activeSubTab === "invoices"
                ? "bg-white text-[#7c5cfc] shadow-2xs"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <FileText className="w-3 h-3 text-slate-400" />
            <span>Trip Invoices</span>
          </button>
        </div>

        {/* Right Search & Status Filter */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-60">
            <Search className="w-3 h-3 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              readOnly
              value=""
              placeholder="Filter by trip, vehicle, driver, or party..."
              className="w-full pl-7 pr-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] text-slate-700 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-semibold text-slate-700 shrink-0">
            <span>Status: All</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </div>
        </div>
      </div>

      {/* 3. Authentic Data Table */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse text-[10px]">
            {/* Table Header */}
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-bold text-[9.5px]">
                <th className="py-2 px-3">Trip Details</th>
                <th className="py-2 px-3">Route</th>
                <th className="py-2 px-3">Cargo</th>
                <th className="py-2 px-3 text-right">Amount</th>
                <th className="py-2 px-3 text-center">Status</th>
                <th className="py-2 px-3">Dates</th>
                <th className="py-2 px-3">Vehicle &amp; Driver</th>
                <th className="py-2 px-2 text-center w-6"></th>
              </tr>
            </thead>

            {/* Table Rows */}
            <tbody className="divide-y divide-slate-100">
              {TRIPS_DATA.map((trip) => (
                <tr
                  key={trip.id}
                  className="hover:bg-slate-50/60 transition-colors group"
                >
                  {/* Trip Details */}
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-purple-50 border border-purple-200/70 text-[#7c5cfc] flex items-center justify-center shrink-0">
                        <Truck className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="font-black text-slate-900 block font-mono text-[10.5px]">
                          {trip.id}
                        </span>
                        <span className="inline-block px-1.5 py-0.2 rounded border border-slate-200 text-[8px] text-slate-500 font-semibold uppercase">
                          Trip
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Route */}
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-900">
                        {trip.from}
                      </span>
                      <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="font-bold text-slate-900">
                        {trip.to}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[8.5px] text-slate-400 mt-0.5 font-medium">
                      <Navigation className="w-2.5 h-2.5 text-[#7c5cfc]" />
                      <span>{trip.distance}</span>
                    </div>
                  </td>

                  {/* Cargo */}
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span className="font-bold text-slate-800 block text-[10px]">
                      {trip.cargo}
                    </span>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold text-[8px] mt-0.5 border border-blue-100">
                      <Weight className="w-2.5 h-2.5" />
                      <span>{trip.weight}</span>
                    </span>
                  </td>

                  {/* Amount & Advance */}
                  <td className="py-2.5 px-3 text-right whitespace-nowrap">
                    <span className="font-extrabold text-[#00A968] block font-mono text-[11px]">
                      {trip.totalAmount}
                    </span>
                    <span className="text-[8.5px] text-slate-500 font-mono">
                      Adv: {trip.advanceAmount}
                    </span>
                  </td>

                  {/* Status Badge */}
                  <td className="py-2.5 px-3 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[8.5px] font-bold ${trip.statusColor}`}
                    >
                      {trip.status === "Completed" && (
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                      )}
                      {trip.status === "In Transit" && (
                        <Truck className="w-2.5 h-2.5 text-blue-600 animate-pulse" />
                      )}
                      {trip.status === "Dispatched" && (
                        <Clock className="w-2.5 h-2.5 text-purple-600" />
                      )}
                      {trip.status === "Draft" && (
                        <FileText className="w-2.5 h-2.5 text-slate-500" />
                      )}
                      {trip.status === "Delivered" && (
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                      )}
                      <span>{trip.status}</span>
                    </span>
                  </td>

                  {/* Dates */}
                  <td className="py-2.5 px-3 whitespace-nowrap text-[9px] text-slate-600">
                    <div className="flex items-center gap-1 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>P {trip.dispatchDate}</span>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-slate-400 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      <span>P {trip.deliveryDate}</span>
                    </div>
                  </td>

                  {/* Vehicle & Driver */}
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-[9.5px] font-bold text-slate-800">
                      <Truck className="w-3 h-3 text-slate-500" />
                      <span>{trip.vehicleType}</span>
                      <span className="text-slate-400 font-mono text-[8.5px]">
                        ({trip.vehicleNumber})
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[8.5px] text-slate-500 mt-0.5 font-medium">
                      <User className="w-2.5 h-2.5 text-slate-400" />
                      <span>{trip.driverName}</span>
                    </div>
                  </td>

                  {/* Options */}
                  <td className="py-2.5 px-2 text-center text-slate-400">
                    <MoreVertical className="w-3.5 h-3.5 mx-auto group-hover:text-slate-700 transition-colors" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 4. Table Pagination Footer */}
        <div className="px-3 py-2 bg-slate-50/70 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[9.5px] text-slate-600">
          <div>
            Showing <b className="text-slate-800">1-5</b> of{" "}
            <b className="text-slate-800">48</b> items
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span>Rows per page:</span>
              <span className="px-1.5 py-0.5 rounded border border-slate-200 bg-white font-semibold flex items-center gap-1">
                20
                <ChevronDown className="w-2.5 h-2.5 text-slate-400" />
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                className="px-2 py-0.5 rounded border border-slate-200 bg-white text-slate-400 cursor-not-allowed"
              >
                &lt; Previous
              </button>
              <button
                type="button"
                className="w-5 h-5 rounded bg-[#7c5cfc] text-white font-bold flex items-center justify-center shadow-2xs"
              >
                1
              </button>
              <button
                type="button"
                className="w-5 h-5 rounded hover:bg-slate-100 text-slate-700 font-semibold flex items-center justify-center"
              >
                2
              </button>
              <button
                type="button"
                className="w-5 h-5 rounded hover:bg-slate-100 text-slate-700 font-semibold flex items-center justify-center"
              >
                3
              </button>
              <button
                type="button"
                className="px-2 py-0.5 rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              >
                Next &gt;
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Vinimay Bot Badge (matching bottom right of screenshot) */}
      <div className="absolute -bottom-1 -right-1 z-30 pointer-events-none">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7c5cfc] to-[#584FB2] text-white flex items-center justify-center shadow-lg shadow-purple-600/40 ring-2 ring-white">
          <Bot className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
