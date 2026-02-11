"use client";

import React from "react";
import { Modal, Button, Typography } from "antd";
import { WarningFilled } from "@ant-design/icons";
const { Text, Title } = Typography;

interface ConfirmPhoneModalProps {
  open: boolean;
  phoneNumber: string;
  countryCode: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmPhoneModal({
  open,
  phoneNumber,
  countryCode,
  onConfirm,
  onCancel,
}: ConfirmPhoneModalProps) {
  return (
    <Modal open={open} onCancel={onCancel} footer={null} centered width={480}>
      <div style={{ textAlign: "center", padding: "24px 0" }}>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: "50%",
            backgroundColor: "#FCF1E4",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
          }}
        >
          <WarningFilled
            style={{ fontSize: 28, color: "#FCB445", fontWeight: 700 }}
          />
        </div>

        <Title level={4} style={{ marginBottom: 8, fontWeight: 400 }}>
          Confirmar número <strong>de teléfono</strong>
        </Title>

        <Text style={{ fontSize: 16, color: "#595959" }}>
          ¿Está seguro de que desea continuar con el número{" "}
          <Text strong>
            +{countryCode} {phoneNumber}
          </Text>
          ?
        </Text>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 16,
            marginTop: 32,
          }}
        >
          <Button
            size="large"
            onClick={onCancel}
            style={{ minWidth: 140, height: 48 }}
          >
            Cancelar
          </Button>
          <Button
            type="primary"
            size="large"
            onClick={onConfirm}
            style={{ minWidth: 140, height: 48 }}
          >
            Aceptar
          </Button>
        </div>
      </div>
    </Modal>
  );
}
