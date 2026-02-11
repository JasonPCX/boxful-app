import { z } from "zod";

export const loginSchema = z.object({
  email: z.email({ error: "Ingrese un correo electrónico válido" }),
  password: z.string().min(1, { error: "La contraseña es requerida" }),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    firstName: z.string().min(1, { error: "El nombre es requerido" }),
    lastName: z.string().min(1, { error: "El apellido es requerido" }),
    gender: z.enum(["Masculino", "Femenino"], {
      error: "Seleccione un sexo",
    }),
    // TODO: Change to date type when antd supports it
    birthDate: z
      .any()
      .refine((val) => val !== null && val !== undefined, {
        message: "La fecha de nacimiento es requerida",
      }),
    email: z.email({ error: "Ingrese un correo electrónico válido" }),
    countryCode: z.string().min(1, { error: "Seleccione un código de país" }),
    whatsappPhone: z
      .string()
      .min(1, { error: "El número de teléfono es requerido" }),
    password: z
      .string()
      .min(8, { error: "La contraseña debe tener al menos 8 caracteres" }),
    confirmPassword: z
      .string()
      .min(1, { error: "Confirme su contraseña" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
