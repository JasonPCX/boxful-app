"use client";

import React from "react";
import { Modal, Button, Typography } from "antd";
import { CheckCircleFilled } from "@ant-design/icons";

const { Text, Title } = Typography;

interface OrderSentModalProps {
  open: boolean;
  onGoHome: () => void;
  onCreateAnother: () => void;
  onClose: () => void;
}

export default function OrderSentModal({
  open,
  onGoHome,
  onCreateAnother,
  onClose,
}: OrderSentModalProps) {
  return (
    <Modal open={open} onCancel={onClose} footer={null} centered width={480}>
      <div style={{ textAlign: "center", padding: "24px 0" }}>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: "50%",
            backgroundColor: "#E7F7F2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
          }}
        >
          <CheckCircleFilled
            style={{ fontSize: 30, color: "#0D5C53", fontWeight: 700 }}
          />
        </div>

        <Title level={4} style={{ marginBottom: 8, fontWeight: 400 }}>
          Orden <strong>enviada</strong>
        </Title>

        <Text style={{ fontSize: 16, color: "#595959" }}>
          La orden ha sido creada y enviada, puedes
        </Text>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 8,
            marginTop: 32,
          }}
        >
          <Button
            size="large"
            onClick={onGoHome}
            style={{ minWidth: 140, height: 48 }}
          >
            Ir a inicio
          </Button>
          <Button
            type="primary"
            size="large"
            onClick={onCreateAnother}
            style={{ minWidth: 140, height: 48 }}
          >
            Crear otra
          </Button>
        </div>
      </div>
    </Modal>
  );
}
