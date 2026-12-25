import { useState } from "react";

const navItems = [
  { name: "Overview", icon: "📊" },
  { name: "Users", icon: "👥" },
  { name: "Products", icon: "📦" },
  { name: "Settings", icon: "⚙️" },
];

const stats = [
  { id: 1, title: "Total Users", value: "1,250", category: "users" },
  { id: 2, title: "Revenue", value: "$12,500", category: "revenue" },
  { id: 3, title: "Orders", value: "850", category: "orders" },
  { id: 4, title: "Products", value: "320", category: "products" },
];

function DashboardCard({ title, value }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold mt-2">{value}</h2>
    </div>
  );
}

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("Overview");
  function handleNavigation(page) {
    setActivePage(page);
    setIsSidebarOpen(false);
  }
  return (
    <div className="min-h-screen bg-gray-100">
      {/* header */}
      <header className="flex items-center justify-between p-4 shadow">
        <div className="flex items-center gap-2">
          <div
            className="md:hidden"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            ☰
          </div>
          <h1 className="text-lg font-semibold">Admin Dashboard</h1>
        </div>
        <div>
          <h2 className="w-9 h-9 rounded-full bg-blue-600 flex justify-center items-center text-white">
            S
          </h2>
        </div>
      </header>
      {/* main */}
      <div className="flex">
        {isSidebarOpen && (
          <div
            className="fixed inset-0 md:hidden bg-black/40 z-30"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}
        <aside
          className={`p-4 w-64 h-screen fixed left-0 md:static z-40 bg-gray-500 transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        >
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <div key={item.name} onClick={() => handleNavigation(item.name)}>
                {item.icon} {item.name}
              </div>
            ))}
          </div>
        </aside>
        <main className="p-4 flex-1 bg-amber-600">
          <div className="mb-8">{activePage}</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 ">
            {stats.map((item) => (
              <DashboardCard
                key={item.id}
                title={item.title}
                value={item.value}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
