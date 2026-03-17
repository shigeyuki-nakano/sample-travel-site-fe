"use client";

type Tab = "stay" | "experience" | "service";

interface NavTabsProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs: { id: Tab; label: string }[] = [
  { id: "stay", label: "宿泊" },
  { id: "experience", label: "体験" },
  { id: "service", label: "サービス" },
];

export default function NavTabs({ activeTab, onTabChange }: NavTabsProps) {
  return (
    <nav className="max-w-screen-xl mx-auto px-6 flex gap-6 border-t border-airbnb-border">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === tab.id
              ? "border-airbnb-dark text-airbnb-dark"
              : "border-transparent text-airbnb-gray hover:text-airbnb-dark"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
