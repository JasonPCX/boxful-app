"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input, Button, Typography, Form } from "antd";
import Link from "next/link";
import { loginSchema, type LoginFormData } from "@/app/lib/schemas/auth";
import { useLogin } from "@/app/lib/hooks";

const { Title, Text } = Typography;

export default function LoginPage() {
  const { mutate: login, isPending } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormData) => {
    login({ email: data.email, password: data.password });
  };

  return (
    <div>
      <Title level={2} style={{ marginBottom: 4 }}>
        Bienvenido
      </Title>
      <Text type="secondary" style={{ display: "block", marginBottom: 32 }}>
        Por favor ingresa tus credenciales
      </Text>

      <Form onFinish={handleSubmit(onSubmit)}>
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
              style={{ marginBottom: 20 }}
            >
              <Input
                {...field}
                placeholder="Digita tu correo"
                size="large"
                status={errors.email ? "error" : ""}
              />
            </Form.Item>
          )}
        />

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
              style={{ marginBottom: 32 }}
            >
              <Input.Password
                {...field}
                placeholder="Digita tu contraseña"
                size="large"
                status={errors.password ? "error" : ""}
              />
            </Form.Item>
          )}
        />

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={isPending}
            style={{ height: 48 }}
          >
            Iniciar sesión
          </Button>
        </Form.Item>
      </Form>

      <div style={{ textAlign: "center", marginTop: 24 }}>
        <Text type="secondary">
          ¿Necesitas una cuenta?{" "}
          <Link href="/register" style={{ fontWeight: 600, color: "#1a1a2e" }}>
            Regístrate aquí
          </Link>
        </Text>
      </div>
    </div>
  );
}
