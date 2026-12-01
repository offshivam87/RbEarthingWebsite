"use client";

import { useRef, useState } from "react";
import { Building2, Phone, Mail, Clock, MapPin, Navigation } from "lucide-react";
import { locations, getMapEmbedUrl, getDirectionsUrl } from "@/lib/locations";

export default function LocationsSection() {
    const [activeId, setActiveId] = useState(locations[0]?.id);
    const mapRef = useRef(null);
    const active = locations.find((l) => l.id === activeId) ?? locations[0];

    if (!active) return null;

    const selectLocation = (id, scrollToMap = false) => {
        setActiveId(id);
        // On small screens the map sits below the cards, so bring it into view.
        if (
            scrollToMap &&
            mapRef.current &&
            window.matchMedia("(max-width: 1023px)").matches
        ) {
            mapRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <div>
            <div className="mb-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/60 bg-blue-50/80 px-3 py-1 text-xs font-medium text-blue-500 sm:text-sm">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
                    <span>Reach Us</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Our Offices
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-500">
                    Visit or contact any of our locations. Click an office to
                    see it on the map.
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                {/* Location cards */}
                <div className="grid grid-cols-1 content-start gap-4 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2 lg:col-span-7">
                    {locations.map((loc) => {
                        const isActive = loc.id === active.id;
                        return (
                            <div
                                key={loc.id}
                                role="button"
                                tabIndex={0}
                                aria-pressed={isActive}
                                aria-label={`Show ${loc.name} on map`}
                                onClick={() => selectLocation(loc.id, true)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        selectLocation(loc.id, true);
                                    }
                                }}
                                className={`relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white p-5 text-left shadow-lg shadow-slate-200/50 outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#00a2e8] sm:p-6 ${
                                    isActive
                                        ? "border-[#00a2e8] ring-2 ring-[#00a2e8]/20"
                                        : "border-slate-100 hover:-translate-y-1 hover:shadow-xl"
                                }`}
                            >
                                <div
                                    className={`absolute left-0 top-0 h-1 w-full transition-colors ${
                                        isActive
                                            ? "bg-gradient-to-r from-[#00a2e8] to-cyan-400"
                                            : "bg-gradient-to-r from-[#003a6b] to-[#00264d]"
                                    }`}
                                />

                                <div className="mb-3 flex items-start justify-between gap-3">
                                    <div
                                        className={`inline-flex rounded-xl p-2.5 transition-colors ${
                                            isActive
                                                ? "bg-[#00a2e8] text-white"
                                                : "bg-blue-50 text-[#00638d]"
                                        }`}
                                    >
                                        <Building2 className="h-5 w-5" />
                                    </div>
                                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                                        {loc.type}
                                    </span>
                                </div>

                                <h3 className="text-base font-bold text-slate-900">
                                    {loc.name}
                                </h3>

                                <ul className="mt-3 flex-1 space-y-2 text-sm text-slate-600">
                                    <li className="flex gap-2">
                                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                                        <span>
                                            {loc.address.map((line) => (
                                                <span key={line} className="block">
                                                    {line}
                                                </span>
                                            ))}
                                        </span>
                                    </li>
                                    {loc.phones?.length > 0 && (
                                        <li className="flex gap-2">
                                            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                                            <span className="flex flex-col">
                                                {loc.phones.map((p) => (
                                                    <a
                                                        key={p}
                                                        href={`tel:${p.replace(/[^\d+]/g, "")}`}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="font-medium text-[#00638d] hover:underline"
                                                    >
                                                        {p}
                                                    </a>
                                                ))}
                                            </span>
                                        </li>
                                    )}
                                    {loc.emails?.length > 0 && (
                                        <li className="flex gap-2">
                                            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                                            <span className="flex min-w-0 flex-col">
                                                {loc.emails.map((em) => (
                                                    <a
                                                        key={em}
                                                        href={`mailto:${em}`}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="break-all font-medium text-[#00638d] hover:underline"
                                                    >
                                                        {em}
                                                    </a>
                                                ))}
                                            </span>
                                        </li>
                                    )}
                                    {loc.hours && (
                                        <li className="flex gap-2">
                                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                                            <span>{loc.hours}</span>
                                        </li>
                                    )}
                                </ul>

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                                    <span
                                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                                            isActive ? "text-[#00a2e8]" : "text-slate-400"
                                        }`}
                                    >
                                        <MapPin className="h-3.5 w-3.5" />
                                        {isActive ? "Showing on map" : "Click to view on map"}
                                    </span>
                                    <a
                                        href={getDirectionsUrl(loc)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                                    >
                                        <Navigation className="h-3.5 w-3.5" />
                                        Directions
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Map for the selected location – beside the cards on desktop */}
                <div className="lg:col-span-5">
                    <div
                        ref={mapRef}
                        className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 lg:sticky lg:top-24"
                    >
                        <div className="bg-gradient-to-r from-[#003a6b] to-[#00264d] px-5 py-4">
                            <div className="flex min-w-0 items-center gap-2">
                                <MapPin className="h-5 w-5 shrink-0 text-cyan-300" />
                                <h3 className="truncate text-base font-semibold text-white sm:text-lg">
                                    {active.name}
                                </h3>
                            </div>

                            {/* Quick switcher */}
                            <div className="-mx-1 mt-3 flex gap-1.5 overflow-x-auto px-1 pb-1">
                                {locations.map((loc) => (
                                    <button
                                        key={loc.id}
                                        type="button"
                                        onClick={() => selectLocation(loc.id)}
                                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                                            loc.id === active.id
                                                ? "bg-white text-[#003a6b]"
                                                : "bg-white/10 text-blue-100 hover:bg-white/20"
                                        }`}
                                    >
                                        {loc.city || loc.type}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <iframe
                            key={active.id}
                            src={getMapEmbedUrl(active)}
                            width="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            title={`${active.name} location map`}
                            className="h-72 w-full sm:h-96 lg:h-[460px]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
