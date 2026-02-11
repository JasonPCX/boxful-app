import { Flex, Image } from "antd";
import React from "react";
import styles from "./layout.module.css";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Flex className={styles.container}>
      <div className={styles.contentSection}>
        <div className={styles.formWrapper}>{children}</div>
      </div>
      <div className={styles.imageSection}>
        <Image
          src="/image.jpg"
          alt="Auth Illustration"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </Flex>
  );
}
