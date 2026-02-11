"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Input,
  Button,
  Typography,
  Select,
  DatePicker,
  Row,
  Col,
  Form,
} from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import Link from "next/link";
import { registerSchema, type RegisterFormData } from "@/app/lib/schemas/auth";
import PhoneInput from "@/app/components/ui/phone-input";
import ConfirmPhoneModal from "@/app/components/auth/confirm-phone-number";
import { useRegister } from "@/app/lib/hooks";
import type { RegisterRequest } from "@/app/lib/api";
import dayjs from "dayjs";

const { Title, Text } = Typography;

const genderOptions = [
  { value: "Masculino", label: "Masculino" },
  { value: "Femenino", label: "Femenino" },
];

export default function RegisterPage() {
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const { mutate: register, isPending } = useRegister();

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      gender: undefined,
      birthDate: null,
      email: "",
      countryCode: "503",
      whatsappPhone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = () => {
    setShowPhoneModal(true);
  };

  const handlePhoneConfirm = () => {
    setShowPhoneModal(false);
    const data = getValues();

    // Transform form data to API format
    const registerData: RegisterRequest = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
      gender: data.gender,
      birthday: dayjs(data.birthDate).format("YYYY-MM-DD"),
      whatsappPhone: `+${data.countryCode}${data.whatsappPhone}`,
    };

    register(registerData);
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Link
          href="/login"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#1a1a2e",
            textDecoration: "none",
          }}
        >
          <ArrowLeftOutlined />
          <Title level={3} style={{ margin: 0 }}>
            Cuéntanos de ti
          </Title>
        </Link>
        <Text type="secondary" style={{ display: "block", marginTop: 4 }}>
          Completa la información de registro
        </Text>
      </div>

      <Form onFinish={handleSubmit(onSubmit)}>
        <Row gutter={16}>
          <Col span={12}>
            <Controller
              name="firstName"
              control={control}
              render={({ field, formState }) => (
                <Form.Item
                  name={field.name}
                  label="Nombre"
                  layout="vertical"
                  validateStatus={formState.errors.firstName ? "error" : ""}
                  help={
                    formState.errors.firstName
                      ? formState.errors.firstName.message
                      : ""
                  }
                >
                  <Input
                    id="firstName"
                    {...field}
                    placeholder="Digita tu nombre"
                    size="large"
                    status={errors.firstName ? "error" : ""}
                  />
                </Form.Item>
              )}
            />
          </Col>
          <Col span={12}>
            <Controller
              name="lastName"
              control={control}
              render={({ field, formState }) => (
                <Form.Item
                  name={field.name}
                  label="Apellido"
                  layout="vertical"
                  validateStatus={formState.errors.lastName ? "error" : ""}
                  help={
                    formState.errors.lastName
                      ? formState.errors.lastName.message
                      : ""
                  }
                >
                  <Input
                    id="lastName"
                    {...field}
                    placeholder="Digita tu apellido"
                    size="large"
                    status={errors.lastName ? "error" : ""}
                  />
                </Form.Item>
              )}
            />
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Controller
              name="gender"
              control={control}
              render={({ field, formState }) => (
                <Form.Item
                  name={field.name}
                  label="Sexo"
                  layout="vertical"
                  validateStatus={formState.errors.gender ? "error" : ""}
                  help={
                    formState.errors.gender
                      ? formState.errors.gender.message
                      : ""
                  }
                >
                  <Select
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    placeholder="Seleccionar"
                    size="large"
                    options={genderOptions}
                    style={{ width: "100%" }}
                    status={errors.gender ? "error" : ""}
                  />
                </Form.Item>
              )}
            />
          </Col>

          <Col span={12}>
            <Controller
              name="birthDate"
              control={control}
              render={({ field, formState }) => (
                <Form.Item
                  name={field.name}
                  label="Fecha de nacimiento"
                  layout="vertical"
                  validateStatus={formState.errors.birthDate ? "error" : ""}
                  help={
                    formState.errors.birthDate
                      ? (formState.errors.birthDate.message as string)
                      : ""
                  }
                >
                  <DatePicker
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    placeholder="Seleccionar"
                    size="large"
                    style={{ width: "100%" }}
                    format="DD/MM/YYYY"
                    status={errors.birthDate ? "error" : ""}
                  />
                </Form.Item>
              )}
            />
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Controller
              name="email"
              control={control}
              render={({ field, formState }) => (
                <Form.Item
                  name={field.name}
                  label="Correo electrónico"
                  layout="vertical"
                  validateStatus={formState.errors.email ? "error" : ""}
                  help={
                    formState.errors.email ? formState.errors.email.message : ""
                  }
                >
                  <Input
                    {...field}
                    placeholder="Digitar correo"
                    size="large"
                    status={errors.email ? "error" : ""}
                  />
                </Form.Item>
              )}
            />
          </Col>

          <Col span={12}>
            <Controller
              name="countryCode"
              control={control}
              render={({ field: codeField, formState }) => (
                <Controller
                  name="whatsappPhone"
                  control={control}
                  render={({ field: phoneField }) => (
                    <Form.Item
                      name={phoneField.name}
                      label="Número de whatsapp"
                      layout="vertical"
                      validateStatus={
                        formState.errors.whatsappPhone ? "error" : ""
                      }
                      help={
                        formState.errors.whatsappPhone
                          ? formState.errors.whatsappPhone.message
                          : ""
                      }
                    >
                      <PhoneInput
                        countryCode={codeField.value}
                        phoneNumber={phoneField.value}
                        onCountryCodeChange={codeField.onChange}
                        onPhoneChange={phoneField.onChange}
                        onBlur={phoneField.onBlur}
                        status={errors.whatsappPhone ? "error" : ""}
                      />
                    </Form.Item>
                  )}
                />
              )}
            />
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Controller
              name="password"
              control={control}
              render={({ field, formState }) => (
                <Form.Item
                  name={field.name}
                  label="Contraseña"
                  layout="vertical"
                  validateStatus={formState.errors.password ? "error" : ""}
                  help={
                    formState.errors.password
                      ? formState.errors.password.message
                      : ""
                  }
                >
                  <Input.Password
                    {...field}
                    placeholder="Digitar contraseña"
                    size="large"
                    status={errors.password ? "error" : ""}
                  />
                </Form.Item>
              )}
            />
          </Col>

          <Col span={12}>
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field, formState }) => (
                <Form.Item
                  name={field.name}
                  label="Repetir contraseña"
                  layout="vertical"
                  validateStatus={
                    formState.errors.confirmPassword ? "error" : ""
                  }
                  help={
                    formState.errors.confirmPassword
                      ? formState.errors.confirmPassword.message
                      : ""
                  }
                >
                  <Input.Password
                    {...field}
                    placeholder="Digitar contraseña"
                    size="large"
                    status={errors.confirmPassword ? "error" : ""}
                  />
                </Form.Item>
              )}
            />
          </Col>
        </Row>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={isPending}
            style={{ height: 48, marginTop: 8 }}
          >
            Siguiente
          </Button>
        </Form.Item>
      </Form>

      <ConfirmPhoneModal
        open={showPhoneModal}
        phoneNumber={getValues("whatsappPhone")}
        countryCode={getValues("countryCode")}
        onConfirm={handlePhoneConfirm}
        onCancel={() => setShowPhoneModal(false)}
      />
    </div>
  );
}
