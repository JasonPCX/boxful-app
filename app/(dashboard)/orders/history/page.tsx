"use client";

import React, { useState, useMemo } from "react";
import {
  Typography,
  Table,
  Button,
  Card,
  Flex,
  DatePicker,
  Badge,
  Select,
  Spin,
  Alert,
  Empty,
} from "antd";
import {
  DownloadOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import { useOrders, useExportOrdersCSV } from "@/app/lib/hooks";
import type { Order, OrderStatus, OrdersFilterParams } from "@/app/lib/api";
import HeaderAccountSummary from "@/app/components/orders/header-account-summary";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export default function ShipmentHistoryPage() {
  const [dateRange, setDateRange] = useState<
    [dayjs.Dayjs | null, dayjs.Dayjs | null]
  >([null, null]);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | undefined>();
  const [codFilter, setCodFilter] = useState<boolean | undefined>();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // Build filter params
  const filterParams = useMemo<OrdersFilterParams>(() => {
    const params: OrdersFilterParams = {};

    if (statusFilter) {
      params.status = statusFilter;
    }

    if (codFilter !== undefined) {
      params.isCod = codFilter;
    }

    if (dateRange[0]) {
      params.startDate = dateRange[0].startOf("day").toISOString();
    }

    if (dateRange[1]) {
      params.endDate = dateRange[1].endOf("day").toISOString();
    }

    return params;
  }, [statusFilter, codFilter, dateRange]);

  const {
    data: orders,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useOrders(filterParams);

  const exportCSVMutation = useExportOrdersCSV();

  const handleExportCSV = () => {
    exportCSVMutation.mutate(filterParams);
  };

  const handleClearFilters = () => {
    setDateRange([null, null]);
    setStatusFilter(undefined);
    setCodFilter(undefined);
  };

  const columns: ColumnsType<Order> = [
    {
      title: "No. de orden",
      dataIndex: "orderNumber",
      key: "orderNumber",
      render: (text: string) => (
        <Text strong style={{ color: "#1a1a2e" }}>
          {text}
        </Text>
      ),
    },
    {
      title: "Nombre",
      key: "firstName",
      render: (_: unknown, record: Order) => record.customer.firstName,
    },
    {
      title: "Apellidos",
      key: "lastName",
      render: (_: unknown, record: Order) => record.customer.lastName,
    },
    {
      title: "Departamento",
      key: "department",
      render: (_: unknown, record: Order) => record.customer.department,
    },
    {
      title: "Municipio",
      key: "municipality",
      render: (_: unknown, record: Order) => record.customer.municipality,
    },
    {
      title: "Estado",
      dataIndex: "status",
      key: "status",
      render: (status: OrderStatus) => (
        <Badge
          status={status === "Entregada" ? "success" : "processing"}
          text={status}
        />
      ),
    },
    {
      title: "Paquetes",
      key: "packagesCount",
      align: "center",
      render: (_: unknown, record: Order) => (
        <Badge
          count={record.packageItems?.length ?? 0}
          style={{ backgroundColor: "#73BD28" }}
          overflowCount={999}
        />
      ),
    },
    {
      title: "Fecha",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date: string) => dayjs(date).format("DD/MM/YYYY"),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  const hasActiveFilters =
    statusFilter !== undefined ||
    codFilter !== undefined ||
    dateRange[0] !== null ||
    dateRange[1] !== null;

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
          <Title level={2} style={{ margin: 0, fontWeight: 700 }}>
            Mis envíos
          </Title>
          <HeaderAccountSummary tagFontSize={14} />
        </Flex>
      </div>

      {/* Content */}
      <div style={{ padding: "32px 40px" }}>
        {/* Filters */}
        <Card
          style={{ marginBottom: 24, borderRadius: 12 }}
          styles={{ body: { padding: "16px 24px" } }}
        >
          <Flex gap={12} align="center" wrap="wrap">
            <RangePicker
              value={dateRange}
              onChange={(dates) =>
                setDateRange(
                  (dates as [dayjs.Dayjs | null, dayjs.Dayjs | null]) ?? [
                    null,
                    null,
                  ]
                )
              }
              format="DD/MM/YYYY"
              size="large"
              style={{ minWidth: 280 }}
              placeholder={["Fecha inicio", "Fecha fin"]}
            />
            <Select
              placeholder="Estado"
              size="large"
              style={{ minWidth: 150 }}
              allowClear
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { label: "Pendiente", value: "Pendiente" },
                { label: "Entregada", value: "Entregada" },
              ]}
            />
            <Select
              placeholder="Tipo de orden"
              size="large"
              style={{ minWidth: 180 }}
              allowClear
              value={codFilter}
              onChange={setCodFilter}
              options={[
                { label: "Pago Contra Entrega", value: true },
                { label: "Sin Pago Contra Entrega", value: false },
              ]}
            />
            {hasActiveFilters && (
              <Button
                icon={<ReloadOutlined />}
                size="large"
                onClick={handleClearFilters}
              >
                Limpiar filtros
              </Button>
            )}
            <Button
              icon={<ReloadOutlined spin={isFetching} />}
              size="large"
              onClick={() => refetch()}
              loading={isFetching}
            >
              Actualizar
            </Button>
            <Button
              icon={<DownloadOutlined />}
              size="large"
              onClick={handleExportCSV}
              loading={exportCSVMutation.isPending}
              disabled={!orders?.length}
            >
              Descargar órdenes
            </Button>
          </Flex>
        </Card>

        {/* Error State */}
        {isError && (
          <Alert
            type="error"
            title="Error al cargar las órdenes"
            description={
              error instanceof Error ? error.message : "Intente nuevamente"
            }
            showIcon
            style={{ marginBottom: 24 }}
            action={
              <Button size="small" onClick={() => refetch()}>
                Reintentar
              </Button>
            }
          />
        )}

        {/* Table */}
        <Card styles={{ body: { padding: 0 } }} style={{ borderRadius: 12 }}>
          {isLoading ? (
            <Flex
              justify="center"
              align="center"
              style={{ padding: 80 }}
            >
              <Spin size="large" />
            </Flex>
          ) : (
            <Table<Order>
              rowSelection={rowSelection}
              columns={columns}
              dataSource={orders ?? []}
              rowKey="_id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} de ${total} órdenes`,
              }}
              locale={{
                emptyText: (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No se encontraron órdenes"
                  />
                ),
              }}
              scroll={{ x: 800 }}
            />
          )}
        </Card>
      </div>
    </div>
  );
}
