"use client";

import React from "react";
import { Flex, Tag, Typography, Button, Skeleton } from "antd";
import { CreditCardFilled, LogoutOutlined } from "@ant-design/icons";
import { useCurrentUser, useLogout, useSettlementAmount } from "@/app/lib/hooks";

const { Text } = Typography;

interface HeaderAccountSummaryProps {
  tagFontSize?: number;
}

export default function HeaderAccountSummary({
  tagFontSize = 16,
}: HeaderAccountSummaryProps) {
  const { user, isLoading } = useCurrentUser();
  const logoutMutation = useLogout();
  const { formattedAmount, isLoading: isSettlementLoading } = useSettlementAmount();

  const userName = user ? `${user.firstName} ${user.lastName}` : "";

  return (
    <Flex gap={16} align="center">
      <Tag
        icon={<CreditCardFilled />}
        style={{ fontSize: tagFontSize, padding: "4px 12px" }}
        variant="filled"
        color="#1A5656"
      >
        Monto a liquidar{" "}
        {isSettlementLoading ? (
          <Skeleton.Input active size="small" style={{ width: 60, minWidth: 60 }} />
        ) : (
          <Text strong style={{ color: "inherit" }}>
            {formattedAmount}
          </Text>
        )}
      </Tag>
      {isLoading ? (
        <Skeleton.Input active size="small" style={{ width: 100 }} />
      ) : (
        <Text strong>{userName}</Text>
      )}
      <Button
        type="text"
        icon={<LogoutOutlined />}
        onClick={() => logoutMutation.mutate()}
        loading={logoutMutation.isPending}
        aria-label="Cerrar sesión"
      >
      </Button>
    </Flex>
  );
}
