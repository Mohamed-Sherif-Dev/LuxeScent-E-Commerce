
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen flex bg-[#0b0b0b] text-white">
      {/* Sidebar */}
      <aside className="w-72 bg-[#0f0f10] border-r border-white/6 min-h-screen">
        <Sidebar />
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        <div className="max-w-[1200px] mx-auto">
          {/* put consistent top padding / heading area if needed */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;