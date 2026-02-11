"use client";

import React from "react";
import { Controller, type Control } from "react-hook-form";
import {
  Input,
  Select,
  DatePicker,
  Row,
  Col,
  Form,
  Switch,
  Typography,
  Flex,
  InputNumber,
} from "antd";
import type { ShipmentFormData } from "@/app/lib/schemas/order";
import { departments, municipalities } from "@/app/lib/constants/locations";
import PhoneInput from "@/app/components/ui/phone-input";

const { Text } = Typography;

interface OrderDataStepProps {
  control: Control<ShipmentFormData>;
  watchDepartment: string;
  watchCodEnabled: boolean;
}

export default function OrderDataStep({
  control,
  watchDepartment,
  watchCodEnabled,
}: OrderDataStepProps) {
  const municipalityOptions = watchDepartment
    ? (municipalities[watchDepartment] ?? [])
    : [];

  return (
    <div>
      <Text strong style={{ fontSize: 16, display: "block", marginBottom: 24 }}>
        Completa los datos
      </Text>

      {/* Row 1: Pickup Address + Scheduled Date */}
      <Row gutter={16}>
        <Col xs={24} md={16}>
          <Controller
            name="pickupAddress"
            control={control}
            render={({ field, formState }) => (
              <Form.Item
                label="Dirección de recolección"
                layout="vertical"
                validateStatus={formState.errors.pickupAddress ? "error" : ""}
                help={formState.errors.pickupAddress?.message}
              >
                <Input
                  {...field}
                  placeholder="Ej: Colonia Los Magnolias, calle militar 1, San Salvador"
                  size="large"
                  status={formState.errors.pickupAddress ? "error" : ""}
                />
              </Form.Item>
            )}
          />
        </Col>
        <Col xs={24} md={8}>
          <Controller
            name="scheduledDate"
            control={control}
            render={({ field, formState }) => (
              <Form.Item
                label="Fecha programada"
                layout="vertical"
                validateStatus={formState.errors.scheduledDate ? "error" : ""}
                help={formState.errors.scheduledDate?.message as string}
              >
                <DatePicker
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Seleccionar fecha"
                  size="large"
                  style={{ width: "100%" }}
                  format="DD/MM/YYYY"
                  status={formState.errors.scheduledDate ? "error" : ""}
                />
              </Form.Item>
            )}
          />
        </Col>
      </Row>

      {/* Row 2: First Name + Last Name + Email */}
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Controller
            name="firstName"
            control={control}
            render={({ field, formState }) => (
              <Form.Item
                label="Nombres"
                layout="vertical"
                validateStatus={formState.errors.firstName ? "error" : ""}
                help={formState.errors.firstName?.message}
              >
                <Input
                  {...field}
                  placeholder="Ej: Gabriela Reneé"
                  size="large"
                  status={formState.errors.firstName ? "error" : ""}
                />
              </Form.Item>
            )}
          />
        </Col>
        <Col xs={24} md={8}>
          <Controller
            name="lastName"
            control={control}
            render={({ field, formState }) => (
              <Form.Item
                label="Apellidos"
                layout="vertical"
                validateStatus={formState.errors.lastName ? "error" : ""}
                help={formState.errors.lastName?.message}
              >
                <Input
                  {...field}
                  placeholder="Ej: Días López"
                  size="large"
                  status={formState.errors.lastName ? "error" : ""}
                />
              </Form.Item>
            )}
          />
        </Col>
        <Col xs={24} md={8}>
          <Controller
            name="email"
            control={control}
            render={({ field, formState }) => (
              <Form.Item
                label="Correo electrónico"
                layout="vertical"
                validateStatus={formState.errors.email ? "error" : ""}
                help={formState.errors.email?.message}
              >
                <Input
                  {...field}
                  placeholder="correo@ejemplo.com"
                  size="large"
                  status={formState.errors.email ? "error" : ""}
                />
              </Form.Item>
            )}
          />
        </Col>
      </Row>

      {/* Row 3: Phone + Delivery Address */}
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Controller
            name="countryCode"
            control={control}
            render={({ field: codeField }) => (
              <Controller
                name="phone"
                control={control}
                render={({ field: phoneField, formState }) => (
                  <Form.Item
                    label="Teléfono"
                    layout="vertical"
                    validateStatus={formState.errors.phone ? "error" : ""}
                    help={formState.errors.phone?.message}
                  >
                    <PhoneInput
                      countryCode={codeField.value}
                      phoneNumber={phoneField.value}
                      onCountryCodeChange={codeField.onChange}
                      onPhoneChange={phoneField.onChange}
                      onBlur={phoneField.onBlur}
                      status={formState.errors.phone ? "error" : ""}
                    />
                  </Form.Item>
                )}
              />
            )}
          />
        </Col>
        <Col xs={24} md={16}>
          <Controller
            name="deliveryAddress"
            control={control}
            render={({ field, formState }) => (
              <Form.Item
                label="Dirección del destinatario"
                layout="vertical"
                validateStatus={formState.errors.deliveryAddress ? "error" : ""}
                help={formState.errors.deliveryAddress?.message}
              >
                <Input
                  {...field}
                  placeholder="Ej: Final 49 Av. Sur, Bulevar Los Próceres, Smartcenter"
                  size="large"
                  status={formState.errors.deliveryAddress ? "error" : ""}
                />
              </Form.Item>
            )}
          />
        </Col>
      </Row>

      {/* Row 4: Department + Municipality + Reference */}
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Controller
            name="department"
            control={control}
            render={({ field, formState }) => (
              <Form.Item
                label="Departamento"
                layout="vertical"
                validateStatus={formState.errors.department ? "error" : ""}
                help={formState.errors.department?.message}
              >
                <Select
                  value={field.value || undefined}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Seleccionar"
                  size="large"
                  options={departments}
                  style={{ width: "100%" }}
                  showSearch
                  status={formState.errors.department ? "error" : ""}
                />
              </Form.Item>
            )}
          />
        </Col>
        <Col xs={24} md={8}>
          <Controller
            name="municipality"
            control={control}
            render={({ field, formState }) => (
              <Form.Item
                label="Municipio"
                layout="vertical"
                validateStatus={formState.errors.municipality ? "error" : ""}
                help={formState.errors.municipality?.message}
              >
                <Select
                  value={field.value || undefined}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Seleccionar"
                  size="large"
                  options={municipalityOptions}
                  style={{ width: "100%" }}
                  disabled={!watchDepartment}
                  showSearch
                  status={formState.errors.municipality ? "error" : ""}
                />
              </Form.Item>
            )}
          />
        </Col>
        <Col xs={24} md={8}>
          <Controller
            name="reference"
            control={control}
            render={({ field, formState }) => (
              <Form.Item
                label="Punto de referencia"
                layout="vertical"
                validateStatus={formState.errors.reference ? "error" : ""}
                help={formState.errors.reference?.message as string}
              >
                <Input
                  {...field}
                  placeholder="Ej: Cerca de redondel Árbol de la Paz"
                  size="large"
                  status={formState.errors.reference ? "error" : ""}
                />
              </Form.Item>
            )}
          />
        </Col>
      </Row>

      {/* Row 5: Instructions */}
      <Controller
        name="instructions"
        control={control}
        render={({ field, formState }) => (
          <Form.Item
            label="Indicaciones"
            layout="vertical"
            validateStatus={formState.errors.instructions ? "error" : ""}
            help={formState.errors.instructions?.message as string}
          >
            <Input
              {...field}
              placeholder="Ej: Llamar antes de entregar"
              size="large"
              status={formState.errors.instructions ? "error" : ""}
            />
          </Form.Item>
        )}
      />

      {/* COD Section */}
      <div
        style={{
          background: "#FEF0E7",
          borderRadius: 12,
          padding: "20px 24px",
          marginTop: 8,
        }}
      >
        <Flex justify="space-between" align="flex-start">
          <div style={{ flex: 1 }}>
            <Text strong style={{ fontSize: 15 }}>
              Pago contra entrega (PCE)
            </Text>
            <br />
            <Text type="secondary" style={{ fontSize: 13 }}>
              Tu cliente paga el{" "}
              <Text strong style={{ fontSize: 13 }}>
                monto que indiques
              </Text>{" "}
              al momento de la entrega
            </Text>
          </div>
          <Controller
            name="codEnabled"
            control={control}
            render={({ field }) => (
              <Switch checked={field.value} onChange={field.onChange} />
            )}
          />
        </Flex>

        {watchCodEnabled && (
          <Flex align="center" gap={8} style={{ marginTop: 16 }}>
            <Controller
              name="codAmount"
              control={control}
              render={({ field, formState }) => (
                <Form.Item
                  validateStatus={formState.errors.codAmount ? "error" : ""}
                  help={formState.errors.codAmount?.message as string}
                  style={{ marginBottom: 0 }}
                >
                  <InputNumber
                    {...field}
                    value={field.value ?? null}
                    onChange={(value) => field.onChange(value ?? undefined)}
                    prefix="$"
                    placeholder="00.00"
                    size="large"
                    style={{ maxWidth: 200 }}
                    status={formState.errors.codAmount ? "error" : ""}
                    min={0}
                    step={0.01}
                  />
                </Form.Item>
              )}
            />
          </Flex>
        )}
      </div>
    </div>
  );
}
