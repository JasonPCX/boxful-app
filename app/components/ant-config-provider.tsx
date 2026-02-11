import React from "react";
import { ConfigProvider, App } from "antd";
import esES from "antd/locale/es_ES";

type ThemeData = {
  // borderRadius: number;
  // colorPrimary: string;
  Button?: {
    colorPrimary: string;
    algorithm?: boolean;
  };
};

const defaultData: ThemeData = {
  // borderRadius: 6,
  // colorPrimary: '#1677ff',
  Button: {
    colorPrimary: "#3149CA",
  },
};

export default function AntConfigProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConfigProvider
      locale={esES}
      theme={{
        components: {
          Button: {
            colorPrimary: defaultData.Button?.colorPrimary,
          },
          Layout: {
            siderBg: "#F8F9FA",
          },
        },
      }}
    >
      <App>{children}</App>
    </ConfigProvider>
  );
}
