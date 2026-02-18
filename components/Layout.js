"use client";

import { useState, useEffect } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({
  children,
  hideSidebar = false,
  compact = false,
  containerClass = "max-w-4xl",
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("sidebarCollapsed");
      if (stored !== null) setCollapsed(stored === "1");
    } catch (e) {
      // ignore
    }
  }, []);

  function toggleCollapse() {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("sidebarCollapsed", next ? "1" : "0");
      } catch (e) {}
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-muted flex">
      {!hideSidebar && (
        <Sidebar
          collapsed={compact || collapsed}
          mobileOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col">
        <Header
          onToggleSidebar={() => setMobileOpen((v) => !v)}
          onCollapseToggle={toggleCollapse}
          collapsed={collapsed}
        />

        <main className="flex-1 overflow-auto p-6">
          <div className={`mx-auto w-full ${containerClass}`}>{children}</div>
        </main>
      </div>
    </div>
  );
}
