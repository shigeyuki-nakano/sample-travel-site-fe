"use client";

import { useState } from "react";
import SearchBar from "@/components/search/SearchBar";
import NavTabs from "@/components/layout/NavTabs";

export default function Header() {
  const [activeTab, setActiveTab] = useState<"stay" | "experience" | "service">("stay");

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-airbnb-border shadow-sm">
      {/* Top row: logo / search / user menu */}
      <div className="max-w-screen-xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="/" className="flex-shrink-0 flex items-center gap-1 text-airbnb-red">
          <svg viewBox="0 0 32 32" className="w-8 h-8 fill-current" aria-hidden="true">
            <path d="M16 0C7.163 0 0 7.163 0 16s7.163 16 16 16 16-7.163 16-16S24.837 0 16 0zm0 4c1.474 0 2.678 1.204 2.678 2.678 0 1.105-.672 2.055-1.638 2.47l3.478 6.196a7.94 7.94 0 0 1 3.404 2.56l3.024-1.748a2.67 2.67 0 0 1-.268-1.156C26.678 13.796 27.882 15 29.356 15c1.474 0 2.678-1.204 2.678-2.678C32 10.848 30.796 9.644 29.322 9.644c-.98 0-1.834.528-2.298 1.318l-3.024 1.748A7.946 7.946 0 0 1 24 16c0 .684-.088 1.348-.252 1.982l3.028 1.75c.464-.79 1.318-1.318 2.298-1.318 1.474 0 2.678 1.204 2.678 2.678 0 1.474-1.204 2.678-2.678 2.678-1.104 0-2.054-.672-2.47-1.638l-3.028-1.75A7.973 7.973 0 0 1 19.04 23.2l1.284 3.524c.222-.038.45-.058.682-.058 1.474 0 2.678 1.204 2.678 2.678C23.684 30.818 22.48 32 21.006 32c-1.474 0-2.678-1.204-2.678-2.678 0-.98.528-1.834 1.318-2.298L18.36 23.5A7.935 7.935 0 0 1 16 24a7.935 7.935 0 0 1-2.36-.5l-1.286 3.524c.79.464 1.318 1.318 1.318 2.298C13.672 30.796 12.468 32 10.994 32S8.316 30.796 8.316 29.322c0-1.474 1.204-2.678 2.678-2.678.232 0 .46.02.682.058L12.96 23.2a7.973 7.973 0 0 1-4.538-2.848L5.394 22.1c.79.464 1.318 1.318 1.318 2.298 0 1.474-1.204 2.678-2.678 2.678C2.56 27.076 1.356 25.872 1.356 24.398c0-1.474 1.204-2.678 2.678-2.678.98 0 1.834.528 2.298 1.318l3.028-1.75A7.946 7.946 0 0 1 9.108 18c0-.684.088-1.348.252-1.982L6.332 14.268c-.464.79-1.318 1.318-2.298 1.318C2.56 15.586 1.356 14.382 1.356 12.908c0-1.474 1.204-2.678 2.678-2.678 1.474 0 2.678 1.204 2.678 2.678 0 .42-.098.818-.268 1.156l3.024 1.748a7.94 7.94 0 0 1 3.404-2.56L16.16 6.856A2.676 2.676 0 0 1 13.322 4.678C13.322 3.204 14.526 2 16 2V0v4z" />
          </svg>
          <span className="text-xl font-bold hidden md:block">TravelStay</span>
        </a>

        {/* Search bar (desktop) */}
        <div className="flex-1 max-w-2xl hidden md:block">
          <SearchBar />
        </div>

        {/* User menu */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href="#"
            className="hidden md:block text-sm font-semibold px-4 py-2 rounded-full hover:bg-airbnb-light transition-colors"
          >
            ホストになる
          </a>
          <button className="flex items-center gap-2 border border-airbnb-border rounded-full px-3 py-2 hover:shadow-md transition-shadow">
            {/* Hamburger */}
            <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 3h14M1 8h14M1 13h14" strokeLinecap="round" />
            </svg>
            {/* User icon */}
            <svg viewBox="0 0 32 32" className="w-7 h-7 fill-airbnb-gray" aria-hidden="true">
              <path d="M16 0C7.163 0 0 7.163 0 16s7.163 16 16 16 16-7.163 16-16S24.837 0 16 0zm0 6a5 5 0 1 1 0 10A5 5 0 0 1 16 6zm0 22c-4.418 0-8.418-1.79-11.314-4.686C6.36 20.62 9.994 19 16 19s9.64 1.62 11.314 3.314C24.418 25.21 20.418 27 16 27z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile search bar */}
      <div className="md:hidden px-4 pb-3">
        <SearchBar />
      </div>

      {/* Navigation tabs */}
      <NavTabs activeTab={activeTab} onTabChange={setActiveTab} />
    </header>
  );
}
