"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Layout, Menu, Typography } from "antd";
import {
  FileSearchOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import Image from "antd/lib/image";

import styles from "./dashboard-sidebar.module.css";

const { Sider } = Layout;
const { Text } = Typography;

const menuItems: MenuProps["items"] = [
  {
    key: "/orders/new",
    icon: <PlusOutlined />,
    label: "Crear orden",
  },
  {
    key: "/orders/history",
    icon: <FileSearchOutlined />,
    label: "Historial",
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const selectedKey =
    menuItems
      ?.map((item) => item?.key as string)
      .find((key) => pathname.startsWith(key)) ?? "";

  const handleMenuClick: MenuProps["onClick"] = ({ key }) => {
    router.push(key);
  };

  return (
    <Sider width={260} breakpoint="lg" collapsedWidth={0} className={styles.sider}>
      {/* Application Logo */}
      <div style={{ padding: "24px 20px", textAlign: "center" }}>
        <Image src="/boxful.svg" alt="Boxful Logo" width={200} preview={false} />
      </div>

      <Typography.Text className={styles.menuTitle}>MENÚ</Typography.Text>

      <Menu
        mode="inline"
        selectedKeys={[selectedKey]}
        onClick={handleMenuClick}
        className={styles.menu}
        classNames={{
          root: styles.menu,
          item: styles.menuItem
        }}
        items={menuItems}
      >
      </Menu>
    </Sider>
  );
}
