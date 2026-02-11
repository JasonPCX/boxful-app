"use client";

import React, { useState } from "react";
import {
  Controller,
  useFormState,
  type Control,
  type UseFieldArrayReturn,
} from "react-hook-form";
import { Input, Button, Row, Col, Typography, Flex, Form, InputNumber } from "antd";
import {
  PlusOutlined,
  DeleteFilled,
} from "@ant-design/icons";

import {
  productSchema,
  type ShipmentFormData,
  type ProductData,
} from "@/app/lib/schemas/order";
import Image from "antd/lib/image";


const { Text } = Typography;

interface ProductsStepProps {
  control: Control<ShipmentFormData>;
  fieldArray: UseFieldArrayReturn<ShipmentFormData, "packages">;
  packagesError?: string;
}

const emptyProduct: Omit<ProductData, "id"> = {
  length: "",
  height: "",
  width: "",
  weight: "",
  content: "",
};

export default function ProductsStep({
  control,
  fieldArray,
  packagesError,
}: ProductsStepProps) {
  const { fields, append, remove } = fieldArray;
  const { errors } = useFormState({ control });
  const [newProduct, setNewProduct] = useState<Omit<ProductData, "id">>({
    ...emptyProduct,
  });
  const [localErrors, setLocalErrors] = useState<
    Partial<Record<keyof Omit<ProductData, "id">, string>>
  >({});

  const handleAdd = () => {
    const productWithId = { ...newProduct, id: crypto.randomUUID() };
    const parsed = productSchema.safeParse(productWithId);

    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof Omit<ProductData, "id">, string>> = {};

      for (const issue of parsed.error.issues) {
        const fieldName = issue.path[0];
        if (
          typeof fieldName === "string" &&
          fieldName in emptyProduct &&
          !nextErrors[fieldName as keyof Omit<ProductData, "id">]
        ) {
          nextErrors[fieldName as keyof Omit<ProductData, "id">] = issue.message;
        }
      }

      setLocalErrors(nextErrors);
      return;
    }

    append(productWithId);
    setNewProduct({ ...emptyProduct });
    setLocalErrors({});
  };

  const updateField = (key: keyof Omit<ProductData, "id">, value: string) => {
    setNewProduct((prev) => ({ ...prev, [key]: value }));
    if (localErrors[key]) {
      setLocalErrors((prev) => ({ ...prev, [key]: false }));
    }
  };

  const packageErrors = errors.packages;

  return (
    <div>
      <Text
        strong
        style={{ fontSize: 16, display: "block", marginBottom: 24 }}
      >
        Agrega tus productos
      </Text>

      {/* New product input form */}
      <div
        style={{
          borderRadius: 12,
          padding: 24,
          marginBottom: 16,
          background: "#F8F9FA"
        }}
      >
        <Row gutter={12} align="middle">
          <Col flex="none">
            <Image src="/boxful-icon.svg" alt="boxful icon" width={30} height={30} />
          </Col>
          <Col flex="auto">
            <Row gutter={12}>
              <Col xs={12} md={4}>
                <Form.Item
                  label="Largo"
                  layout="vertical"
                  validateStatus={localErrors.length ? "error" : ""}
                  help={localErrors.length}
                >
                  <InputNumber
                    value={newProduct.length || null}
                    onChange={(value) => updateField("length", value?.toString() ?? "")}
                    stringMode
                    suffix="cm"
                    size="large"
                    status={localErrors.length ? "error" : ""}
                    placeholder="0"
                    min="0"
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              </Col>
              <Col xs={12} md={4}>
                <Form.Item
                  label="Alto"
                  layout="vertical"
                  validateStatus={localErrors.height ? "error" : ""}
                  help={localErrors.height}
                >
                  <InputNumber
                    value={newProduct.height || null}
                    onChange={(value) => updateField("height", value?.toString() ?? "")}
                    stringMode
                    suffix="cm"
                    size="large"
                    status={localErrors.height ? "error" : ""}
                    placeholder="0"
                    min="0"
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              </Col>
              <Col xs={12} md={4}>
                <Form.Item
                  label="Ancho"
                  layout="vertical"
                  validateStatus={localErrors.width ? "error" : ""}
                  help={localErrors.width}
                >
                  <InputNumber
                    value={newProduct.width || null}
                    onChange={(value) => updateField("width", value?.toString() ?? "")}
                    stringMode
                    suffix="cm"
                    size="large"
                    status={localErrors.width ? "error" : ""}
                    placeholder="0"
                    min="0"
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              </Col>
              <Col xs={12} md={5}>
                <Form.Item
                  label="Peso en libras"
                  layout="vertical"
                  validateStatus={localErrors.weight ? "error" : ""}
                  help={localErrors.weight}
                >
                  <InputNumber
                    value={newProduct.weight || null}
                    onChange={(value) => updateField("weight", value?.toString() ?? "")}
                    stringMode
                    size="large"
                    status={localErrors.weight ? "error" : ""}
                    placeholder="0"
                    min="0"
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              </Col>
              <Col xs={12} md={7}>
                <Form.Item
                  label="Contenido"
                  layout="vertical"
                  validateStatus={localErrors.content ? "error" : ""}
                  help={localErrors.content}
                >
                  <Input
                    value={newProduct.content}
                    onChange={(e) => updateField("content", e.target.value)}
                    size="large"
                    status={localErrors.content ? "error" : ""}
                    placeholder="Descripción del contenido"
                  />
                </Form.Item>
              </Col>
            </Row>
          </Col>
        </Row>

        <Flex justify="flex-end" style={{ marginTop: 16 }}>
          <Button onClick={handleAdd} icon={<PlusOutlined />} size="large">
            Agregar
          </Button>
        </Flex>
      </div>

      {/* Error message for empty packages */}
      {packagesError && (
        <Text
          type="danger"
          style={{ fontSize: 13, display: "block", marginBottom: 16 }}
        >
          {packagesError}
        </Text>
      )}

      {/* Added products list */}
      {fields.map((field, index) => (
        <div
          key={field.id}
          style={{
            border: "1px solid #73BD28",
            borderRadius: 12,
            padding: "16px 24px",
            marginBottom: 12,
          }}
        >
          <Row gutter={12} align="middle">
            <Col xs={12} md={5}>
              <Controller
                name={`packages.${index}.weight`}
                control={control}
                render={({ field: rhfField }) => (
                  <Form.Item
                    label="Peso en libras"
                    layout="vertical"
                    validateStatus={packageErrors?.[index]?.weight ? "error" : ""}
                    help={packageErrors?.[index]?.weight?.message}
                    style={{ marginBottom: 0 }}
                  >
                    <InputNumber
                      value={rhfField.value || null}
                      onChange={(value) => rhfField.onChange(value?.toString() ?? "")}
                      onBlur={rhfField.onBlur}
                      stringMode
                      min="0"
                      size="middle"
                      style={{ width: "100%" }}
                      status={packageErrors?.[index]?.weight ? "error" : ""}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col xs={24} md={7}>
              <Controller
                name={`packages.${index}.content`}
                control={control}
                render={({ field: rhfField }) => (
                  <Form.Item
                    label="Contenido"
                    layout="vertical"
                    validateStatus={packageErrors?.[index]?.content ? "error" : ""}
                    help={packageErrors?.[index]?.content?.message}
                    style={{ marginBottom: 0 }}
                  >
                    <Input
                      {...rhfField}
                      size="middle"
                      status={packageErrors?.[index]?.content ? "error" : ""}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col flex="none">
              <Image src="/boxful-icon.svg" alt="boxful icon" width={27} height={27} />
            </Col>
            <Col xs={12} md={3}>
              <Controller
                name={`packages.${index}.length`}
                control={control}
                render={({ field: rhfField }) => (
                  <Form.Item
                    label="Largo"
                    layout="vertical"
                    validateStatus={packageErrors?.[index]?.length ? "error" : ""}
                    help={packageErrors?.[index]?.length?.message}
                    style={{ marginBottom: 0 }}
                  >
                    <InputNumber
                      value={rhfField.value || null}
                      onChange={(value) => rhfField.onChange(value?.toString() ?? "")}
                      onBlur={rhfField.onBlur}
                      stringMode
                      suffix="cm"
                      min="0"
                      size="middle"
                      style={{ width: "100%" }}
                      status={packageErrors?.[index]?.length ? "error" : ""}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col xs={12} md={3}>
              <Controller
                name={`packages.${index}.height`}
                control={control}
                render={({ field: rhfField }) => (
                  <Form.Item
                    label="Alto"
                    layout="vertical"
                    validateStatus={packageErrors?.[index]?.height ? "error" : ""}
                    help={packageErrors?.[index]?.height?.message}
                    style={{ marginBottom: 0 }}
                  >
                    <InputNumber
                      value={rhfField.value || null}
                      onChange={(value) => rhfField.onChange(value?.toString() ?? "")}
                      onBlur={rhfField.onBlur}
                      stringMode
                      suffix="cm"
                      min="0"
                      size="middle"
                      style={{ width: "100%" }}
                      status={packageErrors?.[index]?.height ? "error" : ""}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col xs={12} md={3}>
              <Controller
                name={`packages.${index}.width`}
                control={control}
                render={({ field: rhfField }) => (
                  <Form.Item
                    label="Ancho"
                    layout="vertical"
                    validateStatus={packageErrors?.[index]?.width ? "error" : ""}
                    help={packageErrors?.[index]?.width?.message}
                    style={{ marginBottom: 0 }}
                  >
                    <InputNumber
                      value={rhfField.value || null}
                      onChange={(value) => rhfField.onChange(value?.toString() ?? "")}
                      onBlur={rhfField.onBlur}
                      stringMode
                      suffix="cm"
                      min="0"
                      size="middle"
                      style={{ width: "100%" }}
                      status={packageErrors?.[index]?.width ? "error" : ""}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col flex="none">
              <Button
                type="text"
                danger
                icon={<DeleteFilled />}
                onClick={() => {
                  const idx = fields.findIndex((f) => f.id === field.id);
                  if (idx !== -1) remove(idx);
                }}
                size="small"
              />
            </Col>
          </Row>
        </div>
      ))}
    </div>
  );
}
