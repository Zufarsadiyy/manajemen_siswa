"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY}px`);
  };

  return (
    <div
      className="app-shell relative isolate min-h-screen overflow-x-hidden bg-white text-gray-800"
      onPointerMove={handlePointerMove}
    >
      <div className="ambient-layer pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="cursor-spotlight" />
      </div>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="relative z-10 lg:pl-64 min-h-screen">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main key={pathname} className="page-stage min-h-[calc(100vh-5rem)] bg-white/90">
          {children}
        </main>
      </div>
    </div>
  );
}
