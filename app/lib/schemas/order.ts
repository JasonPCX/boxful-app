import { z } from "zod";

// Product/package item schema
export const productSchema = z.object({
  id: z.uuid(),
  length: z.string().min(1, { error: "Campo obligatorio" }),
  height: z.string().min(1, { error: "Campo obligatorio" }),
  width: z.string().min(1, { error: "Campo obligatorio" }),
  weight: z.string().min(1, { error: "Campo obligatorio" }),
  content: z.string().min(1, { error: "Campo obligatorio" }),
});

const validateCodAmount = (
  data: { codEnabled: boolean; codAmount?: number },
  ctx: z.RefinementCtx,
) => {
  if (data.codEnabled && (data.codAmount === undefined || data.codAmount <= 0)) {
    ctx.addIssue({
      code: "custom",
      path: ["codAmount"],
      message: "El monto PCE debe ser mayor a 0",
    });
  }
};

// Step 1: Order data schema
const orderDataStepBaseSchema = z.object({
  pickupAddress: z
    .string()
    .min(1, { error: "La dirección de recolección es requerida" }),
  scheduledDate: z.any().refine((val) => val !== null && val !== undefined, {
    message: "La fecha programada es requerida",
  }),
  firstName: z.string().min(1, { error: "El nombre es requerido" }),
  lastName: z.string().min(1, { error: "El apellido es requerido" }),
  email: z.email({ error: "Ingrese un correo electrónico válido" }),
  countryCode: z.string().min(1, { error: "Código requerido" }),
  phone: z.string().min(1, { error: "El teléfono es requerido" }),
  deliveryAddress: z
    .string()
    .min(1, { error: "La dirección del destinatario es requerida" }),
  department: z.string().min(1, { error: "El departamento es requerido" }),
  municipality: z.string().min(1, { error: "El municipio es requerido" }),
  reference: z
    .string()
    .min(1, { error: "El punto de referencia es requerido" }),
  instructions: z
    .string()
    .min(1, { error: "Las instrucciones son requeridas" }),
  codEnabled: z.boolean(),
  codAmount: z.number({ error: "Ingresa un monto válido" }).optional(),
});

export const orderDataStepSchema = orderDataStepBaseSchema.superRefine(
  validateCodAmount,
);

// Combined shipment schema
export const shipmentSchema = orderDataStepBaseSchema
  .extend({
    packages: z
      .array(productSchema)
      .min(1, { error: "Debe agregar al menos un producto" }),
  })
  .superRefine(validateCodAmount);

export type ProductData = z.infer<typeof productSchema>;
export type OrderDataStepData = z.infer<typeof orderDataStepSchema>;
export type ShipmentFormData = z.infer<typeof shipmentSchema>;

export const orderDataStepFields: (keyof OrderDataStepData)[] = [
  "pickupAddress",
  "scheduledDate",
  "firstName",
  "lastName",
  "email",
  "phone",
  "deliveryAddress",
  "department",
  "municipality",
  "reference",
  "instructions",
  "codEnabled",
  "codAmount",
];
