import React from "react";
import { Layout } from "antd";
import DashboardSidebar from "@/app/components/dashboard/dashboard-sidebar";
import DashboardContent from "../components/dashboard/dashboard-content";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <DashboardSidebar />

      <Layout>
        <DashboardContent>{children}</DashboardContent>
      </Layout>
    </Layout>
  );
}
