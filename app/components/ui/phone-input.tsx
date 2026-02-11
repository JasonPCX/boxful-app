"use client";

import React from "react";
import { Form, Input, Select, Space } from "antd";

const countryCodes = [{ value: "503", label: "503" }];

const { Compact } = Space;

interface PhoneInputProps {
  countryCode: string;
  phoneNumber: string;
  onCountryCodeChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onBlur?: () => void;
  status?: "" | "error" | "warning";
}

export default function PhoneInput({
  countryCode,
  phoneNumber,
  onCountryCodeChange,
  onPhoneChange,
  onBlur,
  status,
}: PhoneInputProps) {
  return (
    <Compact>
      <Form.Item name="countryCode" noStyle>
        <Select
          value={countryCode}
          onChange={onCountryCodeChange}
          style={{ width: 90 }}
          options={countryCodes}
        />
      </Form.Item>
      <Input
        value={phoneNumber}
        onChange={(e) => onPhoneChange(e.target.value)}
        onBlur={onBlur}
        placeholder="7777 7777"
        size="large"
        status={status}
      />
    </Compact>
  );
}
