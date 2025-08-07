import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { useState } from "react";

export default function Layout() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <>
      <div className="flex min-h-screen">
        {/* ส่งสถานะและฟังก์ชัน toggle ไปให้ Sidebar */}
        <Sidebar isOpen={isSidebarOpen} />
        <div className="flex-1 flex flex-col">
          {/* ส่งฟังก์ชัน toggle ไปให้ Navbar เพื่อให้ปุ่มเรียก toggle */}
          <Navbar
            onToggleSidebar={toggleSidebar}
            isSidebarOpen={isSidebarOpen}
          />
          <div className=" flex-1 overflow-auto">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}
