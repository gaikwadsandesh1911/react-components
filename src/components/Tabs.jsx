import { useState } from "react";

const tabs = [
  {
    id: "overview",
    label: "Overview",
    content: "This is the overview section.",
  },
  {
    id: "details",
    label: "Details",
    content: "Here you can see product details.",
  },
  {
    id: "reviews",
    label: "Reviews",
    content: "Here you can see customer reviews.",
  },
];

export default function Tabs() {

  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="p-4 bg-gray-100">

      <div className="max-w-md p-4">

        <h1 className="text-2xl mb-10">Tabs</h1>

        {/* tab label */}
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-3xl text-white ${activeTab == tab.id ? 'bg-blue-600' : 'bg-gray-500'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* active tab content */}
        <div className="my-3 p-4 border border-gray-300 rounded-lg">
          {tabs.map((tab) => (
            <div key={tab.id}>
              {activeTab == tab.id ? (
                <div>
                  <h2 className="text-xl">{tab.label}</h2>
                  <p className="text-lg">{tab.content}</p>
                </div>
              ) : null}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
