"use client";

import React from "react";
import { Layout } from "antd";
import styles from "./dashboard-content.module.css";

const { Content } = Layout;

export default function DashboardContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Layout>
      <Content
        className={styles.dashboardContent}
      >
        {children}
      </Content>
    </Layout>
  );
}
