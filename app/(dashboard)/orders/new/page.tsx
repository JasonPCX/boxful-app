"use client";

import React, { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Typography, Button, Card, Flex, Form } from "antd";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import {
  shipmentSchema,
  orderDataStepFields,
  type ShipmentFormData,
} from "@/app/lib/schemas/order";
import { useCreateOrder } from "@/app/lib/hooks";
import type { CreateOrderRequest } from "@/app/lib/api";
import OrderDataStep from "@/app/components/orders/order-data-step";
import ProductsStep from "@/app/components/orders/products-step";
import HeaderAccountSummary from "@/app/components/orders/header-account-summary";
import OrderSentModal from "@/app/components/orders/order-sent-modal";

const { Title, Text } = Typography;

const productionDefaultValues: ShipmentFormData = {
  pickupAddress: "",
  scheduledDate: null,
  firstName: "",
  lastName: "",
  email: "",
  countryCode: "503",
  phone: "",
  deliveryAddress: "",
  department: "",
  municipality: "",
  reference: "",
  instructions: "",
  codEnabled: false,
  codAmount: undefined,
  packages: [],
};

const localDefaultValues: ShipmentFormData = {
  pickupAddress: "Colonia Escalon, Calle El Mirador #12, San Salvador",
  scheduledDate: dayjs().add(1, "day"),
  firstName: "Gabriela",
  lastName: "Diaz Lopez",
  email: "gabriela.diaz@example.com",
  countryCode: "503",
  phone: "71234567",
  deliveryAddress: "Final 49 Av. Sur, SmartCenter, San Salvador",
  department: "San Salvador",
  municipality: "San Salvador",
  reference: "Frente a gasolinera, porton negro",
  instructions: "Llamar al llegar",
  codEnabled: true,
  codAmount: 28.5,
  packages: [
    {
      id: crypto.randomUUID(),
      length: "30",
      height: "20",
      width: "15",
      weight: "4",
      content: "Ropa y accesorios",
    },
  ],
};

export default function NewShipmentPage() {
  "use no memo";
  const [currentStep, setCurrentStep] = useState(0);
  const [showOrderSentModal, setShowOrderSentModal] = useState(false);
  const router = useRouter();
  const isLocalEnvironment = process.env.NODE_ENV === "development";

  const createOrderMutation = useCreateOrder();

  const {
    control,
    handleSubmit,
    trigger,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ShipmentFormData>({
    resolver: zodResolver(shipmentSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: productionDefaultValues,
  });

  const fieldArray = useFieldArray({
    control,
    name: "packages",
  });

  const watchDepartment = watch("department");
  const watchCodEnabled = watch("codEnabled");

  useEffect(() => {
    if (!watchCodEnabled) {
      setValue("codAmount", undefined, {
        shouldValidate: true,
      });
    }
  }, [watchCodEnabled, setValue]);

  const handleNext = async () => {
    const isValid = await trigger(orderDataStepFields);
    if (isValid) {
      setCurrentStep(1);
    }
  };

  const handlePrev = () => {
    setCurrentStep(0);
  };

  /** Transform form data to API request format */
  const transformToApiRequest = (data: ShipmentFormData): CreateOrderRequest => {
    return {
      pickupAddress: data.pickupAddress,
      scheduledPickupDate: dayjs(data.scheduledDate).format("YYYY-MM-DD"),
      isCod: data.codEnabled,
      expectedAmount: data.codEnabled ? data.codAmount : undefined,
      customer: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phoneNumber: `+${data.countryCode}${data.phone}`,
        address: data.deliveryAddress,
        department: data.department,
        municipality: data.municipality,
        referencePoint: data.reference,
        instructions: data.instructions,
      },
      packageItems: data.packages,
    };
  };

  const onSubmit = async (data: ShipmentFormData) => {
    const apiRequest = transformToApiRequest(data);

    createOrderMutation.mutate(apiRequest, {
      onSuccess: () => {
        reset();
        setCurrentStep(0);
        setShowOrderSentModal(true);
      },
    });
  };

  const handleCreateAnother = () => {
    setShowOrderSentModal(false);
  };

  const handleGoHome = () => {
    setShowOrderSentModal(false);
    router.push("/orders/history");
  };

  const packagesRootError = errors.packages;
  const packagesError =
    packagesRootError && "message" in packagesRootError
      ? (packagesRootError.message as string)
      : packagesRootError && "root" in packagesRootError
        ? (packagesRootError.root as { message?: string })?.message
        : undefined;

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      {/* Header */}
      <div
        style={{
          padding: "16px 40px",
          borderBottom: "1px solid #f0f0f0",
          background: "#F8F9FA",
        }}
      >
        <Flex justify="space-between" align="center">
          <Title level={2} style={{ margin: 0, fontWeight: 400 }}>
            Crear un <strong>envío</strong>
          </Title>
          <HeaderAccountSummary />
        </Flex>
      </div>

      {/* Content */}
      <div style={{ padding: "32px 40px" }}>
        {/* Subtitle Section */}
        <div style={{ marginBottom: 24 }}>
          <Title level={4} style={{ marginBottom: 4 }}>
            Crea una orden
          </Title>
          <Text type="secondary">
            Dale una ventaja competitiva a tu negocio con entregas{" "}
            <Text strong>el mismo día</Text> (Área Metropolitana) y{" "}
            <Text strong>el día siguiente</Text> a nivel nacional.
          </Text>
        </div>

        {/* Form Card */}
        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 32 } }}>
          <Form onFinish={handleSubmit(onSubmit)}>
            {currentStep === 0 && (
              <OrderDataStep
                control={control}
                watchDepartment={watchDepartment}
                watchCodEnabled={watchCodEnabled}
              />
            )}

            {currentStep === 1 && (
              <ProductsStep
                control={control}
                fieldArray={fieldArray}
                packagesError={packagesError}
              />
            )}

            {/* Navigation Buttons */}
            <Flex
              justify={currentStep > 0 ? "space-between" : "flex-end"}
              style={{
                marginTop: 32,
                paddingTop: 24,
                borderTop: "1px solid #f0f0f0",
              }}
            >
              {currentStep > 0 && (
                <Button
                  size="large"
                  icon={<ArrowLeftOutlined />}
                  onClick={handlePrev}
                  style={{ height: 48 }}
                >
                  Regresar
                </Button>
              )}

              {currentStep === 0 && (
                <Button
                  type="primary"
                  size="large"
                  onClick={handleNext}
                  style={{ height: 48, minWidth: 160 }}
                  iconPlacement="end"
                  icon={<ArrowRightOutlined />}
                >
                  Siguiente
                </Button>
              )}

              {currentStep === 1 && (
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  loading={createOrderMutation.isPending}
                  style={{ height: 48, minWidth: 160 }}
                  iconPlacement="end"
                  icon={<ArrowRightOutlined />}
                >
                  Enviar
                </Button>
              )}
            </Flex>
          </Form>
        </Card>
      </div>

      <OrderSentModal
        open={showOrderSentModal}
        onGoHome={handleGoHome}
        onCreateAnother={handleCreateAnother}
        onClose={() => setShowOrderSentModal(false)}
      />
    </div>
  );
}
