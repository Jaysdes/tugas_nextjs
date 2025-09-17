"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { UserCircle, Search, Moon, Sun, Settings } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

export default function Page() {
  const [resources, setResources] = useState([
    { name: "Snapchat", active: true },
    { name: "Behance", active: false },
    { name: "Dribbble", active: true },
    { name: "Instagram", active: false },
  ]);

  const [activeTab, setActiveTab] = useState("Activity");
  const [darkMode, setDarkMode] = useState(false);

  const data = [
    { name: "21 Sept", value: 2 },
    { name: "22 Sept", value: 4 },
    { name: "23 Sept", value: 3 },
    { name: "24 Sept", value: 6 },
    { name: "25 Sept", value: 5 },
    { name: "26 Sept", value: 7 },
    { name: "27 Sept", value: 4 },
  ];

  const tabs = ["All", "Activity", "Protection", "Update", "Resources"];

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode === "true") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("darkMode", "false");
    }
  }, [darkMode]);

  return (
    <div className="bg-[var(--background)] text-[var(--foreground)] min-h-screen transition-colors duration-500">
      <div className="flex">
        {/* SIDEBAR */}
        <aside className="w-20 flex flex-col items-center py-6 bg-[var(--card)] text-[var(--card-foreground)] rounded-3xl shadow-md transition-colors duration-500">
          <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center mb-10">
            <span className="text-white font-bold">Z</span>
          </div>
          <div className="flex-1 flex flex-col gap-6">
            <button className="hover:text-gray-500 transition-colors duration-500">
              <UserCircle />
            </button>
            <button className="hover:text-gray-500 transition-colors duration-500">
              <Settings />
            </button>
          </div>
          <div className="mt-auto mb-4">
            <Image
              src="/re.jpg"
              alt="User"
              width={40}
              height={40}
              className="rounded-full border"
            />
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1 flex flex-col gap-6 px-6 transition-colors duration-500">
          {/* NAVBAR */}
        <header className="sticky top-0 z-50 flex justify-between items-center bg-[var(--card)] text-[var(--card-foreground)] rounded-3xl px-6 py-3 shadow-sm transition-colors duration-500">
        {/* Search */}
        <div className="flex items-center bg-[var(--card)] text-[var(--card-foreground)] px-4 py-2 rounded-full w-96 transition-colors duration-500 shadow-sm">
          <Search className="w-4 h-4" />
         <input
             type="text"
             placeholder="Search..."
             className="ml-2 bg-transparent outline-none text-sm w-full placeholder:text-gray-400"
            />
        </div>


            {/* Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors duration-500"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-yellow-400" />
                ) : (
                  <Moon className="w-4 h-4 text-black" />
                )}
              </button>
              <button className="px-4 py-2 rounded-full text-xs bg-green-100 text-green-700">
                Online
              </button>
              <div className="flex items-center gap-2">
                <Image
                  src="/re.jpg"
                  alt="Profile"
                  width={36}
                  height={36}
                  className="rounded-full border"
                />
                <span className="text-sm font-medium">Jayadi Dinata</span>
              </div>
            </div>
          </header>

          {/* Page CONTENT */}
          <section className="grid grid-cols-12 gap-6">
            {/* LEFT BIG PANEL */}
            <div className="col-span-9 flex flex-col gap-6">
              <div className="bg-[var(--card)] text-[var(--card-foreground)] rounded-3xl p-6 shadow-sm transition-colors duration-500">
                <h2 className="text-xl font-semibold">Verification stats</h2>
                <div className="flex gap-12 mt-4">
                  <div>
                    <p className="text-sm">You have been online</p>
                    <p className="text-2xl font-bold">124</p>
                  </div>
                  <div>
                    <p className="text-sm">This month you visited</p>
                    <p className="text-2xl font-bold">315</p>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-3 mt-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-1.5 rounded-full text-sm transition-colors duration-500 ${
                        activeTab === tab
                          ? "bg-black text-white"
                          : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Chart */}
                <div className="mt-6 h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                      <XAxis dataKey="name" stroke={darkMode ? "#fff" : "#000"} />
                      <YAxis stroke={darkMode ? "#fff" : "#000"} />
                      <Bar
                        dataKey="value"
                        fill={darkMode ? "#60a5fa" : "#000"}
                        radius={8}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* SMALL CARDS */}
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-[var(--card)] text-[var(--card-foreground)] rounded-3xl p-6 shadow-sm transition-colors duration-500">
                  <h3 className="font-semibold mb-2">Most used</h3>
                  <div className="flex gap-4">
                    {[72, 52, 36, 27, 20].map((v, i) => (
                      <div key={i} className="flex flex-col items-center">
                        <div className="w-6 h-20 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden flex items-end transition-colors duration-500">
                          <div
                            className="w-full bg-purple-400"
                            style={{ height: `${v}%` }}
                          ></div>
                        </div>
                        <span className="text-xs mt-1">{v}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[var(--card)] text-[var(--card-foreground)] rounded-3xl p-6 shadow-sm transition-colors duration-500">
                  <h3 className="font-semibold mb-2">Protection</h3>
                  <p className="text-sm">Account protection</p>
                  <div className="mt-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3 transition-colors duration-500">
                    <div className="bg-green-500 h-3 rounded-full w-1/4"></div>
                  </div>
                  <p className="text-xs mt-2">23% protection</p>
                </div>

                <div className="bg-[var(--card)] text-[var(--card-foreground)] rounded-3xl p-6 shadow-sm transition-colors duration-500">
                  <h3 className="font-semibold mb-2">Update</h3>
                  <Image
                    src="/hoodie.jpg"
                    alt="AI verification"
                    width={120}
                    height={120}
                    className="rounded-xl"
                  />
                  <p className="text-sm mt-2">Verification by AI</p>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="col-span-3 flex flex-col gap-6">
              {/* Add user */}
              <div className="bg-[var(--card)] text-[var(--card-foreground)] rounded-3xl p-6 shadow-sm flex flex-col items-center transition-colors duration-500">
                <UserCircle className="w-16 h-16" />
                <p className="mt-4 font-medium">Add user</p>
                <p className="text-xs">You can add 2 users</p>
                <button className="mt-4 px-4 py-2 rounded-full bg-gray-900 text-white text-sm">
                  + Add
                </button>
              </div>

              {/* Resources */}
              <div className="bg-[var(--card)] text-[var(--card-foreground)] rounded-3xl p-6 shadow-sm transition-colors duration-500">
                <h3 className="font-semibold mb-4">Resources</h3>
                {resources.map((r, i) => (
                  <div key={i} className="flex justify-between items-center mb-2">
                    <span>{r.name}</span>
                    <input
                      type="checkbox"
                      checked={r.active}
                      onChange={() => {
                        const updated = [...resources];
                        updated[i].active = !updated[i].active;
                        setResources(updated);
                      }}
                      className="w-4 h-4"
                    />
                  </div>
                ))}
              </div>

              {/* Expand plan */}
              <div className="bg-black dark:bg-gray-700 text-white rounded-3xl p-6 shadow-sm transition-colors duration-500">
                <p className="text-sm">Expand your possibilities</p>
                <p className="mt-2 text-xs text-gray-300">
                  Upgrade your plan and expand your account.
                </p>
                <div className="mt-4 w-full bg-gray-800 rounded-full h-3">
                  <div className="bg-white h-3 rounded-full w-1/3"></div>
                </div>
                <button className="mt-4 px-4 py-2 rounded-full bg-white text-black text-sm">
                  More info
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
